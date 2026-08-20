import { AUTH_PROFILES, createDemoState } from './demo-state.js';

const STORAGE_KEY = 'chargegrid-intelligence-state-v4';
const SYNC_EVENT = 'chargegrid:state-sync';

const GOODWE_ALLOWED_TABS = new Set([
  'overview',
  'establishments',
  'establishment',
  'locations',
  'location',
  'chargers',
  'sessions',
  'energy',
  'pricing',
  'ai',
  'reports'
]);

const ESTABLISHMENT_ALLOWED_TABS = new Set([
  'overview',
  'locations',
  'location',
  'chargers',
  'sessions',
  'energy',
  'pricing',
  'ai',
  'reports'
]);

const round = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
const clone = (value) => JSON.parse(JSON.stringify(value));

function minutesFromIso(startIso, endIso) {
  const diff = new Date(endIso).getTime() - new Date(startIso).getTime();
  return Math.max(0, Math.round(diff / 60000));
}

function addMinutes(isoValue, minutes) {
  const date = new Date(isoValue);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}

function slugify(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);
}

function createEntityId(prefix, label, list) {
  const base = slugify(label) || `${prefix}-${list.length + 1}`;
  let candidate = `${prefix}-${base}`;
  let index = 2;

  while (list.some((item) => item.id === candidate)) {
    candidate = `${prefix}-${base}-${index}`;
    index += 1;
  }

  return candidate;
}

function createChargerPublicId(label, list) {
  const normalized = String(label ?? `carregador-${list.length + 1}`)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 24);

  const base = normalized.startsWith('CG-') ? normalized : `CG-${normalized}`;
  let candidate = base;
  let index = 2;

  while (list.some((item) => item.id === candidate)) {
    candidate = `${base}-${index}`;
    index += 1;
  }

  return candidate;
}

function nextId(prefix, list) {
  const max = list.reduce((current, item) => {
    const parts = String(item.id).split('-');
    const n = Number(parts[parts.length - 1]);
    return Number.isFinite(n) ? Math.max(current, n) : current;
  }, 0);
  return `${prefix}-${String(max + 1).padStart(4, '0')}`;
}

const ADDRESS_COORDINATES = [
  { terms: ['lins de vasconcelos', 'sao paulo'], latitude: -23.5746, longitude: -46.6232, country: 'Brasil' },
  { terms: ['rua dos pinheiros', 'sao paulo'], latitude: -23.5668, longitude: -46.6889, country: 'Brasil' },
  { terms: ['sao paulo', 'sp'], latitude: -23.5505, longitude: -46.6333, country: 'Brasil' },
  { terms: ['rio de janeiro', 'rj'], latitude: -22.9068, longitude: -43.1729, country: 'Brasil' },
  { terms: ['curitiba', 'pr'], latitude: -25.4284, longitude: -49.2733, country: 'Brasil' },
  { terms: ['lisboa'], latitude: 38.7223, longitude: -9.1393, country: 'Portugal' },
  { terms: ['madrid'], latitude: 40.4168, longitude: -3.7038, country: 'Espanha' },
  { terms: ['berlin'], latitude: 52.52, longitude: 13.405, country: 'Alemanha' },
  { terms: ['san francisco'], latitude: 37.7749, longitude: -122.4194, country: 'Estados Unidos' },
  { terms: ['los angeles'], latitude: 34.0522, longitude: -118.2437, country: 'Estados Unidos' },
  { terms: ['miami'], latitude: 25.7617, longitude: -80.1918, country: 'Estados Unidos' },
  { terms: ['mexico city'], latitude: 19.4326, longitude: -99.1332, country: 'Mexico' },
  { terms: ['cidade do mexico'], latitude: 19.4326, longitude: -99.1332, country: 'Mexico' },
  { terms: ['shanghai'], latitude: 31.2304, longitude: 121.4737, country: 'China' },
  { terms: ['sydney'], latitude: -33.8688, longitude: 151.2093, country: 'Australia' }
];

function normalizeSearchText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function resolveLocationCoordinates(payload) {
  const manualLatitude = Number(payload.latitude);
  const manualLongitude = Number(payload.longitude);
  if (Number.isFinite(manualLatitude) && Number.isFinite(manualLongitude)) {
    return {
      latitude: manualLatitude,
      longitude: manualLongitude,
      country: payload.country ?? '',
      geocodingPrecision: 'manual'
    };
  }

  const haystack = normalizeSearchText(
    `${payload.address ?? ''} ${payload.number ?? ''} ${payload.city ?? ''} ${payload.state ?? ''} ${
      payload.zipCode ?? ''
    } ${payload.country ?? ''}`
  );
  const match = ADDRESS_COORDINATES.find((entry) =>
    entry.terms.every((term) => haystack.includes(normalizeSearchText(term)))
  );

  if (!match) {
    return {
      latitude: null,
      longitude: null,
      country: payload.country ?? '',
      geocodingPrecision: 'pending'
    };
  }

  return {
    latitude: match.latitude,
    longitude: match.longitude,
    country: payload.country ?? match.country,
    geocodingPrecision: match.terms.length > 1 ? 'address' : 'city'
  };
}

function computeEnergyState(energy) {
  const margin = round(((energy.contractLimitKw - energy.demandKw) / energy.contractLimitKw) * 100);
  energy.marginPercent = margin;

  if (margin < 10 || energy.batterySocPercent < 40) {
    energy.state = 'Critico';
  } else if (margin <= 30 || energy.batterySocPercent <= 60) {
    energy.state = 'Alerta';
  } else {
    energy.state = 'Favoravel';
  }

  return energy;
}

function buildDefaultEnergySnapshot() {
  return {
    demandKw: 120,
    contractLimitKw: 260,
    chargerLoadKw: 0,
    baseLoadKw: 120,
    solarKw: 30,
    batteryKw: 10,
    batterySocPercent: 62,
    marginPercent: 53,
    state: 'Favoravel',
    generationTrend: [28, 32, 36, 33, 31, 30],
    occupancyTrend: [8, 12, 15, 18, 20, 22]
  };
}

function calculateAppliedTariff({ state, establishment, energySnapshot }) {
  const baseRate = establishment?.pricePerKwh ?? 2.95;
  const now = new Date(state.now);
  const hour = now.getHours();
  const factors = [];
  let multiplier = 1;

  if (hour >= 17 && hour <= 20) {
    multiplier += 0.16;
    factors.push({ label: 'Horario de pico', value: 0.16 });
  }

  if (energySnapshot.state === 'Alerta') {
    multiplier += 0.09;
    factors.push({ label: 'Demanda em alerta', value: 0.09 });
  }

  if (energySnapshot.state === 'Critico') {
    multiplier += 0.18;
    factors.push({ label: 'Estado critico', value: 0.18 });
  }

  if (energySnapshot.solarKw > energySnapshot.chargerLoadKw * 0.55) {
    multiplier -= 0.08;
    factors.push({ label: 'Aproveitamento solar', value: -0.08 });
  }

  return {
    baseRate,
    appliedRate: round(baseRate * multiplier),
    factors,
    formulaText: 'Valor = energia (kWh) x tarifa aplicada + taxa de sessao (se houver)'
  };
}

function getContractByEstablishment(state, establishmentId) {
  const establishment = state.establishments.find((item) => item.id === establishmentId);
  if (!establishment) return null;
  return state.contracts.find((contract) => contract.id === establishment.contractId) ?? null;
}

function calculateGoodweShare(contract, amount) {
  if (!contract) return round(amount * 0.06);

  const revenuePart = amount * (contract.revenueSharePercent / 100);
  const marginReference = amount * 0.48;
  const marginPart = marginReference * (contract.marginSharePercent / 100);
  const sessionFee = contract.perSession;

  return round(revenuePart + marginPart + sessionFee);
}

function pushLedgerFromSession(state, session, status = 'Liquidado') {
  const contract = getContractByEstablishment(state, session.establishmentId);
  const goodweShare = calculateGoodweShare(contract, session.finalAmount ?? session.consumedAmount);

  state.financeLedger.unshift({
    id: nextId('LED', state.financeLedger),
    date: state.now.slice(0, 10),
    establishmentId: session.establishmentId,
    source: `Sessao ${session.id}`,
    revenueType: 'Receita por sessao',
    movedAmount: round(session.finalAmount ?? session.consumedAmount),
    goodweShare,
    status
  });
}

function releaseNextQueue(state, establishmentId, chargerId) {
  const waitingItem = state.queues.find(
    (item) => item.establishmentId === establishmentId && item.status === 'waiting'
  );

  if (!waitingItem) return null;

  waitingItem.status = 'released';
  waitingItem.releasedAt = state.now;
  waitingItem.assignedChargerId = chargerId;
  waitingItem.note = 'Carregador liberado para inicio de sessao';
  return waitingItem;
}

function queueDriver(state, payload, reason) {
  if (!payload?.driverId || payload.driverId === 'guest-qr') return null;

  const exists = state.queues.some(
    (item) =>
      item.driverId === payload.driverId &&
      item.establishmentId === payload.establishmentId &&
      item.status === 'waiting'
  );

  if (exists) return null;

  const queueItem = {
    id: nextId('Q', state.queues),
    establishmentId: payload.establishmentId,
    locationId: payload.locationId,
    driverId: payload.driverId,
    driverName: payload.driverName,
    vehicle: payload.vehicle,
    chargerPreference: payload.chargerId,
    enteredAt: state.now,
    status: 'waiting',
    note: reason
  };

  state.queues.push(queueItem);
  return queueItem;
}

function tryReleaseQueue(state, establishmentId) {
  const energy = state.energyByEstablishment[establishmentId];
  if (!energy || energy.state === 'Critico') return null;

  const availableCharger = state.chargers.find(
    (charger) => charger.establishmentId === establishmentId && charger.status === 'available'
  );

  if (!availableCharger) return null;

  return releaseNextQueue(state, establishmentId, availableCharger.id);
}

function finalizeSession(state, sessionId, reason = 'manual') {
  const session = state.sessions.find((item) => item.id === sessionId);
  if (!session || session.status !== 'active') return null;

  const charger = state.chargers.find((item) => item.id === session.chargerId);
  const finalAmount = round(Math.min(session.limitAmount, session.consumedAmount));

  session.status = 'finished';
  session.finalAmount = finalAmount;
  session.consumedAmount = finalAmount;
  session.durationMinutes = minutesFromIso(session.startedAt, state.now);
  session.endedAt = state.now;
  session.endReason = reason;
  if (session.payment.status === 'Pendente') {
    session.payment.status = 'Aprovado';
  }

  if (charger) {
    charger.status = 'available';
    charger.currentPowerKw = 0;
    charger.allocatedPowerKw = charger.powerKw;
    charger.limitReason = 'Sem limitacao ativa';
    charger.linkedSessionId = null;
    charger.lastCommunication = state.now;
    charger.utilizationPercent = Math.max(8, charger.utilizationPercent - 2);

    const energy = state.energyByEstablishment[charger.establishmentId];
    if (energy) {
      energy.chargerLoadKw = Math.max(0, energy.chargerLoadKw - session.powerKw);
      energy.demandKw = Math.max(0, energy.baseLoadKw + energy.chargerLoadKw);
      computeEnergyState(energy);
    }

    releaseNextQueue(state, session.establishmentId, charger.id);
    tryReleaseQueue(state, session.establishmentId);
  }

  pushLedgerFromSession(state, session, session.payment.status === 'Aprovado' ? 'Liquidado' : 'Pendente');
  return session;
}

function buildNewSession({ state, payload, paymentStatus }) {
  const charger = state.chargers.find((item) => item.id === payload.chargerId);
  if (!charger) {
    return { ok: false, message: 'Carregador nao encontrado.' };
  }

  if (!['available', 'reserved'].includes(charger.status)) {
    return { ok: false, message: 'Carregador indisponivel neste momento.' };
  }

  const establishment = state.establishments.find((item) => item.id === charger.establishmentId);
  const energy = state.energyByEstablishment[charger.establishmentId];
  const user = state.users.find((item) => item.id === payload.driverId);

  if (!establishment || !energy) {
    return { ok: false, message: 'Dados energeticos indisponiveis para liberar sessao.' };
  }

  if (paymentStatus === 'Recusado') {
    return { ok: false, message: 'Pagamento recusado. Sessao bloqueada.' };
  }

  if (paymentStatus !== 'Aprovado') {
    return { ok: false, message: 'Sessao liberada apenas com pagamento aprovado.' };
  }

  if (energy.state === 'Critico') {
    queueDriver(
      state,
      {
        establishmentId: establishment.id,
        locationId: charger.locationId,
        driverId: payload.driverId,
        driverName: payload.driverName ?? user?.name ?? 'Motorista',
        vehicle: payload.vehicle ?? user?.vehicle?.model ?? 'Nao informado',
        chargerId: charger.id
      },
      'Demanda critica: aguardando capacidade energetica'
    );

    return {
      ok: false,
      queued: true,
      message: 'Demanda critica: nova sessao mantida em espera para proteger a infraestrutura.'
    };
  }

  const headroomKw = round(energy.contractLimitKw - energy.demandKw);
  let allocatedPowerKw = round(charger.powerKw * 0.76);
  let limitReason = 'Sem limitacao ativa';

  if (energy.state === 'Alerta') {
    if (headroomKw <= 8) {
      queueDriver(
        state,
        {
          establishmentId: establishment.id,
          locationId: charger.locationId,
          driverId: payload.driverId,
          driverName: payload.driverName ?? user?.name ?? 'Motorista',
          vehicle: payload.vehicle ?? user?.vehicle?.model ?? 'Nao informado',
          chargerId: charger.id
        },
        'Margem energetica reduzida: sessao aguardando liberacao'
      );

      return {
        ok: false,
        queued: true,
        message: 'Estado de alerta sem margem suficiente: usuario colocado em espera.'
      };
    }

    allocatedPowerKw = Math.max(7, Math.min(allocatedPowerKw, round(headroomKw * 0.8)));
    limitReason = 'Preservacao da margem energetica da planta';
  }

  const tariff = calculateAppliedTariff({ state, establishment, energySnapshot: energy });

  const session = {
    id: nextId('S-ACT', state.sessions),
    establishmentId: charger.establishmentId,
    locationId: charger.locationId,
    chargerId: charger.id,
    driverId: payload.driverId,
    driverName: payload.driverName ?? user?.name ?? 'Motorista',
    vehicle: payload.vehicle ?? user?.vehicle?.model ?? 'Nao informado',
    status: 'active',
    source: payload.source ?? 'drive',
    startedAt: state.now,
    endedAt: null,
    durationMinutes: 0,
    energyKwh: 0,
    powerKw: allocatedPowerKw,
    maxPowerKw: charger.powerKw,
    tariffPerKwh: tariff.appliedRate,
    tariffBasePerKwh: tariff.baseRate,
    tariffFactors: tariff.factors,
    tariffFormula: tariff.formulaText,
    consumedAmount: 0,
    finalAmount: null,
    limitAmount: Number(payload.limitAmount),
    payment: {
      method: payload.paymentMethod,
      status: 'Aprovado',
      preAuthAmount: Number(payload.limitAmount)
    },
    origin: 'Hibrida estimada'
  };

  state.sessions.unshift(session);

  charger.status = 'charging';
  charger.linkedSessionId = session.id;
  charger.currentPowerKw = allocatedPowerKw;
  charger.allocatedPowerKw = allocatedPowerKw;
  charger.limitReason = limitReason;
  charger.lastCommunication = state.now;
  charger.utilizationPercent = Math.min(98, charger.utilizationPercent + 6);

  energy.chargerLoadKw = round(energy.chargerLoadKw + allocatedPowerKw);
  energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
  computeEnergyState(energy);

  return { ok: true, session, message: 'Sessao iniciada com sucesso.' };
}

function runTick(state) {
  state.now = addMinutes(state.now, state.tickMinutes);
  const toFinalize = [];

  state.sessions.forEach((session) => {
    if (session.status !== 'active') return;

    const charger = state.chargers.find((item) => item.id === session.chargerId);
    const power = charger?.currentPowerKw ?? session.powerKw;
    const deltaEnergy = round(((power * state.tickMinutes) / 60) * 0.92);
    const deltaValue = round(deltaEnergy * session.tariffPerKwh);

    session.energyKwh = round(session.energyKwh + deltaEnergy);
    session.consumedAmount = round(session.consumedAmount + deltaValue);
    session.durationMinutes = minutesFromIso(session.startedAt, state.now);

    if (charger) {
      charger.todayEnergyKwh = round(charger.todayEnergyKwh + deltaEnergy);
      charger.todayRevenue = round(charger.todayRevenue + deltaValue);
      charger.lastCommunication = state.now;
    }

    if (session.consumedAmount >= session.limitAmount) {
      toFinalize.push({ sessionId: session.id, reason: 'limite_atingido' });
    }
  });

  toFinalize.forEach((entry) => finalizeSession(state, entry.sessionId, entry.reason));

  Object.values(state.energyByEstablishment).forEach((energy) => {
    energy.baseLoadKw = round(Math.max(0, energy.baseLoadKw + (Math.random() - 0.5) * 4));
    energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
    energy.solarKw = round(Math.max(0, energy.solarKw + (Math.random() - 0.5) * 5));
    energy.batterySocPercent = round(
      Math.max(20, Math.min(96, energy.batterySocPercent + (Math.random() - 0.5) * 2))
    );
    computeEnergyState(energy);
  });

  state.establishments.forEach((establishment) => {
    tryReleaseQueue(state, establishment.id);
  });
}

function persistState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new CustomEvent(SYNC_EVENT));
}

function normalizeLoadedState(parsed) {
  const fresh = createDemoState();

  if (!parsed || typeof parsed !== 'object') {
    return fresh;
  }

  if (!Array.isArray(parsed.locations)) {
    return fresh;
  }

  const next = {
    ...fresh,
    ...parsed,
    auth: { ...fresh.auth, ...parsed.auth },
    simulation: { ...fresh.simulation, ...parsed.simulation },
    ui: { ...fresh.ui, ...parsed.ui },
    energyByEstablishment: {
      ...fresh.energyByEstablishment,
      ...(parsed.energyByEstablishment ?? {})
    }
  };

  if (!Array.isArray(next.chargerMovements)) {
    next.chargerMovements = [];
  }

  fresh.establishments.forEach((establishment) => {
    if (!next.establishments.some((item) => item.id === establishment.id)) {
      next.establishments.push(establishment);
    }
  });

  fresh.locations.forEach((seedLocation) => {
    const currentLocation = next.locations.find((item) => item.id === seedLocation.id);
    if (!currentLocation) {
      next.locations.push(seedLocation);
      return;
    }

    ['country', 'latitude', 'longitude', 'geocodingPrecision'].forEach((key) => {
      if (currentLocation[key] === undefined || currentLocation[key] === null || currentLocation[key] === '') {
        currentLocation[key] = seedLocation[key];
      }
    });
  });

  fresh.chargers.forEach((charger) => {
    if (!next.chargers.some((item) => item.id === charger.id)) {
      next.chargers.push(charger);
    }
  });

  Object.entries(fresh.energyByEstablishment).forEach(([establishmentId, energy]) => {
    if (!next.energyByEstablishment[establishmentId]) {
      next.energyByEstablishment[establishmentId] = energy;
    }
  });

  return next;
}

function loadState() {
  const persisted = localStorage.getItem(STORAGE_KEY);
  if (!persisted) {
    return createDemoState();
  }

  try {
    const parsed = JSON.parse(persisted);
    return normalizeLoadedState(parsed);
  } catch {
    return createDemoState();
  }
}

export function canAccessMvpTab(profile, tab) {
  if (profile === AUTH_PROFILES.GOODWE) {
    return GOODWE_ALLOWED_TABS.has(tab);
  }
  if (profile === AUTH_PROFILES.ESTABELECIMENTO) {
    return ESTABLISHMENT_ALLOWED_TABS.has(tab);
  }
  return false;
}

export function resolveHomeHash(profile) {
  if (profile === AUTH_PROFILES.GOODWE || profile === AUTH_PROFILES.ESTABELECIMENTO) {
    return '#/mvp/overview';
  }
  return '#/drive/home';
}

function isGoodweAccount(account) {
  return account?.profile === AUTH_PROFILES.GOODWE;
}

function getCurrentAccountFromState(state) {
  const user = state.users.find((item) => item.id === state.auth.currentUserId);
  if (!user) return null;
  return state.accounts.find((account) => account.userId === user.id) ?? null;
}

function ensureGoodweAction(next) {
  const account = getCurrentAccountFromState(next);
  if (!isGoodweAccount(account)) {
    return { ok: false, message: 'Apenas GoodWe pode administrar esta estrutura.' };
  }
  return { ok: true, account };
}

function getFirstLocationId(next, establishmentId) {
  return next.locations.find((location) => location.establishmentId === establishmentId)?.id ?? null;
}

function createLocationRecord(next, payload) {
  const id = createEntityId('loc', payload.name, next.locations);
  const coordinates = resolveLocationCoordinates(payload);
  return {
    id,
    establishmentId: payload.establishmentId,
    name: payload.name,
    address: payload.address,
    number: payload.number,
    complement: payload.complement ?? '',
    city: payload.city,
    state: payload.state,
    zipCode: payload.zipCode,
    country: coordinates.country,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
    geocodingPrecision: coordinates.geocodingPrecision,
    formattedAddress: payload.formattedAddress ?? '',
    description: payload.description ?? '',
    status: payload.status ?? 'Ativo'
  };
}

function createChargerRecord(next, payload) {
  const publicId = createChargerPublicId(payload.identifier, next.chargers);
  return {
    id: publicId,
    internalId: payload.internalId || publicId,
    serial: payload.serial,
    model: payload.model,
    powerKw: Number(payload.powerKw),
    establishmentId: payload.establishmentId,
    locationId: payload.locationId,
    installationDate: payload.installationDate || next.now.slice(0, 10),
    status: payload.status || 'available',
    currentPowerKw: 0,
    linkedSessionId: null,
    todayEnergyKwh: 0,
    todayRevenue: 0,
    utilizationPercent: 0,
    lastCommunication: next.now,
    technicalNotes: payload.technicalNotes ?? ''
  };
}

export function createStore() {
  let state = loadState();
  const listeners = new Set();

  const notify = () => {
    listeners.forEach((listener) => listener(state));
  };

  function setState(nextState) {
    state = nextState;
    persistState(state);
    notify();
  }

  function dispatch(action) {
    const next = clone(state);
    let result = { ok: true };

    switch (action.type) {
      case 'LOGIN': {
        const account = next.accounts.find(
          (item) =>
            item.email === action.payload.email &&
            item.password === action.payload.password &&
            item.status !== 'Inativo'
        );

        if (!account) {
          next.auth.error = 'Credenciais invalidas.';
          result = { ok: false, message: next.auth.error };
        } else {
          next.auth.currentUserId = account.userId;
          next.auth.error = null;

          if (account.profile === AUTH_PROFILES.ESTABELECIMENTO && account.establishmentId) {
            next.ui.selectedEstablishmentId = account.establishmentId;
            next.ui.selectedLocationId = getFirstLocationId(next, account.establishmentId);
          }

          result = { ok: true, account };
        }
        break;
      }
      case 'LOGOUT': {
        next.auth.currentUserId = null;
        next.auth.error = null;
        result = { ok: true };
        break;
      }
      case 'CLEAR_AUTH_ERROR': {
        next.auth.error = null;
        break;
      }
      case 'TICK': {
        runTick(next);
        break;
      }
      case 'START_SESSION': {
        const paymentStatus = action.payload.paymentStatus ?? next.simulation.nextPaymentStatus;
        result = buildNewSession({ state: next, payload: action.payload, paymentStatus });
        break;
      }
      case 'END_SESSION': {
        const session = finalizeSession(next, action.payload.sessionId, action.payload.reason ?? 'manual');
        if (!session) {
          result = { ok: false, message: 'Sessao ativa nao encontrada.' };
        } else {
          result = { ok: true, session };
        }
        break;
      }
      case 'JOIN_QUEUE': {
        next.queues.push({
          id: nextId('Q', next.queues),
          establishmentId: action.payload.establishmentId,
          locationId: action.payload.locationId ?? null,
          driverId: action.payload.driverId,
          driverName: action.payload.driverName,
          vehicle: action.payload.vehicle,
          chargerPreference: action.payload.chargerPreference,
          enteredAt: next.now,
          status: 'waiting',
          note: action.payload.note ?? 'Aguardando disponibilidade'
        });
        break;
      }
      case 'SET_CHARGER_STATUS': {
        const charger = next.chargers.find((item) => item.id === action.payload.chargerId);
        if (charger) {
          charger.status = action.payload.status;
          charger.currentPowerKw = action.payload.currentPowerKw ?? charger.currentPowerKw;
          charger.lastCommunication = next.now;
          if (action.payload.status === 'offline') {
            charger.linkedSessionId = null;
            charger.currentPowerKw = 0;
          }
        }
        break;
      }
      case 'UPDATE_ENERGY': {
        const energy = next.energyByEstablishment[action.payload.establishmentId];
        if (energy) {
          Object.assign(energy, action.payload.patch);
          if (energy.baseLoadKw + energy.chargerLoadKw !== energy.demandKw) {
            energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
          }
          computeEnergyState(energy);
        }
        break;
      }
      case 'SET_SIMULATION_PAYMENT': {
        next.simulation.nextPaymentStatus = action.payload.status;
        break;
      }
      case 'SET_UI': {
        next.ui = {
          ...next.ui,
          ...action.payload
        };
        break;
      }
      case 'UPDATE_DRIVER_PROFILE': {
        const user = next.users.find((item) => item.id === action.payload.userId);
        if (user) {
          Object.assign(user, action.payload.patch);
        }
        break;
      }
      case 'APPROVE_PAYMENT': {
        const session = next.sessions.find((item) => item.id === action.payload.sessionId);
        if (session && session.payment.status !== 'Aprovado') {
          session.payment.status = 'Aprovado';
        }
        break;
      }
      case 'DECLINE_PAYMENT': {
        const session = next.sessions.find((item) => item.id === action.payload.sessionId);
        if (session) {
          session.payment.status = 'Recusado';
          if (session.status === 'active') {
            finalizeSession(next, session.id, 'pagamento_recusado');
          }
        }
        break;
      }
      case 'SIMULATE_PEAK': {
        const energy = next.energyByEstablishment[action.payload.establishmentId];
        if (energy) {
          energy.baseLoadKw = round(Math.max(0, energy.baseLoadKw + 28));
          energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
          computeEnergyState(energy);
          tryReleaseQueue(next, action.payload.establishmentId);
        }
        break;
      }
      case 'SIMULATE_CRITICAL': {
        const energy = next.energyByEstablishment[action.payload.establishmentId];
        if (energy) {
          energy.batterySocPercent = 33;
          energy.baseLoadKw = round(Math.max(energy.baseLoadKw, energy.contractLimitKw - 15));
          energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
          computeEnergyState(energy);
        }
        break;
      }
      case 'SIMULATE_FAVORABLE': {
        const energy = next.energyByEstablishment[action.payload.establishmentId];
        if (energy) {
          energy.baseLoadKw = Math.max(0, energy.baseLoadKw - 22);
          energy.solarKw = energy.solarKw + 18;
          energy.batterySocPercent = Math.min(98, energy.batterySocPercent + 14);
          energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
          computeEnergyState(energy);
          tryReleaseQueue(next, action.payload.establishmentId);
        }
        break;
      }
      case 'SIMULATE_ALERT': {
        const energy = next.energyByEstablishment[action.payload.establishmentId];
        if (energy) {
          energy.baseLoadKw = Math.min(energy.contractLimitKw - 6, energy.baseLoadKw + 12);
          energy.solarKw = Math.max(0, energy.solarKw - 6);
          energy.batterySocPercent = Math.max(35, energy.batterySocPercent - 10);
          energy.demandKw = round(energy.baseLoadKw + energy.chargerLoadKw);
          computeEnergyState(energy);
          tryReleaseQueue(next, action.payload.establishmentId);
        }
        break;
      }
      case 'CREATE_ESTABLISHMENT': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const payload = action.payload;
        if (
          !payload.name ||
          !payload.cnpj ||
          !payload.email ||
          !payload.responsible ||
          !payload.phone ||
          !payload.city ||
          !payload.state ||
          !payload.address ||
          !payload.number ||
          !payload.zipCode
        ) {
          result = { ok: false, message: 'Preencha todos os campos obrigatorios do estabelecimento.' };
          break;
        }

        if (!payload.accountEmail || !payload.accountPassword) {
          result = { ok: false, message: 'Informe email e senha para o acesso do estabelecimento.' };
          break;
        }

        const duplicatedCnpj = next.establishments.some((item) => item.cnpj === payload.cnpj);
        if (duplicatedCnpj) {
          result = { ok: false, message: 'Ja existe estabelecimento com este CNPJ.' };
          break;
        }

        const duplicatedAccountEmail = next.accounts.some((item) => item.email === payload.accountEmail);
        if (duplicatedAccountEmail) {
          result = { ok: false, message: 'Ja existe conta com este email de acesso.' };
          break;
        }

        const id = createEntityId('est', payload.name, next.establishments);
        const contractId = next.contracts[0]?.id ?? null;

        next.establishments.push({
          id,
          name: payload.name,
          corporateName: payload.corporateName,
          cnpj: payload.cnpj,
          responsible: payload.responsible,
          phone: payload.phone,
          email: payload.email,
          notes: payload.notes ?? '',
          status: payload.status ?? 'Ativo',
          city: payload.city,
          state: payload.state,
          address: `${payload.address}, ${payload.number}`,
          contractId,
          pricePerKwh: Number(payload.pricePerKwh ?? 2.95),
          folderImage: payload.folderImage ?? ''
        });

        const location = createLocationRecord(next, {
          establishmentId: id,
          name: payload.locationName?.trim() || `${payload.name} - Unidade Principal`,
          address: payload.address,
          number: payload.number,
          complement: payload.complement ?? '',
          city: payload.city,
          state: payload.state,
          zipCode: payload.zipCode,
          description: payload.locationDescription ?? 'Local principal criado no cadastro inicial.',
          status: 'Ativo'
        });
        next.locations.push(location);

        next.energyByEstablishment[id] = buildDefaultEnergySnapshot();

        const accountResponsible = payload.accountName?.trim() || payload.responsible;
        const userId = createEntityId('user', accountResponsible, next.users);
        next.users.push({
          id: userId,
          name: accountResponsible,
          email: payload.accountEmail,
          phone: payload.phone,
          profile: AUTH_PROFILES.ESTABELECIMENTO,
          establishmentId: id
        });

        const accountId = createEntityId('acc', payload.accountEmail, next.accounts);
        next.accounts.push({
          id: accountId,
          email: payload.accountEmail,
          password: payload.accountPassword,
          profile: AUTH_PROFILES.ESTABELECIMENTO,
          userId,
          establishmentId: id,
          status: payload.accountStatus ?? 'Ativo'
        });

        next.ui.selectedEstablishmentId = id;
        next.ui.selectedLocationId = location.id;
        next.ui.selectedMapLocationId = location.id;

        result = {
          ok: true,
          establishmentId: id,
          locationId: location.id,
          accountId,
          message: 'Estabelecimento, local e acesso criados com sucesso.'
        };
        break;
      }
      case 'CREATE_LOCATION': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const payload = action.payload;
        const establishment = next.establishments.find((item) => item.id === payload.establishmentId);
        if (!establishment) {
          result = { ok: false, message: 'Estabelecimento nao encontrado para vincular o local.' };
          break;
        }

        if (!payload.name || !payload.address || !payload.city || !payload.state || !payload.zipCode) {
          result = { ok: false, message: 'Preencha os campos obrigatorios do local.' };
          break;
        }

        const location = createLocationRecord(next, payload);
        next.locations.push(location);
        next.ui.selectedEstablishmentId = establishment.id;
        next.ui.selectedLocationId = location.id;
        next.ui.selectedMapLocationId = location.id;

        const initialChargers = Number(payload.initialChargers ?? 0);
        if (Number.isFinite(initialChargers) && initialChargers > 0) {
          for (let index = 1; index <= initialChargers; index += 1) {
            const charger = createChargerRecord(next, {
              identifier: `${location.name} ${index}`,
              internalId: `${slugify(location.name).toUpperCase()}-${index}`,
              serial: `AUTO-${slugify(location.name).toUpperCase()}-${String(index).padStart(2, '0')}`,
              model: 'GoodWe AC 22',
              powerKw: 22,
              establishmentId: establishment.id,
              locationId: location.id,
              installationDate: next.now.slice(0, 10),
              status: 'available',
              technicalNotes: 'Gerado no cadastro inicial do local'
            });
            next.chargers.push(charger);
          }
        }

        result = { ok: true, locationId: location.id, message: 'Local cadastrado com sucesso.' };
        break;
      }
      case 'CREATE_CHARGER': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const payload = action.payload;
        const location = next.locations.find((item) => item.id === payload.locationId);
        if (!location) {
          result = { ok: false, message: 'Local nao encontrado para o carregador.' };
          break;
        }

        if (!payload.establishmentId || payload.establishmentId !== location.establishmentId) {
          result = {
            ok: false,
            message: 'Carregador deve pertencer ao mesmo estabelecimento do local selecionado.'
          };
          break;
        }

        if (!payload.identifier || !payload.serial || !payload.model || !payload.powerKw) {
          result = { ok: false, message: 'Preencha identificacao, serial, modelo e potencia do carregador.' };
          break;
        }

        const charger = createChargerRecord(next, payload);
        next.chargers.push(charger);
        next.ui.selectedChargerId = charger.id;
        next.ui.selectedLocationId = charger.locationId;
        next.ui.selectedMapLocationId = charger.locationId;

        result = { ok: true, chargerId: charger.id, message: 'Carregador cadastrado no local.' };
        break;
      }
      case 'TRANSFER_CHARGER': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const payload = action.payload;
        const charger = next.chargers.find((item) => item.id === payload.chargerId);
        const targetLocation = next.locations.find((item) => item.id === payload.toLocationId);

        if (!charger || !targetLocation) {
          result = { ok: false, message: 'Carregador ou local de destino nao encontrado.' };
          break;
        }

        if (charger.status === 'charging') {
          result = { ok: false, message: 'Encerrar sessao ativa antes de transferir carregador.' };
          break;
        }

        const fromLocationId = charger.locationId;
        const fromEstablishmentId = charger.establishmentId;
        charger.locationId = targetLocation.id;
        charger.establishmentId = targetLocation.establishmentId;

        next.chargerMovements.unshift({
          id: nextId('MOV', next.chargerMovements),
          chargerId: charger.id,
          fromEstablishmentId,
          fromLocationId,
          toEstablishmentId: targetLocation.establishmentId,
          toLocationId: targetLocation.id,
          changedAt: next.now,
          reason: payload.reason ?? 'Transferencia administrativa GoodWe'
        });

        next.ui.selectedEstablishmentId = targetLocation.establishmentId;
        next.ui.selectedLocationId = targetLocation.id;

        result = { ok: true, message: 'Carregador transferido com historico registrado.' };
        break;
      }
      case 'CREATE_ESTABLISHMENT_ACCOUNT': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const payload = action.payload;
        const establishment = next.establishments.find((item) => item.id === payload.establishmentId);

        if (!establishment) {
          result = { ok: false, message: 'Estabelecimento nao encontrado para vincular a conta.' };
          break;
        }

        if (!payload.name || !payload.email || !payload.password) {
          result = { ok: false, message: 'Preencha nome, email e senha temporaria da conta.' };
          break;
        }

        const alreadyExists = next.accounts.some((account) => account.email === payload.email);
        if (alreadyExists) {
          result = { ok: false, message: 'Ja existe conta com este email.' };
          break;
        }

        const userId = createEntityId('user', payload.name, next.users);
        next.users.push({
          id: userId,
          name: payload.name,
          email: payload.email,
          phone: payload.phone ?? establishment.phone,
          profile: AUTH_PROFILES.ESTABELECIMENTO,
          establishmentId: establishment.id
        });

        const accountId = createEntityId('acc', payload.email, next.accounts);
        next.accounts.push({
          id: accountId,
          email: payload.email,
          password: payload.password,
          profile: AUTH_PROFILES.ESTABELECIMENTO,
          userId,
          establishmentId: establishment.id,
          status: payload.status ?? 'Ativo'
        });

        result = { ok: true, accountId, message: 'Conta de estabelecimento criada e vinculada.' };
        break;
      }
      case 'UPDATE_ACCOUNT_STATUS': {
        const permission = ensureGoodweAction(next);
        if (!permission.ok) {
          result = permission;
          break;
        }

        const account = next.accounts.find((item) => item.id === action.payload.accountId);
        if (!account) {
          result = { ok: false, message: 'Conta nao encontrada.' };
          break;
        }

        account.status = action.payload.status;
        result = { ok: true, message: 'Status da conta atualizado.' };
        break;
      }
      case 'RESET_DEMO': {
        const fresh = createDemoState();
        state = fresh;
        persistState(state);
        notify();
        return { ok: true };
      }
      default:
        break;
    }

    setState(next);
    return result;
  }

  function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      state = JSON.parse(event.newValue);
      notify();
    } catch {
      // no-op
    }
  });

  window.addEventListener(SYNC_EVENT, () => {
    // Local event intentionally emitted to support immediate same-tab sync.
    notify();
  });

  return {
    getState: () => state,
    dispatch,
    subscribe
  };
}

export function getCurrentUser(state) {
  return state.users.find((item) => item.id === state.auth.currentUserId) ?? null;
}

export function getCurrentAccount(state) {
  const user = getCurrentUser(state);
  if (!user) return null;
  return state.accounts.find((account) => account.userId === user.id) ?? null;
}

export function getSessionById(state, sessionId) {
  return state.sessions.find((item) => item.id === sessionId) ?? null;
}

export function getEstablishmentById(state, establishmentId) {
  return state.establishments.find((item) => item.id === establishmentId) ?? null;
}

export function getLocationById(state, locationId) {
  return state.locations.find((item) => item.id === locationId) ?? null;
}

export function getChargerById(state, chargerId) {
  return state.chargers.find((item) => item.id === chargerId) ?? null;
}

export function getSessionsByEstablishment(state, establishmentId) {
  return state.sessions.filter((session) => session.establishmentId === establishmentId);
}

export function getSessionsByLocation(state, locationId) {
  return state.sessions.filter((session) => session.locationId === locationId);
}

export function getQueuesByEstablishment(state, establishmentId) {
  return state.queues.filter((entry) => entry.establishmentId === establishmentId);
}

export function getChargersByEstablishment(state, establishmentId) {
  return state.chargers.filter((charger) => charger.establishmentId === establishmentId);
}

export function getChargersByLocation(state, locationId) {
  return state.chargers.filter((charger) => charger.locationId === locationId);
}

export function getLocationsByEstablishment(state, establishmentId) {
  return state.locations.filter((location) => location.establishmentId === establishmentId);
}

export function getAccountsByEstablishment(state, establishmentId) {
  return state.accounts.filter(
    (account) =>
      account.profile === AUTH_PROFILES.ESTABELECIMENTO &&
      account.establishmentId === establishmentId
  );
}

export function getAccessibleEstablishments(state, account = getCurrentAccount(state)) {
  if (!account) return [];

  if (account.profile === AUTH_PROFILES.GOODWE) {
    return state.establishments;
  }

  if (account.profile === AUTH_PROFILES.ESTABELECIMENTO) {
    return state.establishments.filter((establishment) => establishment.id === account.establishmentId);
  }

  return [];
}

export function getLocationsByAccount(state, account = getCurrentAccount(state)) {
  const establishments = getAccessibleEstablishments(state, account);
  const ids = new Set(establishments.map((item) => item.id));
  return state.locations.filter((location) => ids.has(location.establishmentId));
}

export function getChargersByAccount(state, account = getCurrentAccount(state)) {
  const establishments = getAccessibleEstablishments(state, account);
  const ids = new Set(establishments.map((item) => item.id));
  return state.chargers.filter((charger) => ids.has(charger.establishmentId));
}

export function getNetworkTotals(state) {
  const totalChargers = state.chargers.length;
  const available = state.chargers.filter((charger) => charger.status === 'available').length;
  const charging = state.chargers.filter((charger) => charger.status === 'charging').length;
  const offline = state.chargers.filter((charger) => charger.status === 'offline').length;
  const activeSessions = state.sessions.filter((session) => session.status === 'active');
  const sessionsMonth = state.sessions.filter((session) => session.startedAt.startsWith('2026-08')).length;
  const delivered = round(state.sessions.reduce((sum, session) => sum + session.energyKwh, 0));
  const movedRevenue = round(
    state.sessions.reduce(
      (sum, session) =>
        sum +
        (session.status === 'finished'
          ? session.finalAmount ?? session.consumedAmount
          : session.consumedAmount),
      0
    )
  );
  const goodweRevenue = round(state.financeLedger.reduce((sum, entry) => sum + entry.goodweShare, 0));

  return {
    totalEstablishments: state.establishments.length,
    totalLocations: state.locations.length,
    totalChargers,
    available,
    charging,
    offline,
    activeSessions: activeSessions.length,
    sessionsMonth,
    delivered,
    movedRevenue,
    goodweRevenue
  };
}

export { AUTH_PROFILES };

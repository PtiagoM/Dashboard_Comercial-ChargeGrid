const demoNow = '2026-08-18T18:00:00-03:00';

export const AUTH_PROFILES = {
  GOODWE: 'GOODWE',
  ESTABELECIMENTO: 'ESTABELECIMENTO',
  USUARIO: 'USUARIO'
};

export const DEMO_ACCOUNTS = [
  {
    id: 'acc-goodwe',
    email: 'goodwe@teste.com',
    password: 'teste',
    profile: AUTH_PROFILES.GOODWE,
    userId: 'user-goodwe-admin',
    status: 'Ativo'
  }
];

const users = [
  {
    id: 'user-goodwe-admin',
    name: 'Painel Executivo GoodWe',
    email: 'goodwe@teste.com',
    phone: '+55 11 90000-1111',
    profile: AUTH_PROFILES.GOODWE
  }
];

const contracts = [
  {
    id: 'ctr-default',
    model: 'Hibrido',
    monthlyFee: 0,
    perActiveCharger: 0,
    perSession: 0,
    revenueSharePercent: 6,
    marginSharePercent: 8,
    startDate: '2026-01-01',
    renewalDate: '2027-01-01',
    status: 'Ativo'
  }
];

export function createDemoState() {
  const seed = {
    auth: {
      currentUserId: null,
      error: null
    },
    now: demoNow,
    tickMinutes: 5,
    accounts: DEMO_ACCOUNTS,
    users,
    establishments: [],
    locations: [],
    contracts,
    chargers: [],
    chargerMovements: [],
    sessions: [],
    queues: [],
    energyByEstablishment: {},
    financeLedger: [],
    invoices: [],
    driverDiscovery: [],
    simulation: {
      nextPaymentStatus: 'Aprovado',
      quickModeEnabled: true
    },
    ui: {
      selectedEstablishmentId: null,
      selectedLocationId: null,
      selectedChargerId: null,
      selectedSessionFilter: 'all',
      selectedQueueFilter: 'all',
      selectedDriverTab: 'home',
      selectedGoodweTab: 'overview',
      selectedBusinessTab: 'overview',
      searchTerm: '',
      locationStatusFilter: 'all',
      chargerStatusFilter: 'all',
      monitorLocationFilter: 'all',
      monitorStatusFilter: 'all',
      reportPeriod: 'day',
      selectedSessionId: null,
      selectedLocationViewId: null,
      chatDraft: '',
      qrGuestName: 'Visitante QR',
      flashMessage: '',
      flashTone: 'info'
    }
  };

  return JSON.parse(JSON.stringify(seed));
}

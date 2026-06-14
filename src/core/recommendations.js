export function generateRecommendations({
  demandState,
  queueLength,
  peakHour,
  highSolar,
  idleSessionsCount,
  pendingPayments,
  concentratedChargers = false
}) {
  const recommendations = [];
  const add = (type, severity, title, description, action = 'Monitorar operação', module = 'Visão geral') =>
    recommendations.push({
      id: `REC-${String(recommendations.length + 1).padStart(3, '0')}`,
      type,
      severity,
      title,
      description,
      source: 'deterministic_rules',
      rule: `Regra simulada: ${type}`,
      action,
      module
    });

  if (demandState === 'Crítico') {
    add('demand_control', 'critical', 'Demanda energética crítica', 'A margem disponível ou o SOC atingiu nível crítico.', 'Limitar novas sessões temporariamente', 'Energia e sustentabilidade');
  } else if (demandState === 'Alerta') {
    add('demand_control', 'warning', 'Estado energético em alerta', 'A margem de potência está entre 10% e 30%.', 'Monitorar fila e carregadores limitados', 'Energia e sustentabilidade');
  }
  if (queueLength >= 3) {
    add('queue', 'warning', 'Fila comercial crescente', 'A fila atingiu três solicitações aguardando.', 'Priorizar rotatividade e avaliar expansão', 'Fila comercial');
  }
  if (highSolar) {
    add('sustainability', 'info', 'Janela sustentável disponível', 'A geração solar estimada permite incentivar novas sessões.', 'Aplicar desconto sustentável', 'Energia e sustentabilidade');
  }
  if (peakHour) {
    add('tariff', 'warning', 'Horário de pico ativo', 'O multiplicador de pico está ativo para equilibrar demanda.', 'Manter tarifa de pico', 'Sessões');
  }
  if (idleSessionsCount > 0) {
    add('idle', 'warning', 'Carregador com ociosidade', 'Há vaga ocupada além da tolerância comercial.', 'Acionar regra de liberação da vaga', 'Carregadores');
  }
  if (pendingPayments > 0) {
    add('payment', 'info', 'Pagamentos pendentes', 'Existem sessões com pagamento simulado aguardando revisão.', 'Revisar sessões pendentes', 'Relatórios');
  }
  if (concentratedChargers) {
    add('capacity', 'info', 'Uso concentrado em poucos carregadores', 'Mais de 60% da energia foi entregue por dois carregadores.', 'Redistribuir sessões e avaliar expansão futura', 'Carregadores');
  }

  return recommendations;
}

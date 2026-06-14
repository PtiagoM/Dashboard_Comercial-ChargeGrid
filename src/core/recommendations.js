export function generateRecommendations({
  demandState,
  queueLength,
  peakHour,
  highSolar,
  idleSessionsCount,
  pendingPayments
}) {
  const recommendations = [];
  const add = (type, severity, title, description) =>
    recommendations.push({
      id: `REC-${String(recommendations.length + 1).padStart(3, '0')}`,
      type,
      severity,
      title,
      description,
      source: 'deterministic_rules'
    });

  if (demandState === 'Crítico') {
    add('demand_control', 'critical', 'Demanda energética crítica', 'Bloquear novas sessões temporariamente e aguardar menor demanda.');
  }
  if (queueLength >= 3) {
    add('queue', 'warning', 'Fila comercial crescente', 'Priorizar rotatividade e avaliar expansão da capacidade de recarga.');
  }
  if (highSolar) {
    add('sustainability', 'success', 'Janela sustentável disponível', 'Aplicar desconto sustentável enquanto houver alta geração solar.');
  }
  if (peakHour) {
    add('tariff', 'warning', 'Horário de pico ativo', 'Manter a tarifa de pico para equilibrar demanda e disponibilidade.');
  }
  if (idleSessionsCount > 0) {
    add('idle', 'warning', 'Vaga com ociosidade', 'Acionar a regra comercial de liberação da vaga.');
  }
  if (pendingPayments > 0) {
    add('payment', 'info', 'Pagamentos aguardando revisão', 'Revisar as sessões com pagamento simulado pendente.');
  }

  return recommendations;
}

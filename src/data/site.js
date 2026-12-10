// Dados gerais do negócio e regras da agenda. Tudo que a cliente pode querer trocar fica aqui.
// Itens marcados com [CONFIRMAR] ainda precisam ser confirmados com a Evellyn.

export const SITE = {
  marca: 'Universe Nails',
  descricao: 'Profissional de unhas em gel',
  nome: 'Evellyn Melo',
  cidade: 'Presidente Olegário – MG',
  endereco: 'Endereço do estúdio', // [CONFIRMAR] aparece no lembrete do WhatsApp e no manual
  whatsapp: '(34) 9 0000-0000', // [CONFIRMAR]
  instagram: '', // ex.: 'https://instagram.com/usuario' [CONFIRMAR]
  chavePix: '', // só é usada se SINAL_PIX tiver algum mês
  anosProfissao: 5, // [CONFIRMAR]
  totalTecnicas: 6,
  atendimento: 'Segunda a sábado, das 7h às 20h, com hora marcada', // [CONFIRMAR] dias da semana
}

/*
 * Regras da agenda.
 * O sistema monta os horários livres a partir destas regras + compromissos que já estão
 * no Google Agenda da Evellyn (ver src/services/agendaService.js).
 */
export const AGENDA = {
  abertura: '07:00', // primeiro horário que a cliente pode escolher
  ultimoInicio: '20:00', // último horário de início (ela atende quem chegar às 20h)
  passoMinutos: 30, // de quanto em quanto tempo aparecem as opções de horário
  intervaloEntreAtendimentos: 30, // folga entre um atendimento e o próximo
  maxAtendimentosPorDia: 5,
  almoco: { inicio: '12:00', fim: '13:00' }, // [CONFIRMAR] horário de almoço
  diasFechados: [0], // 0 = domingo [CONFIRMAR]
  antecedenciaMinutos: 60, // para marcar no próprio dia
  mesesVisiveis: 3, // mês atual + os próximos
}

// Acréscimo automático para atendimentos que começam a partir de um horário.
export const ACRESCIMO_NOTURNO = { aPartirDe: '18:00', valor: 10 }

// Sinal via PIX: desligado. Para ligar, coloque os meses (0 a 11), ex.: { meses: [11], porcentagem: 50 }.
export const SINAL_PIX = { meses: [], porcentagem: 50 }

// Meses que aparecem no calendário, sempre a partir do mês atual.
export const MESES_AGENDA = (() => {
  const d = new Date()
  return Array.from({ length: AGENDA.mesesVisiveis }, (_, i) => {
    const m = new Date(d.getFullYear(), d.getMonth() + i, 1)
    return { ano: m.getFullYear(), mes: m.getMonth() }
  })
})()

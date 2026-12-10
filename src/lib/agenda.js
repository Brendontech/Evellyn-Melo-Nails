/**
 * Motor de horários da agenda.
 *
 * Entrada: as regras de src/data/site.js (AGENDA) + os compromissos do dia
 * (vindos do Google Agenda pelo serviço) + a duração do procedimento escolhido.
 * Saída: só os horários em que o procedimento cabe inteiro, respeitando:
 *   - abertura e último horário de início (07:00 a 20:00);
 *   - almoço;
 *   - 30 minutos de folga antes e depois de cada atendimento;
 *   - no máximo 5 atendimentos no dia;
 *   - antecedência mínima para marcar no próprio dia;
 *   - domingos e feriados fechados.
 */
import { ACRESCIMO_NOTURNO, AGENDA, MESES_AGENDA, SINAL_PIX } from '../data/site'
import { temaDoMes } from '../data/temas'
import { pad } from './format'

export const hoje = () => {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export const mesmoDia = (a, b) =>
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()

export const diasAte = (destino, base = hoje()) => Math.round((destino - base) / 864e5)

export const chaveData = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const exigeSinal = (data) => !!data && SINAL_PIX.meses.includes(data.getMonth())

/** "07:30" → 450 (minutos desde 00:00) */
export const emMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** 450 → "07:30" */
export const emHorario = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`

export const ehNoturno = (horario) => emMinutos(horario) >= emMinutos(ACRESCIMO_NOTURNO.aPartirDe)

export const valorTotal = (procedimento, horario) =>
  (procedimento?.preco ?? 0) + (horario && ehNoturno(horario) ? ACRESCIMO_NOTURNO.valor : 0)

/** Monta a grade do mês: células nulas antes do dia 1 e depois os dias. */
export function gradeDoMes(ano, mes) {
  const primeiro = new Date(ano, mes, 1).getDay()
  const total = new Date(ano, mes + 1, 0).getDate()
  return [...Array(primeiro).fill(null), ...Array.from({ length: total }, (_, i) => new Date(ano, mes, i + 1))]
}

/** O dia está aberto pelas regras (sem olhar compromissos)? */
export function diaAberto(data) {
  if (data < hoje()) return false
  if (AGENDA.diasFechados.includes(data.getDay())) return false
  if (temaDoMes(data.getMonth()).fechado.includes(data.getDate())) return false
  return true
}

/**
 * Horários livres de um dia para um procedimento.
 * compromissos: Map "YYYY-MM-DD" → [{ inicio: 'HH:MM', fim: 'HH:MM', tipo: 'atendimento' | 'bloqueio' }]
 * Retorna [{ horario: 'HH:MM', noturno: boolean }]
 */
export function horariosLivres(data, duracao, compromissos, agora = new Date()) {
  if (!diaAberto(data)) return []
  const doDia = compromissos.get(chaveData(data)) ?? []
  if (doDia.filter((c) => c.tipo === 'atendimento').length >= AGENDA.maxAtendimentosPorDia) return []

  const folga = AGENDA.intervaloEntreAtendimentos
  const bloqueios = [
    { inicio: emMinutos(AGENDA.almoco.inicio), fim: emMinutos(AGENDA.almoco.fim) },
    ...doDia.map((c) => ({
      inicio: emMinutos(c.inicio) - (c.tipo === 'atendimento' ? folga : 0),
      fim: emMinutos(c.fim) + (c.tipo === 'atendimento' ? folga : 0),
    })),
  ]

  // limite para marcar hoje
  let minimo = -1
  if (mesmoDia(data, agora)) minimo = agora.getHours() * 60 + agora.getMinutes() + AGENDA.antecedenciaMinutos

  const livres = []
  for (let ini = emMinutos(AGENDA.abertura); ini <= emMinutos(AGENDA.ultimoInicio); ini += AGENDA.passoMinutos) {
    if (ini < minimo) continue
    const fim = ini + duracao
    const conflita = bloqueios.some((b) => ini < b.fim && fim > b.inicio)
    if (!conflita) livres.push({ horario: emHorario(ini), noturno: ehNoturno(emHorario(ini)) })
  }
  return livres
}

export const diaDisponivel = (data, duracao, compromissos) => horariosLivres(data, duracao, compromissos).length > 0

/** Primeiro dia com horário livre a partir de hoje, dentro dos meses liberados. */
export function proximoDiaLivre(duracao, compromissos) {
  const ultimo = MESES_AGENDA[MESES_AGENDA.length - 1]
  const fim = new Date(ultimo.ano, ultimo.mes + 1, 0)
  for (let d = hoje(); d <= fim; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    if (diaDisponivel(d, duracao, compromissos)) return d
  }
  return null
}

/** Índice em MESES_AGENDA do mês de uma data (ou 0). */
export const indiceDoMes = (data) => Math.max(0, MESES_AGENDA.findIndex((m) => m.ano === data.getFullYear() && m.mes === data.getMonth()))

/** Separa os horários em manhã, tarde e noite. */
export function agruparPorPeriodo(livres) {
  const grupos = [
    { nome: 'Manhã', ate: 12 * 60, itens: [] },
    { nome: 'Tarde', ate: 18 * 60, itens: [] },
    { nome: 'Noite', ate: 24 * 60, itens: [] },
  ]
  for (const l of livres) grupos.find((g) => emMinutos(l.horario) < g.ate).itens.push(l)
  return grupos.filter((g) => g.itens.length)
}

/** Link "Adicionar ao Google Agenda" para a cliente salvar o próprio horário. */
export function linkGoogleAgenda({ titulo, inicio, duracaoMin, local }) {
  const fim = new Date(inicio.getTime() + duracaoMin * 60000)
  const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: titulo,
    dates: `${f(inicio)}/${f(fim)}`,
    ctz: 'America/Sao_Paulo',
    location: local,
  })
  return `https://calendar.google.com/calendar/render?${params}`
}

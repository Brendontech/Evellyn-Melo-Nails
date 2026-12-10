/**
 * Camada de dados da agenda.
 *
 * MODO DEMONSTRAÇÃO: gera compromissos de exemplo (sempre os mesmos para cada data)
 * para a cliente validar o fluxo. Nenhum dado é enviado.
 *
 * Em produção, troque o corpo das funções por chamadas ao backend:
 *
 *  buscarCompromissos(inicio, fim)
 *    GET /api/agenda/compromissos?inicio=YYYY-MM-DD&fim=YYYY-MM-DD
 *    O backend consulta a Google Calendar API (freebusy.query ou events.list) na agenda
 *    da Evellyn e devolve, por dia: [{ inicio: 'HH:MM', fim: 'HH:MM', tipo }].
 *    Compromissos pessoais dela entram como 'bloqueio'; agendamentos do site como 'atendimento'.
 *
 *  criarAgendamento(dados)
 *    POST /api/agendamentos
 *    O backend confere de novo se o horário está livre (evita duas clientes no mesmo horário),
 *    grava a cliente no banco, cria o evento no Google Agenda (events.insert),
 *    envia a confirmação no WhatsApp e agenda o lembrete para o dia anterior.
 */
import { MESES_AGENDA } from '../data/site'
import { chaveData, emHorario } from '../lib/agenda'

const espera = (ms) => new Promise((r) => setTimeout(r, ms))

// número pseudoaleatório fixo por data (o exemplo não muda a cada visita)
function semente(data, n) {
  let h = (data.getMonth() * 31 + data.getDate()) * 97 + n * 13 + 7
  h = Math.imul(h ^ (h >>> 7), 2246822519)
  h ^= h >>> 13
  h = Math.imul(h, 3266489917)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

/** @returns {Promise<Map<string, {inicio:string, fim:string, tipo:'atendimento'|'bloqueio'}[]>>} */
export async function buscarCompromissos() {
  const mapa = new Map()
  const duracoes = [60, 90, 90, 120]
  const inicios = [7 * 60, 8 * 60 + 30, 10 * 60, 13 * 60 + 30, 15 * 60, 16 * 60 + 30, 18 * 60]
  for (const { ano, mes } of MESES_AGENDA) {
    const dias = new Date(ano, mes + 1, 0).getDate()
    for (let d = 1; d <= dias; d++) {
      const data = new Date(ano, mes, d)
      const lista = []
      const qtd = Math.floor(semente(data, 1) * 5) // 0 a 4 atendimentos já marcados
      let ultimoFim = 0
      for (let i = 0; i < qtd; i++) {
        const ini = inicios[Math.floor(semente(data, i + 2) * inicios.length)]
        const dur = duracoes[Math.floor(semente(data, i + 9) * duracoes.length)]
        if (ini < ultimoFim + 30) continue
        lista.push({ inicio: emHorario(ini), fim: emHorario(ini + dur), tipo: 'atendimento' })
        ultimoFim = ini + dur
      }
      if (semente(data, 20) < 0.05) lista.push({ inicio: '07:00', fim: '20:30', tipo: 'bloqueio' }) // dia bloqueado
      if (lista.length) mapa.set(chaveData(data), lista)
    }
  }
  return mapa
}

/**
 * @param {{data: Date, horario: string, procedimentoId: string, nome: string, telefone: string, valor: number}} dados
 */
export async function criarAgendamento(dados) {
  await espera(700)
  return { id: `demo-${Date.now()}`, status: 'confirmado', ...dados }
}

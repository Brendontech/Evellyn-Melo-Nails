import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { chaveData, emHorario, emMinutos } from '../lib/agenda'
import { dadosDeExemplo } from './dados'

const CHAVE = 'universe-painel-demo-v1'

function carregar() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo) return JSON.parse(salvo)
  } catch {
    /* navegador sem armazenamento: usa o exemplo */
  }
  return dadosDeExemplo()
}

const novoId = (p) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

function reducer(s, a) {
  switch (a.tipo) {
    case 'salvarAgendamento': {
      const existe = s.agendamentos.some((x) => x.id === a.item.id)
      const item = existe ? a.item : { ...a.item, id: novoId('a') }
      return { ...s, agendamentos: existe ? s.agendamentos.map((x) => (x.id === item.id ? item : x)) : [...s.agendamentos, item] }
    }
    case 'statusAgendamento':
      return { ...s, agendamentos: s.agendamentos.map((x) => (x.id === a.id ? { ...x, status: a.status } : x)) }
    case 'salvarCliente': {
      const existe = s.clientes.some((x) => x.id === a.item.id)
      return { ...s, clientes: existe ? s.clientes.map((x) => (x.id === a.item.id ? a.item : x)) : [...s.clientes, a.item] }
    }
    case 'salvarBloqueio':
      return { ...s, bloqueios: [...s.bloqueios, { ...a.item, id: novoId('b') }] }
    case 'removerBloqueio':
      return { ...s, bloqueios: s.bloqueios.filter((b) => b.id !== a.id) }
    case 'salvarPrecos':
      return { ...s, procedimentos: a.procedimentos, adicionais: a.adicionais }
    case 'salvarConfig':
      return { ...s, config: a.config }
    case 'restaurar':
      return dadosDeExemplo()
    default:
      return s
  }
}

const Ctx = createContext(null)

export function PainelProvider({ children }) {
  const [estado, despachar] = useReducer(reducer, null, carregar)

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado))
    } catch {
      /* sem armazenamento: as mudanças valem só nesta visita */
    }
  }, [estado])

  const derivados = useMemo(() => {
    const clientePorId = new Map(estado.clientes.map((c) => [c.id, c]))
    const procPorId = new Map(estado.procedimentos.map((p) => [p.id, p]))
    const porDia = new Map()
    for (const ag of estado.agendamentos) {
      if (!porDia.has(ag.data)) porDia.set(ag.data, [])
      porDia.get(ag.data).push(ag)
    }
    for (const lista of porDia.values()) lista.sort((x, y) => x.inicio.localeCompare(y.inicio))
    const bloqueiosPorDia = new Map()
    for (const b of estado.bloqueios) {
      if (!bloqueiosPorDia.has(b.data)) bloqueiosPorDia.set(b.data, [])
      bloqueiosPorDia.get(b.data).push(b)
    }
    return { clientePorId, procPorId, porDia, bloqueiosPorDia }
  }, [estado])

  const valor = useMemo(() => ({ ...estado, ...derivados, despachar }), [estado, derivados])
  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>
}

export const usePainel = () => useContext(Ctx)

export const ativos = (lista = []) => lista.filter((a) => a.status !== 'cancelado')

/**
 * Horários livres no painel, com as regras que a Evellyn editou em "Horários".
 * ignorarId: ao remarcar, o próprio atendimento não conta como ocupado.
 * A Evellyn pode passar do limite diário (ela decide), por isso o limite só gera aviso.
 */
export function livresNoDia(estado, data, duracao, ignorarId) {
  const { config } = estado
  if (config.diasFechados.includes(data.getDay())) return []
  const chave = chaveData(data)
  const ags = ativos(estado.porDia.get(chave)).filter((a) => a.id !== ignorarId)
  const bloq = estado.bloqueiosPorDia.get(chave) ?? []
  const folga = config.intervalo
  const ocupados = [
    { inicio: emMinutos(config.almocoInicio), fim: emMinutos(config.almocoFim) },
    ...ags.map((a) => ({ inicio: emMinutos(a.inicio) - folga, fim: emMinutos(a.fim) + folga })),
    ...bloq.map((b) => ({ inicio: emMinutos(b.inicio), fim: emMinutos(b.fim) })),
  ]
  let minimo = -1
  const agora = new Date()
  if (chave === chaveData(agora)) minimo = agora.getHours() * 60 + agora.getMinutes() + 30
  const livres = []
  for (let ini = emMinutos(config.abertura); ini <= emMinutos(config.ultimoInicio); ini += 30) {
    if (ini < minimo) continue
    const fim = ini + duracao
    if (!ocupados.some((o) => ini < o.fim && fim > o.inicio)) livres.push(emHorario(ini))
  }
  return livres
}

/**
 * Linha do tempo de um dia para a lista: atendimentos, almoço, bloqueios e os buracos livres
 * (já descontando o intervalo entre clientes). Livres com menos de 1h não aparecem.
 */
export function linhaDoDia(estado, chave) {
  const { config } = estado
  const ags = ativos(estado.porDia.get(chave))
  const bloq = estado.bloqueiosPorDia.get(chave) ?? []
  if (bloq.some((b) => b.diaInteiro)) return { itens: [], livreMin: 0, folga: bloq.find((b) => b.diaInteiro) }

  const ocupados = [
    ...ags.map((a) => ({ tipo: 'ag', inicio: emMinutos(a.inicio), fim: emMinutos(a.fim), ag: a })),
    { tipo: 'almoco', inicio: emMinutos(config.almocoInicio), fim: emMinutos(config.almocoFim) },
    ...bloq.map((b) => ({ tipo: 'bloqueio', inicio: emMinutos(b.inicio), fim: emMinutos(b.fim), bloqueio: b })),
  ].sort((x, y) => x.inicio - y.inicio)

  const abre = emMinutos(config.abertura)
  const fecha = emMinutos(config.ultimoInicio) + 60
  const itens = []
  let cursor = abre
  let anteriorAg = false
  let livreMin = 0
  for (const o of ocupados) {
    const ini = cursor + (anteriorAg ? config.intervalo : 0)
    const fim = Math.min(o.inicio - (o.tipo === 'ag' ? config.intervalo : 0), fecha)
    if (fim - ini >= 60) {
      itens.push({ tipo: 'livre', inicio: ini, fim })
      livreMin += fim - ini
    }
    itens.push(o)
    if (o.fim > cursor) {
      cursor = o.fim
      anteriorAg = o.tipo === 'ag'
    }
  }
  const ini = cursor + (anteriorAg ? config.intervalo : 0)
  if (fecha - ini >= 60) {
    itens.push({ tipo: 'livre', inicio: ini, fim: fecha })
    livreMin += fecha - ini
  }
  return { itens, livreMin, folga: null }
}

import { useMemo, useState } from 'react'
import { CaretLeft, CaretRight, LockSimple, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { chaveData, emMinutos } from '../../lib/agenda'
import { DIAS_CURTOS, brl } from '../../lib/format'
import { ativos, usePainel } from '../store'
import { deChave, diasDaSemana, hojeChave, somarDias, STATUS, tituloData } from '../util'
import { BTN } from '../ui/campos'
import DetalheAgendamento from './DetalheAgendamento'
import FormAgendamento from './FormAgendamento'
import FormBloqueio from './FormBloqueio'

const ALTURA_HORA = 72 // px por hora na linha do tempo

export default function AgendaView() {
  const [modo, setModo] = useState('dia')
  const [data, setData] = useState(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  })
  const [aberto, setAberto] = useState(null) // { tipo: 'detalhe'|'form'|'bloqueio', ... }

  const andar = (dir) => {
    if (modo === 'dia') setData((d) => somarDias(d, dir))
    else if (modo === 'semana') setData((d) => somarDias(d, dir * 7))
    else setData((d) => new Date(d.getFullYear(), d.getMonth() + dir, 1))
  }

  const irPara = (d, novoModo = 'dia') => {
    setData(d)
    setModo(novoModo)
  }

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="rotulo m-0">Agenda</p>
          <h1 className="m-0 mt-2 font-serif text-[clamp(1.6rem,3vw,2.1rem)] font-medium tracking-[0.02em]">{tituloData(modo, data)}</h1>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <button type="button" className={BTN.secundario} onClick={() => setAberto({ tipo: 'bloqueio' })}>
            <LockSimple size={18} aria-hidden="true" /> <span>Bloquear<span className="hidden sm:inline"> horário</span></span>
          </button>
          <button type="button" className={BTN.primario} aria-label="Novo agendamento" onClick={() => setAberto({ tipo: 'form', data: chaveData(data) })}>
            <Plus size={18} weight="bold" aria-hidden="true" /> <span className="sm:hidden">Agendar</span><span className="hidden sm:inline">Novo agendamento</span>
          </button>
        </div>
      </div>

      <Resumo />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button type="button" className="btn-circulo" onClick={() => andar(-1)} aria-label="Anterior">
            <CaretLeft size={18} weight="bold" />
          </button>
          <button type="button" className="btn-secundario min-h-[44px] px-5" onClick={() => irPara(deChave(hojeChave()), modo)}>
            Hoje
          </button>
          <button type="button" className="btn-circulo" onClick={() => andar(1)} aria-label="Próximo">
            <CaretRight size={18} weight="bold" />
          </button>
        </div>
        <div className="flex rounded-full border border-hair p-1" role="tablist" aria-label="Visualização">
          {[
            ['dia', 'Dia'],
            ['semana', 'Semana'],
            ['mes', 'Mês'],
          ].map(([id, nome]) => (
            <button key={id} type="button" role="tab" aria-selected={modo === id} data-ativo={modo === id} className="p-aba" onClick={() => setModo(id)}>
              {nome}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {modo === 'dia' && <VistaDia data={data} abrir={setAberto} />}
        {modo === 'semana' && <VistaSemana data={data} abrir={setAberto} irPara={irPara} />}
        {modo === 'mes' && <VistaMes data={data} irPara={irPara} />}
      </div>

      <DetalheAgendamento
        id={aberto?.tipo === 'detalhe' ? aberto.id : null}
        aoFechar={() => setAberto(null)}
        remarcar={(item) => setAberto({ tipo: 'form', item })}
      />
      <FormAgendamento
        aberto={aberto?.tipo === 'form'}
        item={aberto?.item}
        dataInicial={aberto?.data}
        clienteInicial={aberto?.clienteId}
        aoFechar={() => setAberto(null)}
      />
      <FormBloqueio aberto={aberto?.tipo === 'bloqueio'} dataInicial={chaveData(data)} aoFechar={() => setAberto(null)} />
    </>
  )
}

/* ---------- números do topo ---------- */
function Resumo() {
  const p = usePainel()
  const r = useMemo(() => {
    const hoje = hojeChave()
    const doDia = ativos(p.porDia.get(hoje))
    const agora = new Date()
    const minAgora = agora.getHours() * 60 + agora.getMinutes()
    const proximo = doDia.find((a) => a.status === 'confirmado' && emMinutos(a.fim) > minAgora)
    const semana = diasDaSemana(new Date()).flatMap((d) => ativos(p.porDia.get(chaveData(d))))
    const mes = new Date().getMonth()
    const doMes = p.agendamentos.filter((a) => deChave(a.data).getMonth() === mes && a.status === 'concluido')
    return {
      hoje: doDia.length,
      proximo,
      semanaQtd: semana.length,
      semanaValor: semana.reduce((s, a) => s + a.valor, 0),
      mesValor: doMes.reduce((s, a) => s + a.valor, 0),
      mesQtd: doMes.length,
    }
  }, [p])

  const cartoes = [
    {
      titulo: 'Hoje',
      valor: `${r.hoje} ${r.hoje === 1 ? 'atendimento' : 'atendimentos'}`,
      extra: r.proximo ? `Próxima: ${r.proximo.inicio} · ${p.clientePorId.get(r.proximo.clienteId)?.nome.split(' ')[0]}` : 'Nenhuma cliente a seguir',
    },
    { titulo: 'Esta semana', valor: brl(r.semanaValor), extra: `${r.semanaQtd} atendimentos marcados` },
    { titulo: 'Recebido no mês', valor: brl(r.mesValor), extra: `${r.mesQtd} atendimentos concluídos` },
  ]

  return (
    <ul className="sem-scrollbar -mx-5 m-0 mt-8 flex snap-x list-none gap-3 overflow-x-auto px-5 py-0 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
      {cartoes.map((c) => (
        <li key={c.titulo} className="p-cartao w-[78%] shrink-0 snap-start px-5 py-5 sm:w-auto">
          <p className="m-0 text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-mute">{c.titulo}</p>
          <p className="m-0 mt-2 text-[1.6rem] font-semibold tabular-nums text-cream">{c.valor}</p>
          <p className="m-0 mt-1 text-[0.92rem] text-mute">{c.extra}</p>
        </li>
      ))}
    </ul>
  )
}

/* ---------- bloco de um atendimento ---------- */
function Bloco({ ag, compacto, onClick, style }) {
  const p = usePainel()
  const curto = emMinutos(ag.fim) - emMinutos(ag.inicio) <= 60
  const cliente = p.clientePorId.get(ag.clienteId)
  const proc = p.procPorId.get(ag.procedimentoId)
  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      className={`flex w-full flex-col overflow-hidden rounded-xl border-l-4 px-3 py-2 text-left transition-colors hover:brightness-125 ${STATUS[ag.status].bloco}`}
    >
      <span className={`flex min-w-0 gap-2 ${curto && !compacto ? 'items-baseline' : 'flex-col gap-0'}`}>
        <span className="shrink-0 text-[0.82rem] font-semibold tabular-nums text-nude">
          {ag.inicio}{compacto ? '' : ` – ${ag.fim}`}
        </span>
        <span className={`truncate font-semibold text-cream ${compacto ? 'text-[0.88rem]' : 'text-[1rem]'}`}>{compacto ? cliente?.nome.split(' ')[0] : cliente?.nome}</span>
      </span>
      <span className={`truncate text-mute ${compacto ? 'text-[0.8rem]' : 'text-[0.9rem]'}`}>{proc?.nome}</span>
    </button>
  )
}

/* ---------- linha do tempo (dia e semana usam a mesma régua) ---------- */
function useRegua() {
  const { config } = usePainel()
  const ini = Math.floor(emMinutos(config.abertura) / 60)
  const fim = Math.ceil((emMinutos(config.ultimoInicio) + 120) / 60)
  const horas = Array.from({ length: fim - ini }, (_, i) => ini + i)
  const topo = (hhmm) => ((emMinutos(hhmm) - ini * 60) / 60) * ALTURA_HORA
  return { horas, topo, altura: horas.length * ALTURA_HORA }
}

function ColunaHoras({ horas }) {
  return (
    <div className="relative w-14 shrink-0" aria-hidden="true">
      {horas.map((h, i) => (
        <span key={h} className="absolute right-3 -translate-y-1/2 text-[0.8rem] tabular-nums text-mute" style={{ top: i * ALTURA_HORA }}>
          {String(h).padStart(2, '0')}:00
        </span>
      ))}
    </div>
  )
}

function Coluna({ chave, regua, abrir, compacto }) {
  const p = usePainel()
  const ags = ativos(p.porDia.get(chave))
  const bloq = p.bloqueiosPorDia.get(chave) ?? []
  const fechado = p.config.diasFechados.includes(deChave(chave).getDay())
  const almoco = { top: regua.topo(p.config.almocoInicio), h: regua.topo(p.config.almocoFim) - regua.topo(p.config.almocoInicio) }

  return (
    <div className={`relative flex-1 ${fechado ? 'bg-cream/[0.02]' : ''}`} style={{ height: regua.altura }}>
      {regua.horas.map((h, i) => (
        <div key={h} className="absolute inset-x-0 border-t border-hair" style={{ top: i * ALTURA_HORA }} aria-hidden="true" />
      ))}
      {fechado || bloq.some((b) => b.diaInteiro) ? null : <div
        className="absolute inset-x-1 flex items-center justify-center rounded-lg bg-[repeating-linear-gradient(135deg,rgba(222,212,208,.05)_0_6px,transparent_6px_12px)] text-[0.78rem] text-mute"
        style={{ top: almoco.top, height: almoco.h }}
      >
        Almoço
      </div>}
      {bloq.map((b) => (
        <div
          key={b.id}
          className="absolute inset-x-1 flex items-start gap-1.5 rounded-lg border border-dashed border-mute/40 bg-ink-3/80 px-2.5 py-1.5 text-[0.8rem] text-mute"
          style={{ top: regua.topo(b.inicio), height: Math.max(28, regua.topo(b.fim) - regua.topo(b.inicio)) }}
        >
          <LockSimple size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {b.motivo || 'Bloqueado'}
        </div>
      ))}
      {ags.map((ag) => (
        <div key={ag.id} className="absolute inset-x-1 z-10 rounded-xl bg-ink-2" style={{ top: regua.topo(ag.inicio) + 1, height: regua.topo(ag.fim) - regua.topo(ag.inicio) - 2 }}>
          <Bloco ag={ag} compacto={compacto} style={{ height: '100%' }} onClick={() => abrir({ tipo: 'detalhe', id: ag.id })} />
        </div>
      ))}
    </div>
  )
}

function VistaDia({ data, abrir }) {
  const p = usePainel()
  const regua = useRegua()
  const chave = chaveData(data)
  const todos = p.porDia.get(chave) ?? []
  const fechado = p.config.diasFechados.includes(data.getDay())
  const qtd = ativos(todos).length

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <div className="p-cartao overflow-hidden py-5 pr-3">
        {fechado ? <p className="m-0 mb-4 px-5 text-mute">Dia sem atendimento (fechado).</p> : null}
        <div className="flex">
          <ColunaHoras horas={regua.horas} />
          <Coluna chave={chave} regua={regua} abrir={abrir} />
        </div>
      </div>

      {/* lista do dia, com atalho para o WhatsApp de cada cliente */}
      <aside className="p-cartao order-first h-fit px-5 py-5 lg:order-none">
        <div className="flex items-baseline justify-between">
          <h2 className="m-0 text-[1.05rem] font-semibold">Clientes do dia</h2>
          <span className={`text-[0.88rem] tabular-nums ${qtd >= p.config.maxPorDia ? 'text-gold-light' : 'text-mute'}`}>
            {qtd} de {p.config.maxPorDia}
          </span>
        </div>
        {todos.length === 0 ? (
          <p className="m-0 mt-4 text-mute">Nenhum atendimento marcado.</p>
        ) : (
          <ul className="m-0 mt-3 list-none divide-y divide-hair p-0">
            {todos.map((ag) => {
              const c = p.clientePorId.get(ag.clienteId)
              return (
                <li key={ag.id} className="flex items-center gap-3 py-3">
                  <button type="button" onClick={() => abrir({ tipo: 'detalhe', id: ag.id })} className="min-w-0 flex-1 text-left">
                    <span className="block text-[0.85rem] tabular-nums text-nude">{ag.inicio}</span>
                    <span className={`block truncate font-semibold ${ag.status === 'cancelado' ? 'text-mute line-through' : 'text-cream'}`}>{c?.nome}</span>
                    <span className="block truncate text-[0.88rem] text-mute">{p.procPorId.get(ag.procedimentoId)?.nome}</span>
                  </button>
                  <span className={`shrink-0 rounded-full px-2.5 py-1 text-[0.75rem] font-semibold ${STATUS[ag.status].selo}`}>{STATUS[ag.status].nome}</span>
                </li>
              )
            })}
          </ul>
        )}
        <p className="m-0 mt-4 flex items-center gap-2 border-t border-hair pt-4 text-[0.85rem] text-mute">
          <WhatsappLogo size={18} className="shrink-0 text-gold-light" aria-hidden="true" />
          Lembretes de amanhã saem automaticamente às 10h.
        </p>
      </aside>
    </div>
  )
}

function VistaSemana({ data, abrir, irPara }) {
  const p = usePainel()
  const regua = useRegua()
  const dias = diasDaSemana(data).filter((d) => !p.config.diasFechados.includes(d.getDay()))
  const hoje = hojeChave()

  return (
    <div className="p-cartao overflow-x-auto py-4 pr-3">
      <div className="min-w-[820px]">
        <div className="flex pb-3">
          <div className="w-14 shrink-0" />
          {dias.map((d) => {
            const k = chaveData(d)
            return (
              <button key={k} type="button" onClick={() => irPara(d)} className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1 hover:bg-cream/[0.04]">
                <span className="text-[0.75rem] font-semibold tracking-[0.12em] text-mute">{DIAS_CURTOS[d.getDay()]}</span>
                <span className={`grid h-9 w-9 place-items-center rounded-full text-[1.05rem] font-semibold tabular-nums ${k === hoje ? 'bg-gold-light text-ink' : 'text-cream'}`}>{d.getDate()}</span>
              </button>
            )
          })}
        </div>
        <div className="flex">
          <ColunaHoras horas={regua.horas} />
          {dias.map((d) => (
            <div key={chaveData(d)} className="flex flex-1 border-l border-hair">
              <Coluna chave={chaveData(d)} regua={regua} abrir={abrir} compacto />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function VistaMes({ data, irPara }) {
  const p = usePainel()
  const ano = data.getFullYear()
  const mes = data.getMonth()
  const primeiro = new Date(ano, mes, 1)
  const vazios = (primeiro.getDay() + 6) % 7
  const total = new Date(ano, mes + 1, 0).getDate()
  const hoje = hojeChave()
  const celulas = [...Array(vazios).fill(null), ...Array.from({ length: total }, (_, i) => new Date(ano, mes, i + 1))]

  return (
    <div className="p-cartao p-3 sm:p-5">
      <div className="grid grid-cols-7 pb-2">
        {['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'].map((d) => (
          <span key={d} className="text-center text-[0.75rem] font-semibold tracking-[0.12em] text-mute">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {celulas.map((d, i) => {
          if (!d) return <span key={`v${i}`} />
          const k = chaveData(d)
          const ags = ativos(p.porDia.get(k))
          const bloq = (p.bloqueiosPorDia.get(k) ?? []).some((b) => b.diaInteiro)
          const fechado = p.config.diasFechados.includes(d.getDay())
          const cheio = ags.length >= p.config.maxPorDia
          const valor = ags.reduce((s, a) => s + a.valor, 0)
          return (
            <button
              key={k}
              type="button"
              onClick={() => irPara(d)}
              className={`flex min-h-[72px] flex-col rounded-xl border p-2 text-left transition-colors sm:min-h-[104px] sm:p-3 ${
                k === hoje ? 'border-gold-light/60 bg-gold-light/[0.06]' : 'border-hair hover:border-cream/25'
              } ${fechado || bloq ? 'opacity-50' : ''}`}
            >
              <span className="text-[0.95rem] font-semibold tabular-nums text-cream">{d.getDate()}</span>
              {bloq ? (
                <span className="mt-auto flex items-center gap-1 text-[0.75rem] text-mute">
                  <LockSimple size={12} aria-hidden="true" /> <span className="hidden sm:inline">Bloqueado</span>
                </span>
              ) : ags.length ? (
                <span className="mt-auto">
                  <span className="flex gap-1" aria-hidden="true">
                    {ags.map((a) => (
                      <span key={a.id} className={`h-1.5 flex-1 rounded-full ${a.status === 'concluido' ? 'bg-lavanda' : 'bg-gold-light'}`} />
                    ))}
                  </span>
                  <span className={`mt-1.5 hidden text-[0.8rem] sm:block ${cheio ? 'text-gold-light' : 'text-mute'}`}>
                    {ags.length} {cheio ? '· cheio' : ags.length === 1 ? 'cliente' : 'clientes'}
                  </span>
                  <span className="hidden text-[0.8rem] tabular-nums text-mute lg:block">{brl(valor)}</span>
                  <span className="sr-only">{ags.length} atendimentos</span>
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.85rem] text-mute">
        <span className="inline-flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-gold-light" /> Confirmado</span>
        <span className="inline-flex items-center gap-2"><span className="h-2 w-5 rounded-full bg-lavanda" /> Concluído</span>
        <span className="inline-flex items-center gap-2"><LockSimple size={14} /> Dia bloqueado</span>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { CaretLeft, CaretRight, ForkKnife, LockSimple, Plus, SunHorizon } from '@phosphor-icons/react'
import { chaveData, emHorario, emMinutos } from '../../lib/agenda'
import { DIAS_SEMANA, MESES, brl, duracaoTexto } from '../../lib/format'
import { ativos, linhaDoDia, usePainel } from '../store'
import { deChave, diasDaSemana, hojeChave, iniciais, inicial, saudacao, somarDias, STATUS } from '../util'
import DetalheAgendamento from './DetalheAgendamento'
import FormAgendamento from './FormAgendamento'
import FormBloqueio from './FormBloqueio'

const hojeData = () => deChave(hojeChave())
const LETRAS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
const semCentavos = (v) => brl(v).replace(',00', '')

export default function AgendaView() {
  const [modo, setModo] = useState('dia')
  const [data, setData] = useState(hojeData)
  const [aberto, setAberto] = useState(null)

  const andar = (dir) => {
    if (modo === 'mes') setData((d) => new Date(d.getFullYear(), d.getMonth() + dir, 1))
    else setData((d) => somarDias(d, dir * 7))
  }
  const irPara = (d) => {
    setData(d)
    setModo('dia')
  }
  const novo = (extra = {}) => setAberto({ tipo: 'form', data: chaveData(data), ...extra })

  const ehHoje = chaveData(data) === hojeChave()
  const dataExtenso = inicial(`${DIAS_SEMANA[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}`)
  const titulo = modo === 'mes' ? inicial(`${MESES[data.getMonth()]} ${data.getFullYear()}`) : modo === 'dia' && ehHoje ? 'Hoje' : modo === 'dia' ? dataExtenso : 'Semana'

  return (
    <>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="min-w-0">
          {/* cabeçalho */}
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="m-0 text-[0.92rem] text-mute">{saudacao()}, Evellyn</p>
              <h1 className="p-titulo mt-1">{titulo}</h1>
              {modo === 'dia' && ehHoje ? <p className="m-0 mt-1 text-[0.92rem] text-mute">{dataExtenso}</p> : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" className="p-icone-btn lg:hidden" onClick={() => setAberto({ tipo: 'bloqueio' })} aria-label="Bloquear horário">
                <LockSimple size={19} />
              </button>
              <button type="button" className="btn-secundario hidden min-h-[46px]! px-5 lg:inline-flex" onClick={() => setAberto({ tipo: 'bloqueio' })}>
                <LockSimple size={18} aria-hidden="true" /> Bloquear horário
              </button>
              <button type="button" className="btn-primario hidden min-h-[46px]! px-5 lg:inline-flex" onClick={() => novo()}>
                <Plus size={18} weight="bold" aria-hidden="true" /> Novo agendamento
              </button>
            </div>
          </div>

          {/* controles */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <div className="p-segmento" role="tablist" aria-label="Visualização">
              {[
                ['dia', 'Dia', ''],
                ['semana', 'Semana', 'hidden lg:inline-flex'],
                ['mes', 'Mês', ''],
              ].map(([id, nome, extra]) => (
                <button key={id} type="button" role="tab" aria-selected={modo === id} data-ativo={modo === id} className={`p-aba ${extra}`} onClick={() => setModo(id)}>
                  {nome}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {!ehHoje ? (
                <button type="button" className="min-h-[40px] rounded-[12px] px-3.5 text-[0.9rem] font-semibold text-gold-light hover:bg-[#efe7f1]" onClick={() => setData(hojeData())}>
                  Hoje
                </button>
              ) : null}
              {modo !== 'dia' ? (
                <>
                  <button type="button" className="p-icone-btn h-10! w-10!" onClick={() => andar(-1)} aria-label="Anterior">
                    <CaretLeft size={16} weight="bold" />
                  </button>
                  <button type="button" className="p-icone-btn h-10! w-10!" onClick={() => andar(1)} aria-label="Próximo">
                    <CaretRight size={16} weight="bold" />
                  </button>
                </>
              ) : null}
            </div>
          </div>

          {modo === 'dia' ? (
            <>
              <FaixaSemana data={data} setData={setData} />
              <VistaDia data={data} abrir={setAberto} novo={novo} />
            </>
          ) : null}
          {modo === 'semana' ? <VistaSemana data={data} abrir={setAberto} irPara={irPara} /> : null}
          {modo === 'mes' ? <VistaMes data={data} irPara={irPara} /> : null}
        </div>

        {/* coluna da direita (computador) */}
        <aside className="hidden lg:block">
          <div className="sticky top-10 flex flex-col gap-6">
            <MiniMes data={data} irPara={irPara} />
            <Proximas abrir={setAberto} />
          </div>
        </aside>
      </div>

      {/* botão de agendar (celular) */}
      <button
        type="button"
        onClick={() => novo()}
        aria-label="Novo agendamento"
        className="fixed bottom-[92px] right-4 z-30 grid h-14 w-14 place-items-center rounded-[18px] bg-gold-light text-white shadow-[0_12px_28px_-8px_rgba(77,47,85,0.6)] transition-transform active:scale-95 lg:hidden"
      >
        <Plus size={26} weight="bold" />
      </button>

      <DetalheAgendamento id={aberto?.tipo === 'detalhe' ? aberto.id : null} aoFechar={() => setAberto(null)} remarcar={(item) => setAberto({ tipo: 'form', item })} />
      <FormAgendamento
        aberto={aberto?.tipo === 'form'}
        item={aberto?.item}
        dataInicial={aberto?.data}
        horarioInicial={aberto?.horario}
        clienteInicial={aberto?.clienteId}
        aoFechar={() => setAberto(null)}
      />
      <FormBloqueio aberto={aberto?.tipo === 'bloqueio'} dataInicial={chaveData(data)} aoFechar={() => setAberto(null)} />
    </>
  )
}

/* ---------- faixa com os 7 dias da semana ---------- */
function FaixaSemana({ data, setData }) {
  const p = usePainel()
  const dias = diasDaSemana(data)
  const sel = chaveData(data)
  const hoje = hojeChave()
  return (
    <div className="mt-5 flex items-center gap-1 sm:gap-2">
      <button type="button" className="grid h-10 w-7 shrink-0 place-items-center text-mute hover:text-cream" onClick={() => setData((d) => somarDias(d, -7))} aria-label="Semana anterior">
        <CaretLeft size={18} weight="bold" />
      </button>
      <div className="grid flex-1 grid-cols-7 gap-1 sm:gap-2">
        {dias.map((d) => {
          const k = chaveData(d)
          const qtd = ativos(p.porDia.get(k)).length
          const fechado = p.config.diasFechados.includes(d.getDay()) || (p.bloqueiosPorDia.get(k) ?? []).some((b) => b.diaInteiro)
          const ativo = k === sel
          return (
            <button
              key={k}
              type="button"
              onClick={() => setData(d)}
              aria-pressed={ativo}
              aria-label={`${DIAS_SEMANA[d.getDay()]} ${d.getDate()}, ${qtd} atendimentos`}
              className={`flex flex-col items-center gap-1 rounded-[16px] py-2.5 transition-all duration-200 ${
                ativo ? 'bg-gold-light text-white shadow-[0_8px_18px_-8px_rgba(77,47,85,0.7)]' : k === hoje ? 'bg-white text-cream ring-1 ring-gold-light/40' : 'text-cream hover:bg-white'
              } ${fechado && !ativo ? 'opacity-45' : ''}`}
            >
              <span className={`text-[0.72rem] font-semibold ${ativo ? 'text-white/75' : 'text-mute'}`}>{LETRAS[d.getDay()]}</span>
              <span className="text-[1.1rem] font-bold tabular-nums leading-none">{d.getDate()}</span>
              <span className="flex h-1.5 gap-0.5" aria-hidden="true">
                {Array.from({ length: Math.min(qtd, 5) }).map((_, i) => (
                  <span key={i} className={`h-1 w-1 rounded-full ${ativo ? 'bg-white/80' : 'bg-gold-light/60'}`} />
                ))}
              </span>
            </button>
          )
        })}
      </div>
      <button type="button" className="grid h-10 w-7 shrink-0 place-items-center text-mute hover:text-cream" onClick={() => setData((d) => somarDias(d, 7))} aria-label="Próxima semana">
        <CaretRight size={18} weight="bold" />
      </button>
    </div>
  )
}

/* ---------- dia: resumo + lista ---------- */
function VistaDia({ data, abrir, novo }) {
  const p = usePainel()
  const chave = chaveData(data)
  const fechado = p.config.diasFechados.includes(data.getDay())
  const { itens, livreMin, folga } = useMemo(() => linhaDoDia(p, chave), [p, chave])
  const ags = ativos(p.porDia.get(chave))
  const cancelados = (p.porDia.get(chave) ?? []).filter((a) => a.status === 'cancelado')
  const total = ags.reduce((s, a) => s + a.valor, 0)
  const passado = chave < hojeChave()

  if (fechado || folga) {
    return (
      <div className="p-cartao entra mt-6 flex flex-col items-center px-6 py-12 text-center">
        <SunHorizon size={40} weight="light" className="text-gold-light" aria-hidden="true" />
        <p className="m-0 mt-3 text-[1.1rem] font-semibold text-cream">{folga ? folga.motivo || 'Dia bloqueado' : 'Dia de folga'}</p>
        <p className="m-0 mt-1 text-mute">{folga ? 'Este dia não aparece para as clientes.' : 'Você não atende neste dia da semana.'}</p>
      </div>
    )
  }

  return (
    <div key={chave}>
      <dl className="p-cartao entra mt-5 grid grid-cols-3 divide-x divide-hair py-3.5">
        {[
          ['Clientes', `${ags.length}/${p.config.maxPorDia}`],
          [passado ? 'Total' : 'Previsto', semCentavos(total)],
          ['Livre', livreMin && !passado ? duracaoTexto(livreMin) : '—'],
        ].map(([r, v]) => (
          <div key={r} className="px-3 text-center">
            <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-mute">{r}</dt>
            <dd className="m-0 mt-0.5 text-[1.15rem] font-bold tabular-nums text-cream">{v}</dd>
          </div>
        ))}
      </dl>

      <ol className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
        {itens.map((it, i) => (
          <li key={`${it.tipo}-${it.inicio}-${i}`} className="entra grid grid-cols-[46px_1fr] gap-2.5 sm:grid-cols-[56px_1fr] sm:gap-3" style={{ animationDelay: `${i * 30}ms` }}>
            <span className={`pt-3 text-right text-[0.88rem] font-bold tabular-nums ${it.tipo === 'ag' ? 'text-cream' : 'text-mute'}`}>{emHorario(it.inicio)}</span>
            {it.tipo === 'ag' ? <CartaoAtendimento ag={it.ag} onClick={() => abrir({ tipo: 'detalhe', id: it.ag.id })} /> : null}
            {it.tipo === 'livre' ? (
              passado ? (
                <span className="flex min-h-[46px] items-center rounded-[16px] border border-dashed border-hair px-4 text-[0.88rem] text-mute">Sem atendimento</span>
              ) : (
                <button
                  type="button"
                  onClick={() => novo({ horario: emHorario(it.inicio) })}
                  className="flex min-h-[50px] items-center justify-between gap-3 rounded-[16px] border border-dashed border-gold-light/30 px-4 text-left transition-colors hover:border-gold-light hover:bg-white"
                >
                  <span className="text-[0.9rem] text-mute">
                    Livre até {emHorario(it.fim)} <span className="whitespace-nowrap text-mute/70">· {duracaoTexto(it.fim - it.inicio)}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-[0.88rem] font-semibold text-gold-light">
                    <Plus size={15} weight="bold" aria-hidden="true" /> Agendar
                  </span>
                </button>
              )
            ) : null}
            {it.tipo === 'almoco' ? (
              <span className="flex min-h-[44px] items-center gap-2.5 rounded-[16px] bg-ink-3 px-4 text-[0.88rem] text-mute">
                <ForkKnife size={17} aria-hidden="true" /> Almoço até {emHorario(it.fim)}
              </span>
            ) : null}
            {it.tipo === 'bloqueio' ? (
              <span className="flex min-h-[44px] items-center gap-2.5 rounded-[16px] bg-ink-3 px-4 text-[0.88rem] text-mute">
                <LockSimple size={17} aria-hidden="true" /> {it.bloqueio.motivo || 'Bloqueado'} até {emHorario(it.fim)}
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {cancelados.length ? (
        <details className="mt-5 text-[0.9rem] text-mute">
          <summary className="cursor-pointer select-none py-2 font-semibold">
            {cancelados.length} {cancelados.length === 1 ? 'cancelado' : 'cancelados'} neste dia
          </summary>
          <ul className="m-0 mt-2 flex list-none flex-col gap-2 p-0">
            {cancelados.map((ag) => (
              <li key={ag.id}>
                <CartaoAtendimento ag={ag} onClick={() => abrir({ tipo: 'detalhe', id: ag.id })} />
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </div>
  )
}

function CartaoAtendimento({ ag, onClick }) {
  const p = usePainel()
  const c = p.clientePorId.get(ag.clienteId)
  const proc = p.procPorId.get(ag.procedimentoId)
  const st = STATUS[ag.status]
  return (
    <button type="button" onClick={onClick} className="p-cartao flex w-full min-w-0 items-stretch overflow-hidden text-left transition-transform active:scale-[0.99]">
      <span className={`w-1.5 shrink-0 ${st.barra}`} aria-hidden="true" />
      <span className="flex min-w-0 flex-1 items-center gap-3 px-3.5 py-3.5 sm:px-4">
        <span className="p-avatar hidden h-10 w-10 text-[0.85rem] sm:grid" aria-hidden="true">
          {iniciais(c?.nome)}
        </span>
        <span className="min-w-0 flex-1">
          <span className={`block truncate text-[1rem] font-semibold ${ag.status === 'cancelado' ? 'text-mute line-through' : 'text-cream'}`}>{c?.nome}</span>
          <span className="block truncate text-[0.86rem] text-mute">
            {proc?.nome} · até {ag.fim}
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <span className="text-[0.95rem] font-bold tabular-nums text-cream">{semCentavos(ag.valor)}</span>
          <span className={`rounded-full px-2 py-0.5 text-[0.68rem] font-bold ${st.selo}`}>{st.nome}</span>
        </span>
      </span>
    </button>
  )
}

/* ---------- semana (computador) ---------- */
const ALTURA_HORA = 64

function VistaSemana({ data, abrir, irPara }) {
  const p = usePainel()
  const ini = Math.floor(emMinutos(p.config.abertura) / 60)
  const fim = Math.ceil((emMinutos(p.config.ultimoInicio) + 120) / 60)
  const horas = Array.from({ length: fim - ini }, (_, i) => ini + i)
  const topo = (hhmm) => ((emMinutos(hhmm) - ini * 60) / 60) * ALTURA_HORA
  const dias = diasDaSemana(data).filter((d) => !p.config.diasFechados.includes(d.getDay()))
  const hoje = hojeChave()

  return (
    <div className="p-cartao mt-5 overflow-x-auto px-2 pb-4 pt-3">
      <div className="min-w-[760px]">
        <div className="flex pb-3">
          <div className="w-14 shrink-0" />
          {dias.map((d) => {
            const k = chaveData(d)
            return (
              <button key={k} type="button" onClick={() => irPara(d)} className="flex flex-1 flex-col items-center gap-1 rounded-[12px] py-1.5 hover:bg-ink">
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-mute">{DIAS_SEMANA[d.getDay()].slice(0, 3)}</span>
                <span className={`grid h-9 w-9 place-items-center rounded-full text-[1rem] font-bold tabular-nums ${k === hoje ? 'bg-gold-light text-white' : 'text-cream'}`}>{d.getDate()}</span>
              </button>
            )
          })}
        </div>
        <div className="flex">
          <div className="relative w-14 shrink-0" aria-hidden="true">
            {horas.map((h, i) => (
              <span key={h} className="absolute right-3 -translate-y-1/2 text-[0.75rem] tabular-nums text-mute" style={{ top: i * ALTURA_HORA }}>
                {String(h).padStart(2, '0')}h
              </span>
            ))}
          </div>
          {dias.map((d) => {
            const k = chaveData(d)
            const bloq = p.bloqueiosPorDia.get(k) ?? []
            return (
              <div key={k} className="relative flex-1 border-l border-hair" style={{ height: horas.length * ALTURA_HORA }}>
                {horas.map((h, i) => (
                  <div key={h} className="absolute inset-x-0 border-t border-hair" style={{ top: i * ALTURA_HORA }} aria-hidden="true" />
                ))}
                <div className="absolute inset-x-1 rounded-[8px] bg-ink-3/70" style={{ top: topo(p.config.almocoInicio), height: topo(p.config.almocoFim) - topo(p.config.almocoInicio) }} aria-hidden="true" />
                {bloq.map((b) => (
                  <div key={b.id} className="absolute inset-x-1 flex items-start gap-1 rounded-[8px] bg-ink-3 px-2 py-1 text-[0.75rem] text-mute" style={{ top: topo(b.inicio), height: Math.max(26, topo(b.fim) - topo(b.inicio)) }}>
                    <LockSimple size={12} className="mt-0.5 shrink-0" aria-hidden="true" /> {b.diaInteiro ? 'Folga' : b.motivo || 'Bloqueado'}
                  </div>
                ))}
                {ativos(p.porDia.get(k)).map((ag) => (
                  <button
                    key={ag.id}
                    type="button"
                    onClick={() => abrir({ tipo: 'detalhe', id: ag.id })}
                    className={`absolute inset-x-1 z-10 overflow-hidden rounded-[10px] border-l-[3px] px-2 py-1.5 text-left transition-[filter] hover:brightness-95 ${STATUS[ag.status].bloco}`}
                    style={{ top: topo(ag.inicio) + 1, height: topo(ag.fim) - topo(ag.inicio) - 2 }}
                  >
                    <span className="block text-[0.72rem] font-bold tabular-nums text-mute">{ag.inicio}</span>
                    <span className="block truncate text-[0.85rem] font-semibold text-cream">{p.clientePorId.get(ag.clienteId)?.nome.split(' ')[0]}</span>
                    <span className="block truncate text-[0.75rem] text-mute">{p.procPorId.get(ag.procedimentoId)?.nome}</span>
                  </button>
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ---------- mês ---------- */
function VistaMes({ data, irPara }) {
  const p = usePainel()
  const ano = data.getFullYear()
  const mes = data.getMonth()
  const vazios = (new Date(ano, mes, 1).getDay() + 6) % 7
  const total = new Date(ano, mes + 1, 0).getDate()
  const hoje = hojeChave()
  const celulas = [...Array(vazios).fill(null), ...Array.from({ length: total }, (_, i) => new Date(ano, mes, i + 1))]
  const doMes = celulas.filter(Boolean).flatMap((d) => ativos(p.porDia.get(chaveData(d))))

  return (
    <>
      <dl className="p-cartao entra mt-5 grid grid-cols-2 divide-x divide-hair py-3.5">
        <div className="px-3 text-center">
          <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-mute">Atendimentos</dt>
          <dd className="m-0 mt-0.5 text-[1.15rem] font-bold tabular-nums">{doMes.length}</dd>
        </div>
        <div className="px-3 text-center">
          <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-mute">Faturamento</dt>
          <dd className="m-0 mt-0.5 text-[1.15rem] font-bold tabular-nums">{semCentavos(doMes.reduce((s, a) => s + a.valor, 0))}</dd>
        </div>
      </dl>
      <div className="p-cartao mt-4 p-2.5 sm:p-4">
        <div className="grid grid-cols-7 pb-1.5">
          {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => (
            <span key={i} className="text-center text-[0.75rem] font-semibold text-mute">
              {d}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
          {celulas.map((d, i) => {
            if (!d) return <span key={`v${i}`} />
            const k = chaveData(d)
            const ags = ativos(p.porDia.get(k))
            const fechado = p.config.diasFechados.includes(d.getDay()) || (p.bloqueiosPorDia.get(k) ?? []).some((b) => b.diaInteiro)
            const cheio = ags.length >= p.config.maxPorDia
            const eHoje = k === hoje
            return (
              <button
                key={k}
                type="button"
                onClick={() => irPara(d)}
                className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-[12px] transition-colors sm:aspect-auto sm:min-h-[84px] sm:items-start sm:justify-start sm:p-2.5 ${
                  eHoje ? 'bg-gold-light text-white' : 'hover:bg-ink'
                } ${fechado ? 'opacity-40' : ''}`}
              >
                <span className="text-[0.95rem] font-bold tabular-nums leading-none">{d.getDate()}</span>
                {ags.length ? (
                  <>
                    <span className="flex gap-0.5 sm:hidden" aria-hidden="true">
                      {ags.slice(0, 4).map((a) => (
                        <span key={a.id} className={`h-1 w-1 rounded-full ${eHoje ? 'bg-white' : 'bg-gold-light/70'}`} />
                      ))}
                    </span>
                    <span className={`mt-auto hidden rounded-full px-2 py-0.5 text-[0.72rem] font-bold sm:inline ${eHoje ? 'bg-white/20' : cheio ? 'bg-[#efe7f1] text-gold-light' : 'bg-ink-3 text-mute'}`}>
                      {cheio ? 'Cheio' : `${ags.length} ${ags.length === 1 ? 'cliente' : 'clientes'}`}
                    </span>
                  </>
                ) : null}
              </button>
            )
          })}
        </div>
      </div>
    </>
  )
}

/* ---------- coluna da direita (computador) ---------- */
function MiniMes({ data, irPara }) {
  const p = usePainel()
  const [ref, setRef] = useState(() => new Date(data.getFullYear(), data.getMonth(), 1))
  const ano = ref.getFullYear()
  const mes = ref.getMonth()
  const vazios = (new Date(ano, mes, 1).getDay() + 6) % 7
  const total = new Date(ano, mes + 1, 0).getDate()
  const sel = chaveData(data)
  const hoje = hojeChave()
  return (
    <div className="p-cartao p-4">
      <div className="flex items-center justify-between">
        <span className="font-semibold capitalize">
          {MESES[mes]} {ano}
        </span>
        <span className="flex gap-1">
          <button type="button" className="grid h-8 w-8 place-items-center rounded-full text-mute hover:bg-ink" onClick={() => setRef(new Date(ano, mes - 1, 1))} aria-label="Mês anterior">
            <CaretLeft size={14} weight="bold" />
          </button>
          <button type="button" className="grid h-8 w-8 place-items-center rounded-full text-mute hover:bg-ink" onClick={() => setRef(new Date(ano, mes + 1, 1))} aria-label="Próximo mês">
            <CaretRight size={14} weight="bold" />
          </button>
        </span>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-y-1 text-center">
        {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => (
          <span key={i} className="pb-1 text-[0.7rem] font-semibold text-mute">
            {d}
          </span>
        ))}
        {Array.from({ length: vazios }).map((_, i) => (
          <span key={`v${i}`} />
        ))}
        {Array.from({ length: total }, (_, i) => new Date(ano, mes, i + 1)).map((d) => {
          const k = chaveData(d)
          const tem = ativos(p.porDia.get(k)).length > 0
          return (
            <button
              key={k}
              type="button"
              onClick={() => irPara(d)}
              className={`relative mx-auto grid h-9 w-9 place-items-center rounded-full text-[0.85rem] font-semibold tabular-nums transition-colors ${
                k === sel ? 'bg-gold-light text-white' : k === hoje ? 'text-gold-light ring-1 ring-gold-light/50' : 'text-cream hover:bg-ink'
              }`}
            >
              {d.getDate()}
              {tem && k !== sel ? <span className="absolute bottom-1 h-1 w-1 rounded-full bg-gold-light/60" aria-hidden="true" /> : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Proximas({ abrir }) {
  const p = usePainel()
  const agora = new Date()
  const chaveAgora = `${chaveData(agora)} ${emHorario(agora.getHours() * 60 + agora.getMinutes())}`
  const lista = p.agendamentos
    .filter((a) => a.status === 'confirmado' && `${a.data} ${a.inicio}` >= chaveAgora)
    .sort((a, b) => `${a.data}${a.inicio}`.localeCompare(`${b.data}${b.inicio}`))
    .slice(0, 5)
  return (
    <div className="p-cartao p-4">
      <p className="m-0 px-1 font-semibold">Próximas clientes</p>
      <ul className="m-0 mt-2 flex list-none flex-col p-0">
        {lista.map((a) => {
          const c = p.clientePorId.get(a.clienteId)
          const d = deChave(a.data)
          return (
            <li key={a.id}>
              <button type="button" onClick={() => abrir({ tipo: 'detalhe', id: a.id })} className="flex w-full items-center gap-3 rounded-[12px] px-1 py-2.5 text-left hover:bg-ink">
                <span className="p-avatar h-9 w-9 text-[0.78rem]">{iniciais(c?.nome)}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.92rem] font-semibold">{c?.nome}</span>
                  <span className="block text-[0.8rem] text-mute">
                    {a.data === hojeChave() ? 'Hoje' : `${DIAS_SEMANA[d.getDay()].slice(0, 3)}, ${d.getDate()}`} às {a.inicio}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

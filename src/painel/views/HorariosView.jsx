import { useState } from 'react'
import { LockSimple, Trash } from '@phosphor-icons/react'
import { useToast } from '../../components/ui/Toast'
import { emMinutos } from '../../lib/agenda'
import { DIAS_SEMANA, dataLonga } from '../../lib/format'
import { usePainel } from '../store'
import { inicial, deChave, hojeChave } from '../util'
import { BTN, Campo, Entrada, Interruptor, Selecao } from '../ui/campos'
import FormBloqueio from './FormBloqueio'

const ORDEM_DIAS = [1, 2, 3, 4, 5, 6, 0]

export default function HorariosView() {
  const p = usePainel()
  const toast = useToast()
  const [c, setC] = useState(p.config)
  const [erro, setErro] = useState('')
  const [bloquear, setBloquear] = useState(false)
  const mudou = JSON.stringify(c) !== JSON.stringify(p.config)
  const set = (campo) => (v) => setC((x) => ({ ...x, [campo]: v }))

  const salvar = () => {
    if (emMinutos(c.ultimoInicio) <= emMinutos(c.abertura)) return setErro('O último horário precisa ser depois da abertura.')
    if (emMinutos(c.almocoFim) <= emMinutos(c.almocoInicio)) return setErro('O fim do almoço precisa ser depois do início.')
    setErro('')
    p.despachar({ tipo: 'salvarConfig', config: c })
    toast('Horários atualizados')
  }

  const futuros = p.bloqueios.filter((b) => b.data >= hojeChave()).sort((a, b) => (a.data + a.inicio).localeCompare(b.data + b.inicio))

  return (
    <>
      <div>
        <p className="rotulo m-0">Horários</p>
        <h1 className="m-0 mt-2 font-serif text-[clamp(1.6rem,3vw,2.1rem)] font-medium tracking-[0.02em]">Como sua agenda funciona</h1>
        <p className="m-0 mt-2 max-w-[60ch] text-mute">O site só mostra para as clientes os horários que cabem nestas regras e que estão livres no seu Google Agenda.</p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="p-cartao px-5 py-6 sm:px-6">
          <h2 className="m-0 text-[1.05rem] font-semibold">Horário de atendimento</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            <Campo rotulo="Primeiro horário" id="h-abre">
              <Entrada id="h-abre" type="time" step="1800" value={c.abertura} onChange={(e) => set('abertura')(e.target.value)} />
            </Campo>
            <Campo rotulo="Último horário" id="h-ultimo" ajuda="Último início possível">
              <Entrada id="h-ultimo" type="time" step="1800" value={c.ultimoInicio} onChange={(e) => set('ultimoInicio')(e.target.value)} />
            </Campo>
            <Campo rotulo="Almoço das" id="h-alm-ini">
              <Entrada id="h-alm-ini" type="time" step="900" value={c.almocoInicio} onChange={(e) => set('almocoInicio')(e.target.value)} />
            </Campo>
            <Campo rotulo="até" id="h-alm-fim">
              <Entrada id="h-alm-fim" type="time" step="900" value={c.almocoFim} onChange={(e) => set('almocoFim')(e.target.value)} />
            </Campo>
            <Campo rotulo="Intervalo" id="h-int">
              <Selecao id="h-int" value={c.intervalo} onChange={(e) => set('intervalo')(Number(e.target.value))}>
                {[0, 15, 30, 45, 60].map((m) => (
                  <option key={m} value={m}>
                    {m ? `${m} min` : 'Nenhum'}
                  </option>
                ))}
              </Selecao>
            </Campo>
            <Campo rotulo="Limite" id="h-max">
              <Selecao id="h-max" value={c.maxPorDia} onChange={(e) => set('maxPorDia')(Number(e.target.value))}>
                {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} por dia
                  </option>
                ))}
              </Selecao>
            </Campo>
          </div>
        </section>

        <section className="p-cartao px-5 py-6 sm:px-6">
          <h2 className="m-0 text-[1.05rem] font-semibold">Dias de atendimento</h2>
          <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-7">
            {ORDEM_DIAS.map((d) => {
              const aberto = !c.diasFechados.includes(d)
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={aberto}
                  onClick={() => set('diasFechados')(aberto ? [...c.diasFechados, d] : c.diasFechados.filter((x) => x !== d))}
                  className={`flex min-h-[56px] flex-col items-center justify-center rounded-xl border text-[0.9rem] font-semibold capitalize transition-colors ${
                    aberto ? 'border-gold-light bg-gold-light/[0.12] text-cream' : 'border-hair text-mute'
                  }`}
                >
                  {DIAS_SEMANA[d].slice(0, 3)}
                  <span className="text-[0.72rem] font-normal">{aberto ? 'aberto' : 'fechado'}</span>
                </button>
              )
            })}
          </div>

          <h2 className="m-0 mt-8 text-[1.05rem] font-semibold">Mensagens automáticas</h2>
          <div className="mt-2 divide-y divide-hair">
            <Interruptor
              id="h-conf"
              ligado={c.confirmacaoAutomatica}
              onChange={set('confirmacaoAutomatica')}
              rotulo="Confirmação ao agendar"
              descricao="A cliente recebe no WhatsApp o resumo do horário."
            />
            <Interruptor
              id="h-lemb"
              ligado={c.lembreteDiaAnterior}
              onChange={set('lembreteDiaAnterior')}
              rotulo="Lembrete 1 dia antes"
              descricao="Com endereço, como chegar e a pergunta sobre a decoração."
            />
          </div>
        </section>
      </div>

      {erro ? (
        <p role="alert" className="m-0 mt-5 font-semibold text-[#f0a8a8]">
          {erro}
        </p>
      ) : null}

      {mudou ? <div className="animate-deslizar fixed inset-x-4 bottom-20 z-50 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-light/30 bg-ink-3/95 px-5 py-4 shadow-2xl backdrop-blur md:bottom-6 md:left-[272px] md:right-10">
        <span className="text-[0.95rem] text-cream">Você tem alterações não salvas.</span>
        <div className="flex gap-3">
          <button type="button" className={BTN.secundario} onClick={() => setC(p.config)}>
            Desfazer
          </button>
          <button type="button" className={BTN.primario} onClick={salvar}>
            Salvar
          </button>
        </div>
      </div> : null}

      <section className="p-cartao mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hair px-5 py-4 sm:px-6">
          <h2 className="m-0 text-[1.05rem] font-semibold">Bloqueios e folgas</h2>
          <button type="button" className="btn-secundario min-h-[44px] px-5" onClick={() => setBloquear(true)}>
            <LockSimple size={18} aria-hidden="true" /> Bloquear
          </button>
        </div>
        {futuros.length === 0 ? (
          <p className="m-0 px-6 py-6 text-mute">Nenhum bloqueio marcado.</p>
        ) : (
          <ul className="m-0 list-none divide-y divide-hair p-0">
            {futuros.map((b) => (
              <li key={b.id} className="flex items-center gap-4 px-5 py-4 sm:px-6">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-cream">{inicial(dataLonga(deChave(b.data)))}</span>
                  <span className="block text-[0.9rem] text-mute">
                    {b.diaInteiro ? 'Dia inteiro' : `${b.inicio} às ${b.fim}`}
                    {b.motivo ? ` · ${b.motivo}` : ''}
                  </span>
                </span>
                <button
                  type="button"
                  className="btn-circulo"
                  aria-label={`Remover bloqueio de ${inicial(dataLonga(deChave(b.data)))}`}
                  onClick={() => {
                    p.despachar({ tipo: 'removerBloqueio', id: b.id })
                    toast('Bloqueio removido')
                  }}
                >
                  <Trash size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <FormBloqueio aberto={bloquear} aoFechar={() => setBloquear(false)} />
    </>
  )
}

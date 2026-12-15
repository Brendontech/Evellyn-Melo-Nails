import { useState } from 'react'
import { useToast } from '../../components/ui/Toast'
import { usePainel } from '../store'
import { BTN } from '../ui/campos'

const DURACOES = [30, 45, 60, 75, 90, 105, 120, 150, 180]

export default function PrecosView() {
  const p = usePainel()
  const toast = useToast()
  const [procs, setProcs] = useState(p.procedimentos)
  const [adic, setAdic] = useState(p.adicionais)
  const mudou = JSON.stringify(procs) !== JSON.stringify(p.procedimentos) || JSON.stringify(adic) !== JSON.stringify(p.adicionais)

  const numero = (v) => Math.max(0, Number(String(v).replace(',', '.')) || 0)

  const salvar = () => {
    p.despachar({ tipo: 'salvarPrecos', procedimentos: procs, adicionais: adic })
    toast('Preços atualizados no site')
  }

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="m-0 text-[0.92rem] text-mute">Valores e tempo de cada procedimento</p>
          <h1 className="p-titulo mt-1">Preços</h1>
          <p className="m-0 mt-3 max-w-[56ch] text-[0.92rem] text-mute">O que você mudar aqui aparece no site e vale para os próximos agendamentos. Horários já marcados mantêm o valor combinado.</p>
        </div>
      </div>

      <section className="p-cartao mt-6 overflow-hidden">
        <h2 className="m-0 border-b border-hair px-5 py-4 text-[1.05rem] font-semibold sm:px-6">Procedimentos</h2>
        <ul className="m-0 list-none divide-y divide-hair p-0">
          {procs.map((x, i) => (
            <li key={x.id} className="grid grid-cols-2 gap-x-3 gap-y-3 px-5 py-4 sm:grid-cols-[1fr_150px_150px] sm:items-center sm:px-6">
              <span className="col-span-2 font-semibold text-cream sm:col-span-1">{x.nome}</span>
              <label className="flex flex-col gap-1.5">
                <span className="text-[0.82rem] text-mute">Tempo</span>
                <select
                  className="p-input"
                  value={x.duracao}
                  onChange={(e) => setProcs((l) => l.map((y, j) => (j === i ? { ...y, duracao: Number(e.target.value) } : y)))}
                >
                  {DURACOES.map((d) => (
                    <option key={d} value={d}>
                      {d >= 60 ? `${Math.floor(d / 60)}h${d % 60 ? String(d % 60).padStart(2, '0') : ''}` : `${d}min`}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[0.82rem] text-mute">Valor (R$)</span>
                <input
                  className="p-input tabular-nums"
                  inputMode="decimal"
                  value={x.preco}
                  onChange={(e) => setProcs((l) => l.map((y, j) => (j === i ? { ...y, preco: numero(e.target.value) } : y)))}
                />
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-cartao mt-6 overflow-hidden">
        <h2 className="m-0 border-b border-hair px-5 py-4 text-[1.05rem] font-semibold sm:px-6">Adicionais</h2>
        <ul className="m-0 list-none divide-y divide-hair p-0">
          {adic.map((x, i) => (
            <li key={x.id} className="grid grid-cols-[1fr_130px] items-center gap-4 px-5 py-4 sm:grid-cols-[1fr_150px] sm:px-6">
              <span className="text-cream">{x.nome}</span>
              <label>
                <span className="sr-only">Valor de {x.nome}</span>
                <input
                  className="p-input tabular-nums"
                  inputMode="decimal"
                  value={x.preco}
                  onChange={(e) => setAdic((l) => l.map((y, j) => (j === i ? { ...y, preco: numero(e.target.value) } : y)))}
                />
              </label>
            </li>
          ))}
        </ul>
      </section>

      {/* barra de salvar fica presa embaixo quando há mudança */}
      {mudou ? <div className="animate-deslizar fixed inset-x-4 bottom-[92px] z-50 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_16px_40px_-12px_rgba(33,25,35,0.35)] lg:bottom-6 lg:left-[304px] lg:right-10">
        <span className="text-[0.95rem] text-cream">Você tem alterações não salvas.</span>
        <div className="flex gap-3">
          <button type="button" className={BTN.secundario} onClick={() => { setProcs(p.procedimentos); setAdic(p.adicionais) }}>
            Desfazer
          </button>
          <button type="button" className={BTN.primario} onClick={salvar}>
            Salvar
          </button>
        </div>
      </div> : null}
    </>
  )
}

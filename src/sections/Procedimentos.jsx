import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { ADICIONAIS, AVISOS, PROCEDIMENTOS } from '../data/procedimentos'
import { brl, duracaoTexto } from '../lib/format'

/** Abre a agenda já com o procedimento escolhido (o componente Agenda escuta este evento). */
const agendar = (id) => window.dispatchEvent(new CustomEvent('agendar-procedimento', { detail: id }))

export default function Procedimentos() {
  return (
    <section id="procedimentos" className="relative z-[2] py-20 lg:py-32">
      <div className="container-site">
        <SectionHeading rotulo="Procedimentos e valores" titulo="Escolha o seu" destaque="procedimento" texto="Do maior para o menor valor, com o tempo médio de cada atendimento. Toque em agendar para ir direto ao calendário." />

        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {PROCEDIMENTOS.map((p, i) => (
            <article key={p.id} className={`revelar flex flex-col rounded-[18px] border border-hair bg-ink-2 p-5 sm:p-6 ${i === 0 ? 'md:col-span-2 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-x-8' : ''}`}>
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="m-0 font-serif text-[1.3rem] font-medium leading-snug sm:text-[1.45rem]">{p.nome}</h3>
                  <span className="foil shrink-0 whitespace-nowrap font-sans text-[1.5rem] font-semibold tabular-nums leading-none sm:text-[1.7rem]">{brl(p.preco)}</span>
                </div>
                <p className="m-0 mt-2 text-[1rem] text-mute">{p.descricao}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.95rem]">
                  <span className="inline-flex items-center gap-2 rounded-full bg-lavanda/15 px-3 py-1 font-semibold text-nude">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>
                    {duracaoTexto(p.duracao)}
                  </span>
                  {p.inclui.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 text-mute">
                      <span className="text-gold-light" aria-hidden="true">✓</span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <Button className="mt-5 w-full md:mt-5 md:w-auto md:min-w-[240px]" onClick={() => agendar(p.id)} aria-label={`Agendar ${p.nome}`}>
                Agendar
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="revelar rounded-[18px] border border-hair p-5 sm:p-6">
            <h3 className="m-0 font-serif text-[1.25rem] font-medium">Adicionais</h3>
            <ul className="m-0 mt-3 list-none p-0">
              {ADICIONAIS.map((a) => (
                <li key={a.nome} className="flex items-baseline gap-3 border-b border-hair py-3 last:border-0">
                  <span className="min-w-0 flex-1">{a.nome}</span>
                  <span className="whitespace-nowrap font-semibold tabular-nums text-gold-light">+ {brl(a.preco)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="revelar rounded-[18px] border border-gold/30 bg-ink-2 p-5 sm:p-6">
            <h3 className="m-0 font-serif text-[1.25rem] font-medium">Bom saber</h3>
            <ul className="m-0 mt-3 flex list-none flex-col gap-3 p-0 text-mute">
              {AVISOS.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-light" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

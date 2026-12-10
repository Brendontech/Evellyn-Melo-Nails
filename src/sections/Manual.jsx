import SectionHeading from '../components/ui/SectionHeading'
import { MANUAL } from '../data/manual'

/** Manual de atendimento em lista que abre e fecha (funciona sem JavaScript, com <details>). */
export default function Manual() {
  const temProvisorio = MANUAL.some((m) => m.provisorio)
  return (
    <section id="manual" className="relative z-[2] pb-20 lg:pb-32">
      <div className="container-site">
        <SectionHeading rotulo="Antes do atendimento" titulo="Manual de" destaque="atendimento" texto="Tudo o que você precisa saber para chegar tranquila: local, horários, cancelamentos e garantia." />
        <div className="grid gap-3 lg:grid-cols-2 lg:gap-4">
          {MANUAL.map((m) => (
            <details key={m.titulo} className="revelar group rounded-2xl border border-hair bg-ink-2 open:border-gold/40">
              <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                {m.titulo}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-hair text-gold-light transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="m-0 px-5 pb-5 text-mute">{m.texto}</p>
            </details>
          ))}
        </div>
        {temProvisorio && <p className="mt-5 text-[0.9rem] italic text-mute/80">Alguns textos são provisórios e serão trocados pelo manual oficial do estúdio.</p>}
      </div>
    </section>
  )
}

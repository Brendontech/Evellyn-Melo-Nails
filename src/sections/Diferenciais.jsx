import { CalendarCheck, Crown, Diamond, HandHeart, ShieldCheck } from '@phosphor-icons/react'
import Reveal from '../components/ui/Reveal'
import { DIFERENCIAIS } from '../data/procedimentos'

const ICONES = { diamante: Diamond, flor: ShieldCheck, coracao: HandHeart, agenda: CalendarCheck, coroa: Crown }

export default function Diferenciais() {
  return (
    <div className="border-y border-hair bg-ink-2">
      <div className="container-site">
        <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-8 py-10 sm:grid-cols-3 lg:grid-cols-5">
          {DIFERENCIAIS.map((d, i) => {
            const Icone = ICONES[d.icone]
            return (
              <Reveal as="li" key={d.titulo} delay={i * 0.05} className={`flex flex-col items-center gap-3 text-center ${i === DIFERENCIAIS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                <Icone size={30} weight="thin" className="text-gold-light" aria-hidden="true" />
                <span className="text-[0.95rem] font-medium leading-snug text-cream">{d.titulo}</span>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

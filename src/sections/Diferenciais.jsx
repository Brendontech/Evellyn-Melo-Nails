import {
  CalendarCheck,
  CalendarHeart,
  Crown,
  CrownSimple,
  Diamond,
  FlowerLotus,
  HandHeart,
  Heart,
  HeartStraight,
  ShieldCheck,
  Sparkle,
} from '@phosphor-icons/react'
import Reveal from '../components/ui/Reveal'
import { DIFERENCIAIS } from '../data/procedimentos'
import { useVariacao } from '../lib/variacao'

// Cada estilo de ícone usa um conjunto de desenhos (o peso do traço vem do IconContext)
const CONJUNTOS = {
  fino: { diamante: Diamond, flor: ShieldCheck, coracao: HandHeart, agenda: CalendarCheck, coroa: Crown },
  leve: { diamante: Sparkle, flor: FlowerLotus, coracao: HeartStraight, agenda: CalendarHeart, coroa: CrownSimple },
  duotone: { diamante: Diamond, flor: FlowerLotus, coracao: Heart, agenda: CalendarCheck, coroa: Crown },
  anel: { diamante: Sparkle, flor: FlowerLotus, coracao: HeartStraight, agenda: CalendarHeart, coroa: CrownSimple },
}

export default function Diferenciais() {
  const { icones } = useVariacao()
  const set = CONJUNTOS[icones]
  return (
    <div className="border-y border-hair bg-ink-2">
      <div className="container-site">
        <ul className="grid list-none grid-cols-2 gap-x-6 gap-y-9 py-11 sm:grid-cols-3 lg:grid-cols-5">
          {DIFERENCIAIS.map((d, i) => {
            const Icone = set[d.icone]
            return (
              <Reveal as="li" key={d.titulo} delay={i * 0.06} className={`group flex flex-col items-center gap-3.5 text-center ${i === DIFERENCIAIS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                {icones === 'anel' ? (
                  <span className="grid h-14 w-14 place-items-center rounded-full border border-gold-light/35 text-gold-light transition-colors duration-500 group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-ink">
                    <Icone size={22} aria-hidden="true" />
                  </span>
                ) : (
                  <Icone size={32} className="text-gold-light transition-transform duration-500 group-hover:-translate-y-1" aria-hidden="true" />
                )}
                <span className="text-[0.95rem] font-medium leading-snug text-cream">{d.titulo}</span>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

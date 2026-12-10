import { InstagramLogo, MapPin, WhatsappLogo, Clock } from '@phosphor-icons/react'
import { SITE } from '../../data/site'
import { Marca } from '../ui/Logo'
import { LINKS } from './Header'

export default function Footer() {
  const info = [
    { icone: MapPin, rotulo: 'Onde', texto: SITE.cidade },
    { icone: WhatsappLogo, rotulo: 'WhatsApp', texto: SITE.whatsapp },
    { icone: Clock, rotulo: 'Atendimento', texto: SITE.atendimento },
  ]
  return (
    <footer id="rodape" className="border-t border-hair bg-ink-2">
      <div className="container-site grid gap-respiro py-respiro lg:grid-cols-12 lg:gap-8 lg:py-respiro-lg">
        <div className="flex justify-center lg:col-span-4 lg:justify-start">
          <Marca />
        </div>
        <ul className="m-0 grid list-none gap-respiro-sm p-0 sm:grid-cols-3 lg:col-span-8">
          {info.map(({ icone: Icone, rotulo, texto }) => (
            <li key={rotulo} className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
              <Icone size={22} weight="light" className="text-gold-light" aria-hidden="true" />
              <span className="text-[0.85rem] font-semibold text-mute">{rotulo}</span>
              <span className="select-all text-cream">{texto}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="container-site">
        <div className="flex flex-col items-center justify-between gap-4 border-t border-hair py-6 text-[0.9rem] text-mute sm:flex-row">
          <nav aria-label="Rodapé" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-cream">{l.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            {SITE.instagram && (
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-cream"><InstagramLogo size={20} /></a>
            )}
            <span>© {new Date().getFullYear()} {SITE.marca}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

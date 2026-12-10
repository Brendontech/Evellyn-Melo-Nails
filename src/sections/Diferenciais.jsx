import { DIFERENCIAIS } from '../data/procedimentos'

/** Ícones de traço fino, na cor dourada. */
const ICONES = {
  diamante: <path d="M6 9l3-4h6l3 4-6 10L6 9zm0 0h12M9 5l3 4 3-4" />,
  flor: <path d="M12 20c-4-2-6-5-6-9 3 0 5 2 6 4 1-2 3-4 6-4 0 4-2 7-6 9zm0-5c-1-3-1-6 0-9 1 3 1 6 0 9z" />,
  coracao: <path d="M12 19s-7-4.4-7-9.2A3.8 3.8 0 0112 8a3.8 3.8 0 017 1.8C19 14.6 12 19 12 19z" />,
  agenda: <path d="M5 7h14v12H5zM5 10h14M9 4v4M15 4v4M9 14l2 2 4-4" />,
  coroa: <path d="M5 17h14M6 17l-1-9 4 3 3-5 3 5 4-3-1 9" />,
}

export default function Diferenciais() {
  return (
    <div className="relative z-[2] border-y border-hair bg-ink-2">
      <ul className="container-site m-0 grid list-none grid-cols-2 gap-x-4 gap-y-6 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:py-8">
        {DIFERENCIAIS.map((d, i) => (
          <li key={d.titulo} className={`flex flex-col items-center gap-2.5 text-center ${i === DIFERENCIAIS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
            <svg viewBox="0 0 24 24" className="h-8 w-8 text-gold-light" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
              {ICONES[d.icone]}
            </svg>
            <span className="max-w-[16ch] text-[0.95rem] font-medium leading-snug text-cream">{d.titulo}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

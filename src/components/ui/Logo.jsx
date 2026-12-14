import { useId } from 'react'
import monograma from '../../assets/brand/monograma.png'
import { useVariacao } from '../../lib/variacao'

/*
 * Quatro opções de símbolo. O "atual" é o arquivo original da cliente;
 * os outros três são propostas em SVG (nítidas em qualquer tamanho e com a cor do tema).
 */

// Degradê metálico com as cores do tema ativo
function Metal({ id }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--color-gold-deep)' }} />
        <stop offset="0.35" style={{ stopColor: 'var(--color-gold-light)' }} />
        <stop offset="0.5" style={{ stopColor: 'var(--color-gold-pale)' }} />
        <stop offset="0.7" style={{ stopColor: 'var(--color-gold)' }} />
        <stop offset="1" style={{ stopColor: 'var(--color-gold-light)' }} />
      </linearGradient>
    </defs>
  )
}

const ESTRELA = (cx, cy, r) =>
  `M${cx} ${cy - r} C${cx + r * 0.12} ${cy - r * 0.12} ${cx + r * 0.12} ${cy - r * 0.12} ${cx + r} ${cy} C${cx + r * 0.12} ${cy + r * 0.12} ${cx + r * 0.12} ${cy + r * 0.12} ${cx} ${cy + r} C${cx - r * 0.12} ${cy + r * 0.12} ${cx - r * 0.12} ${cy + r * 0.12} ${cx - r} ${cy} C${cx - r * 0.12} ${cy - r * 0.12} ${cx - r * 0.12} ${cy - r * 0.12} ${cx} ${cy - r}Z`

/** U e N sobrepostos; o N tem um contorno da cor do fundo, o que cria o efeito de entrelaçado. */
function SimboloLaco({ id }) {
  const g = `url(#${id})`
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <Metal id={id} />
      <g fontFamily="Cinzel, 'Trajan Pro', Georgia, serif" fontWeight="500" fontSize="66" textAnchor="middle">
        <text x="37" y="66" fill={g}>U</text>
        <text x="62" y="80" fill={g} stroke="var(--color-ink)" strokeWidth="3.2" paintOrder="stroke">N</text>
      </g>
      <path d="M10 88 C 34 96, 60 88, 90 62" fill="none" stroke={g} strokeWidth="1.3" strokeLinecap="round" />
      <path d={ESTRELA(90, 58, 5)} fill={g} />
    </svg>
  )
}

/** Monograma dentro de dois anéis finos, com uma estrela no topo. */
function SimboloSelo({ id }) {
  const g = `url(#${id})`
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <Metal id={id} />
      <circle cx="50" cy="50" r="47" fill="none" stroke={g} strokeWidth="1.2" />
      <circle cx="50" cy="50" r="42" fill="none" stroke={g} strokeWidth="0.5" opacity="0.7" />
      <circle cx="50" cy="3" r="5.5" fill="var(--color-ink)" />
      <path d={ESTRELA(50, 3, 4.5)} fill={g} />
      <text x="50.5" y="61" fill={g} fontFamily="Cinzel, 'Trajan Pro', Georgia, serif" fontWeight="500" fontSize="31" letterSpacing="1" textAnchor="middle">
        UN
      </text>
    </svg>
  )
}

/** Estrela de quatro pontas dentro de uma órbita inclinada. */
function SimboloOrbita({ id }) {
  const g = `url(#${id})`
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <Metal id={id} />
      <ellipse cx="50" cy="52" rx="46" ry="15" transform="rotate(-22 50 52)" fill="none" stroke={g} strokeWidth="1.1" />
      <circle cx="50" cy="52" r="15" fill="var(--color-ink)" />
      <path d={ESTRELA(50, 52, 24)} fill={g} />
      <circle cx="87.5" cy="35" r="2.6" fill={g} />
    </svg>
  )
}

export function Simbolo({ variante, className = '' }) {
  const id = `metal-${useId().replace(/:/g, '')}`
  if (variante === 'atual') return <img src={monograma} alt="" className={`block h-auto ${className}`} draggable="false" />
  const Svg = { laco: SimboloLaco, selo: SimboloSelo, orbita: SimboloOrbita }[variante]
  return (
    <span className={`block aspect-square ${className}`}>
      <Svg id={id} />
    </span>
  )
}

/** Símbolo da variação escolhida (cabeçalho, menu, primeira dobra). */
export default function Logo({ className = 'w-full', alt = 'Universe Nails' }) {
  const { logo } = useVariacao()
  return (
    <span role="img" aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className="block">
      <Simbolo variante={logo} className={className} />
    </span>
  )
}

/** Assinatura completa: símbolo + nome + "profissional de unhas em gel". */
export function Marca({ className = '', variante }) {
  const { logo } = useVariacao()
  const v = variante ?? logo
  return (
    <span className={`inline-flex flex-col items-center text-center ${className}`} role="img" aria-label="Universe Nails, profissional de unhas em gel">
      <Simbolo variante={v} className="w-12" />
      {v === 'orbita' ? (
        <>
          <span className="mt-3 whitespace-nowrap font-accent text-[1.9rem] italic leading-none text-gold-light">Universe</span>
          <span className="mt-2 whitespace-nowrap text-[0.7rem] font-semibold leading-none tracking-[0.42em] text-mute">NAILS · UNHAS EM GEL</span>
        </>
      ) : (
        <>
          <span className="titulo-marca mt-4 whitespace-nowrap text-[1.3rem] leading-none text-gold-light">Universe Nails</span>
          <span className="mt-2.5 whitespace-nowrap text-[0.64rem] font-semibold leading-none tracking-[0.24em] text-mute">PROFISSIONAL DE UNHAS EM GEL</span>
        </>
      )}
    </span>
  )
}

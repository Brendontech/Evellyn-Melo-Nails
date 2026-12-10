import monograma from '../../assets/brand/monograma.png'

/** Monograma UN (arquivo original da marca). */
export default function Logo({ className = '', alt = 'Universe Nails' }) {
  return <img src={monograma} alt={alt} className={`block h-auto ${className || 'w-full'}`} draggable="false" />
}

/**
 * Assinatura da marca: monograma + UNIVERSE NAILS + PROFISSIONAL DE UNHAS EM GEL.
 * Montada em texto até chegar o arquivo final do logo; aí basta trocar por <img src={logoFinal} />.
 */
export function Marca({ className = '' }) {
  return (
    <span className={`inline-flex flex-col items-center text-center ${className}`} role="img" aria-label="Universe Nails, profissional de unhas em gel">
      <Logo className="w-11" alt="" />
      <span className="mt-4 whitespace-nowrap font-serif text-[1.35rem] font-medium leading-none tracking-[0.16em] text-gold-light">UNIVERSE NAILS</span>
      <span className="mt-2.5 whitespace-nowrap text-[0.66rem] font-semibold leading-none tracking-[0.22em] text-mute">PROFISSIONAL DE UNHAS EM GEL</span>
    </span>
  )
}

import monograma from '../../assets/brand/monograma.png'

/**
 * Monograma UN (arquivo original da marca, sem alterações de desenho).
 * Usado no cabeçalho, no selo do início e como ícone.
 */
export default function Logo({ className = '', alt = 'Universe Nails' }) {
  return <img src={monograma} alt={alt} className={`block h-auto ${className || 'w-full'}`} draggable="false" />
}

/**
 * Assinatura da marca: monograma + UNIVERSE NAILS + filete + PROFISSIONAL DE UNHAS EM GEL.
 * Montada em texto (Cinzel/Montserrat) até chegar o arquivo final do logo; quando chegar,
 * basta trocar o conteúdo deste componente por <img src={logoFinal} />.
 *
 * variante: 'empilhada' (abertura e rodapé) | 'horizontal' (cabeçalho)
 * tamanho: 'sm' | 'md' | 'lg'
 */
const TAMANHOS = {
  sm: { mono: 'w-10', nome: 'text-[1.15rem]', sub: 'text-[0.6rem]', filete: 'w-20' },
  md: { mono: 'w-14', nome: 'text-[1.5rem] sm:text-[1.7rem]', sub: 'text-[0.66rem] sm:text-[0.72rem]', filete: 'w-28' },
  lg: { mono: 'w-20', nome: 'text-[2rem] sm:text-[2.6rem]', sub: 'text-[0.74rem] sm:text-[0.9rem]', filete: 'w-36' },
}

export function Marca({ variante = 'empilhada', tamanho = 'md', brilho = false, className = '' }) {
  const t = TAMANHOS[tamanho]
  if (variante === 'horizontal') {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <Logo className="w-9" alt="" />
        <span className="flex flex-col leading-none">
          <span className={`font-caps tracking-[0.16em] text-[0.95rem] ${brilho ? 'foil' : 'text-gold-light'}`}>UNIVERSE NAILS</span>
          <span className="mt-1.5 font-sans text-[0.55rem] font-semibold tracking-[0.2em] text-mute">PROFISSIONAL DE UNHAS EM GEL</span>
        </span>
      </span>
    )
  }
  return (
    <span className={`inline-flex flex-col items-center text-center ${className}`} role="img" aria-label="Universe Nails, profissional de unhas em gel">
      <Logo className={t.mono} alt="" />
      <span className={`mt-3 whitespace-nowrap font-caps font-medium leading-none tracking-[0.16em] ${t.nome} ${brilho ? 'foil' : 'text-gold-light'}`}>
        UNIVERSE NAILS
      </span>
      <span className={`my-3 h-px ${t.filete}`} style={{ background: 'linear-gradient(90deg, transparent, #c9a063, transparent)' }} />
      <span className={`whitespace-nowrap font-sans font-semibold leading-none tracking-[0.22em] text-nude-frio ${t.sub}`}>
        PROFISSIONAL DE UNHAS EM GEL
      </span>
    </span>
  )
}

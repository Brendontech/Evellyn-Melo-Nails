import Reveal from './Reveal'

/**
 * Cabeçalho padrão das seções: rótulo, título e texto de apoio, um embaixo do outro.
 * alinhamento: 'esquerda' | 'centro'
 */
export default function SectionHeading({ rotulo, titulo, destaque, texto, alinhamento = 'esquerda' }) {
  const centro = alinhamento === 'centro'
  return (
    <Reveal className={`mb-respiro flex max-w-2xl flex-col gap-4 ${centro ? 'mx-auto items-center text-center' : ''}`}>
      {rotulo && <span className="rotulo">{rotulo}</span>}
      <h2 className="m-0 font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.12] tracking-[0.02em] text-balance">
        {titulo} {destaque && <span className="text-gold-light">{destaque}</span>}
      </h2>
      {texto && <p className="m-0 max-w-[52ch] text-[1.05rem] text-mute">{texto}</p>}
    </Reveal>
  )
}

import { ArrowRight } from '@phosphor-icons/react'

/**
 * Botão do site. Vira <a> quando recebe `href`.
 * variante: 'primario' (dourado) | 'secundario' (contorno). seta: mostra a seta à direita.
 */
const VARIANTES = { primario: 'btn-primario', secundario: 'btn-secundario' }

export default function Button({ variante = 'primario', href, children, seta = variante === 'primario', className = '', ...props }) {
  const Tag = href ? 'a' : 'button'
  const extra = href ? { href } : { type: props.type ?? 'button' }
  return (
    <Tag className={`${VARIANTES[variante]} ${className}`} {...extra} {...props}>
      <span className="btn-texto">{children}</span>
      {seta && <ArrowRight className="btn-icone" size={18} weight="bold" aria-hidden="true" />}
    </Tag>
  )
}

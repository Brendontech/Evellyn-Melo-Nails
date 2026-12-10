import { motion, useReducedMotion } from 'motion/react'

/**
 * Entrada suave ao rolar: sobe 16px e aparece, uma vez só.
 * O conteúdo já existe na página antes da animação (não some se o JS demorar).
 */
export default function Reveal({ as = 'div', delay = 0, className = '', children, ...props }) {
  const reduz = useReducedMotion()
  const Tag = motion[as]
  if (reduz) return <Tag className={className} {...props}>{children}</Tag>
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...props}
    >
      {children}
    </Tag>
  )
}

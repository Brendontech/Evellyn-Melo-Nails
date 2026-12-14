import { useEffect, useState } from 'react'
import Button from '../ui/Button'

/** Botão fixo "Agendar" no celular. Some quando a pessoa já está na agenda. */
export default function MobileDock() {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    // some na agenda e no rodapé (que já tem o próprio botão), para não cobrir nada
    const agenda = document.getElementById('agenda')
    const rodape = document.getElementById('rodape')
    const fn = () => {
      const a = agenda?.getBoundingClientRect()
      const r = rodape?.getBoundingClientRect()
      const naAgenda = a && a.top < window.innerHeight * 0.85 && a.bottom > 0
      const noRodape = r && r.top < window.innerHeight
      setVisivel(window.scrollY > window.innerHeight * 0.6 && !naAgenda && !noRodape)
    }
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    window.addEventListener('resize', fn)
    return () => {
      window.removeEventListener('scroll', fn)
      window.removeEventListener('resize', fn)
    }
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[60] px-4 pb-[calc(12px+env(safe-area-inset-bottom,0px))] pt-6 transition-transform duration-500 lg:hidden ${
        visivel ? 'translate-y-0' : 'translate-y-[120%]'
      }`}
      style={{ background: 'linear-gradient(transparent, color-mix(in srgb, var(--color-ink) 96%, transparent) 40%)' }}
    >
      <Button href="#agenda" className="w-full" tabIndex={visivel ? 0 : -1}>
        Agendar meu horário
      </Button>
    </div>
  )
}

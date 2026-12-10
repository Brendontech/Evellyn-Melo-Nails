import { List, X } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import Logo from '../ui/Logo'
import MobileMenu from './MobileMenu'

export const LINKS = [
  { href: '#procedimentos', label: 'Procedimentos' },
  { href: '#agenda', label: 'Agenda' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#manual', label: 'Manual' },
]

export default function Header() {
  const [solido, setSolido] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const fn = () => setSolido(window.scrollY > 24)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    if (!menu) return
    document.body.classList.add('travado')
    const esc = (e) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('keydown', esc)
      document.body.classList.remove('travado')
    }
  }, [menu])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[75] pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color] duration-300 ${
          solido || menu ? 'border-b border-hair bg-ink/90 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        {/* 3 colunas iguais: logo | menu centralizado | botão */}
        <div className="container-site grid h-[72px] grid-cols-[1fr_auto_1fr] items-center">
          <a href="#inicio" className="justify-self-start" aria-label="Universe Nails, início">
            <Logo className="w-9" alt="" />
          </a>

          <nav aria-label="Seções" className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="text-[0.92rem] font-medium text-mute transition-colors hover:text-cream">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="col-start-3 justify-self-end">
            <a href="#agenda" className="btn-primario hidden min-h-[44px] px-5 text-[0.88rem] lg:inline-flex">
              Agendar
            </a>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menu}
              aria-controls="menu-mobile"
              className="btn-circulo lg:hidden"
            >
              {menu ? <X size={22} weight="light" /> : <List size={22} weight="light" />}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu aberto={menu} fechar={() => setMenu(false)} />
    </>
  )
}

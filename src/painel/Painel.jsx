import { useEffect, useState } from 'react'
import { ArrowSquareOut, ArrowCounterClockwise, CalendarDots, Clock, Tag, UsersThree } from '@phosphor-icons/react'
import { ToastProvider, useToast } from '../components/ui/Toast'
import Logo from '../components/ui/Logo'
import { PainelProvider, usePainel } from './store'
import AgendaView from './views/AgendaView'
import ClientesView from './views/ClientesView'
import PrecosView from './views/PrecosView'
import HorariosView from './views/HorariosView'

const SECOES = [
  { id: 'agenda', nome: 'Agenda', Icone: CalendarDots, View: AgendaView },
  { id: 'clientes', nome: 'Clientes', Icone: UsersThree, View: ClientesView },
  { id: 'precos', nome: 'Preços', Icone: Tag, View: PrecosView },
  { id: 'horarios', nome: 'Horários', Icone: Clock, View: HorariosView },
]

const secaoDaUrl = () => {
  const h = window.location.hash.replace('#', '')
  return SECOES.some((s) => s.id === h) ? h : 'agenda'
}

function Conteudo() {
  const [secao, setSecao] = useState(secaoDaUrl)
  const { despachar } = usePainel()
  const toast = useToast()

  useEffect(() => {
    const ouvir = () => setSecao(secaoDaUrl())
    window.addEventListener('hashchange', ouvir)
    return () => window.removeEventListener('hashchange', ouvir)
  }, [])

  const ir = (id) => {
    window.location.hash = id
    setSecao(id)
    window.scrollTo({ top: 0 })
  }

  const { View } = SECOES.find((s) => s.id === secao)

  return (
    <div className="min-h-svh md:grid md:grid-cols-[248px_1fr] md:bg-[linear-gradient(to_right,#281e2b_248px,transparent_248px)]">
      {/* barra lateral (computador) */}
      <aside className="sticky top-0 hidden h-svh flex-col border-r border-hair bg-ink-2 px-4 py-6 md:flex">
        <div className="flex items-center gap-3 px-2">
          <Logo className="w-9" />
          <div className="leading-tight">
            <p className="m-0 font-serif text-[1.05rem] tracking-[0.12em] text-gold-light">UNIVERSE</p>
            <p className="m-0 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-mute">Painel</p>
          </div>
        </div>
        <nav className="mt-10 flex flex-col gap-1" aria-label="Seções do painel">
          {SECOES.map(({ id, nome, Icone }) => (
            <button
              key={id}
              type="button"
              onClick={() => ir(id)}
              aria-current={secao === id ? 'page' : undefined}
              className={`flex min-h-[48px] items-center gap-3 rounded-xl px-3 text-left text-[1rem] font-semibold transition-colors ${
                secao === id ? 'bg-cream/[0.08] text-cream' : 'text-mute hover:bg-cream/[0.04] hover:text-cream'
              }`}
            >
              <Icone size={22} weight={secao === id ? 'fill' : 'regular'} className={secao === id ? 'text-gold-light' : ''} aria-hidden="true" />
              {nome}
            </button>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t border-hair pt-4">
          <a href="../" className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[0.92rem] text-mute no-underline hover:text-cream">
            <ArrowSquareOut size={18} aria-hidden="true" /> Ver o site
          </a>
          <button
            type="button"
            onClick={() => {
              despachar({ tipo: 'restaurar' })
              toast('Dados de exemplo restaurados')
            }}
            className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-left text-[0.92rem] text-mute hover:text-cream"
          >
            <ArrowCounterClockwise size={18} aria-hidden="true" /> Restaurar exemplo
          </button>
        </div>
      </aside>

      <div className="min-w-0 pb-28 md:pb-12">
        {/* topo (celular) */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-hair bg-ink/95 px-5 backdrop-blur md:hidden">
          <Logo className="w-8" />
          <p className="m-0 font-serif text-[1.05rem] tracking-[0.12em] text-gold-light">PAINEL</p>
          <a href="../" className="ml-auto inline-flex min-h-[44px] items-center gap-2 text-[0.9rem] text-mute no-underline">
            Ver o site <ArrowSquareOut size={16} aria-hidden="true" />
          </a>
        </header>

        <p className="m-0 border-b border-hair bg-lavanda/10 px-5 py-2.5 text-center text-[0.85rem] text-nude md:px-10">
          Modelo para aprovação: os dados são de exemplo e as mudanças ficam só neste navegador.
        </p>

        <main className="mx-auto w-full max-w-[1240px] px-5 pt-7 md:px-10 md:pt-10">
          <View />
        </main>
      </div>

      {/* abas de baixo (celular) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-hair bg-ink-2/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden" aria-label="Seções do painel">
        {SECOES.map(({ id, nome, Icone }) => (
          <button
            key={id}
            type="button"
            onClick={() => ir(id)}
            aria-current={secao === id ? 'page' : undefined}
            className={`flex min-h-[64px] flex-col items-center justify-center gap-1 text-[0.78rem] font-semibold ${secao === id ? 'text-gold-light' : 'text-mute'}`}
          >
            <Icone size={24} weight={secao === id ? 'fill' : 'regular'} aria-hidden="true" />
            {nome}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default function Painel() {
  return (
    <PainelProvider>
      <ToastProvider>
        <Conteudo />
      </ToastProvider>
    </PainelProvider>
  )
}

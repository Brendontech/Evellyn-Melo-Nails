import { useEffect, useState } from 'react'
import { ArrowCounterClockwise, ArrowSquareOut, CalendarDots, Clock, Tag, UsersThree } from '@phosphor-icons/react'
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
    <div className="min-h-svh lg:grid lg:grid-cols-[264px_1fr]">
      {/* barra lateral (computador) */}
      <aside className="sticky top-0 hidden h-svh flex-col border-r border-hair bg-white px-5 py-7 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <Logo className="w-9" alt="" />
          <div className="leading-tight">
            <p className="m-0 font-serif text-[1.25rem] font-semibold text-cream">Universe Nails</p>
            <p className="m-0 text-[0.8rem] text-mute">Painel da Evellyn</p>
          </div>
        </div>
        <nav className="mt-10 flex flex-col gap-1" aria-label="Seções do painel">
          {SECOES.map(({ id, nome, Icone }) => {
            const ativo = secao === id
            return (
              <button
                key={id}
                type="button"
                onClick={() => ir(id)}
                aria-current={ativo ? 'page' : undefined}
                className={`flex min-h-[48px] items-center gap-3 rounded-[14px] px-3.5 text-left text-[0.98rem] font-semibold transition-colors ${
                  ativo ? 'bg-[#efe7f1] text-gold-light' : 'text-mute hover:bg-ink hover:text-cream'
                }`}
              >
                <Icone size={22} weight={ativo ? 'fill' : 'regular'} aria-hidden="true" />
                {nome}
              </button>
            )
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-1">
          <p className="m-0 mb-3 rounded-[14px] bg-ink px-3.5 py-3 text-[0.82rem] leading-snug text-mute">
            Modelo para aprovação. Os dados são de exemplo e ficam só neste navegador.
          </p>
          <a href="../" className="flex min-h-[44px] items-center gap-3 rounded-[14px] px-3.5 text-[0.92rem] font-medium text-mute no-underline hover:text-cream">
            <ArrowSquareOut size={18} aria-hidden="true" /> Ver o site
          </a>
          <button
            type="button"
            onClick={() => {
              despachar({ tipo: 'restaurar' })
              toast('Dados de exemplo restaurados')
            }}
            className="flex min-h-[44px] items-center gap-3 rounded-[14px] px-3.5 text-left text-[0.92rem] font-medium text-mute hover:text-cream"
          >
            <ArrowCounterClockwise size={18} aria-hidden="true" /> Restaurar exemplo
          </button>
        </div>
      </aside>

      <div className="min-w-0 pb-32 lg:pb-14">
        {/* faixa de aviso (celular) */}
        <p className="m-0 bg-gold-light px-5 py-2 text-center text-[0.78rem] font-medium text-white/90 lg:hidden">
          Modelo de demonstração · dados de exemplo
        </p>
        <main className="mx-auto w-full max-w-[1180px] px-4 pt-5 sm:px-6 lg:px-10 lg:pt-10">
          <View />
        </main>
      </div>

      {/* abas de baixo (celular) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-hair bg-white/95 px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-lg lg:hidden"
        aria-label="Seções do painel"
      >
        {SECOES.map(({ id, nome, Icone }) => {
          const ativo = secao === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => ir(id)}
              aria-current={ativo ? 'page' : undefined}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-1 text-[0.75rem] font-semibold transition-colors ${ativo ? 'text-gold-light' : 'text-mute'}`}
            >
              <span className={`grid h-8 w-14 place-items-center rounded-full transition-colors ${ativo ? 'bg-[#efe7f1]' : ''}`}>
                <Icone size={22} weight={ativo ? 'fill' : 'regular'} aria-hidden="true" />
              </span>
              {nome}
            </button>
          )
        })}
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

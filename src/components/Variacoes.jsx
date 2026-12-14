import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CalendarCheck, Check, Diamond, FlowerLotus, IconContext, LinkSimple, Palette, Sparkle, X } from '@phosphor-icons/react'
import { ICONES, LOGOS, TEMAS } from '../data/variacoes'
import { useVariacao } from '../lib/variacao'
import { useToast } from './ui/Toast'
import { Simbolo } from './ui/Logo'

/**
 * Painel flutuante para trocar tema, logo e ícones na prévia.
 * Para tirar do site: VITE_VARIACOES=off nas variáveis da Vercel (ou remover <Variacoes /> do App).
 */
export default function Variacoes() {
  const [aberto, setAberto] = useState(false)
  const v = useVariacao()
  const toast = useToast()

  useEffect(() => {
    if (!aberto) return
    const esc = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [aberto])

  if (import.meta.env.VITE_VARIACOES === 'off') return null

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('Link copiado com esta combinação')
    } catch {
      toast('Copie o endereço da barra do navegador')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto((x) => !x)}
        aria-expanded={aberto}
        aria-controls="painel-variacoes"
        aria-label="Variações"
        className="fixed bottom-[92px] left-4 z-[70] inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-gold-light/40 bg-ink-2/95 lg:w-auto lg:pl-3.5 lg:pr-4 text-[0.9rem] font-semibold text-cream shadow-[0_12px_32px_-12px_rgba(0,0,0,.5)] backdrop-blur transition-colors hover:border-gold-light lg:bottom-6 lg:left-6"
      >
        <Palette size={20} weight="duotone" className="text-gold-light" aria-hidden="true" />
        <span className="hidden lg:inline">Variações</span>
      </button>

      <AnimatePresence>
        {aberto ? (
          <motion.section
            id="painel-variacoes"
            aria-label="Variações do layout"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-x-3 bottom-[152px] z-[71] flex max-h-[calc(100svh-180px)] flex-col overflow-hidden rounded-3xl border border-hair bg-ink-2/[0.98] text-cream shadow-[0_30px_80px_-20px_rgba(0,0,0,.55)] backdrop-blur lg:inset-x-auto lg:bottom-[86px] lg:left-6 lg:w-[420px]"
          >
            <header className="flex items-start justify-between gap-4 border-b border-hair px-5 pb-4 pt-5">
              <div>
                <p className="m-0 text-[1.05rem] font-semibold">Variações do layout</p>
                <p className="m-0 mt-0.5 text-[0.85rem] text-mute">Aparece só na prévia, para escolher com a cliente.</p>
              </div>
              <button type="button" className="btn-circulo h-10! w-10!" onClick={() => setAberto(false)} aria-label="Fechar variações">
                <X size={16} weight="bold" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <Grupo titulo="Tema">
                {TEMAS.map((t) => (
                  <Opcao key={t.id} ativo={v.tema === t.id} onClick={() => v.mudar('tema', t.id)} nome={t.nome} descricao={t.descricao}>
                    <span className="flex overflow-hidden rounded-full border border-hair" aria-hidden="true">
                      {t.amostras.map((c) => (
                        <span key={c} className="h-5 flex-1" style={{ background: c }} />
                      ))}
                    </span>
                  </Opcao>
                ))}
              </Grupo>

              <Grupo titulo="Logo">
                {LOGOS.map((l) => (
                  <Opcao key={l.id} ativo={v.logo === l.id} onClick={() => v.mudar('logo', l.id)} nome={l.nome} descricao={l.descricao}>
                    <span className="grid h-12 place-items-center">
                      <Simbolo variante={l.id} className="w-11" />
                    </span>
                  </Opcao>
                ))}
              </Grupo>

              <Grupo titulo="Ícones">
                {ICONES.map((ic) => (
                  <Opcao key={ic.id} ativo={v.icones === ic.id} onClick={() => v.mudar('icones', ic.id)} nome={ic.nome} descricao={ic.descricao}>
                    <AmostraIcones estilo={ic.id} />
                  </Opcao>
                ))}
              </Grupo>
            </div>

            <footer className="border-t border-hair px-5 py-4">
              <button type="button" onClick={copiar} className="btn-primario min-h-[48px]! w-full">
                <LinkSimple size={18} weight="bold" aria-hidden="true" /> Copiar link desta combinação
              </button>
            </footer>
          </motion.section>
        ) : null}
      </AnimatePresence>
    </>
  )
}

function Grupo({ titulo, children }) {
  return (
    <fieldset className="m-0 mb-6 border-0 p-0 last:mb-0">
      <legend className="rotulo mb-3">{titulo}</legend>
      <div className="grid grid-cols-2 gap-2.5">{children}</div>
    </fieldset>
  )
}

function Opcao({ ativo, onClick, nome, descricao, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      title={descricao}
      className={`relative flex flex-col gap-2.5 rounded-2xl border p-3 text-left transition-colors duration-300 ${
        ativo ? 'border-gold-light bg-gold-light/[0.08]' : 'border-hair hover:border-cream/30'
      }`}
    >
      {children}
      <span className="text-[0.88rem] font-semibold leading-tight">{nome}</span>
      {ativo ? (
        <span className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full bg-gold-light text-ink" aria-hidden="true">
          <Check size={12} weight="bold" />
        </span>
      ) : null}
    </button>
  )
}

const PESO = { fino: 'thin', leve: 'light', duotone: 'duotone', anel: 'fill' }

function AmostraIcones({ estilo }) {
  const lista = estilo === 'fino' || estilo === 'duotone' ? [Diamond, FlowerLotus, CalendarCheck] : [Sparkle, FlowerLotus, CalendarCheck]
  return (
    <IconContext.Provider value={{ weight: PESO[estilo] }}>
      <span className="flex h-12 items-center justify-center gap-2.5 text-gold-light" aria-hidden="true">
        {lista.map((I, i) =>
          estilo === 'anel' ? (
            <span key={i} className="grid h-9 w-9 place-items-center rounded-full border border-gold-light/40">
              <I size={16} />
            </span>
          ) : (
            <I key={i} size={24} />
          ),
        )}
      </span>
    </IconContext.Provider>
  )
}

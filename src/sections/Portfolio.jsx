import { ArrowLeft, ArrowRight, X } from '@phosphor-icons/react'
import useEmblaCarousel from 'embla-carousel-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'
import SectionHeading from '../components/ui/SectionHeading'
import { PORTFOLIO } from '../data/portfolio'

/*
 * Carrossel com Embla: no celular desliza com o dedo; no computador as fotos cabem lado a lado
 * e as setas somem sozinhas quando não há mais o que rolar.
 */
export default function Portfolio() {
  const [emblaRef, embla] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' })
  const [pode, setPode] = useState({ voltar: false, avancar: false })
  const [aberto, setAberto] = useState(null)

  const atualizar = useCallback((api) => setPode({ voltar: api.canScrollPrev(), avancar: api.canScrollNext() }), [])
  useEffect(() => {
    if (!embla) return
    atualizar(embla)
    embla.on('select', atualizar).on('reInit', atualizar)
  }, [embla, atualizar])

  useEffect(() => {
    if (!aberto) return
    const esc = (e) => e.key === 'Escape' && setAberto(null)
    document.body.classList.add('travado')
    window.addEventListener('keydown', esc)
    return () => {
      document.body.classList.remove('travado')
      window.removeEventListener('keydown', esc)
    }
  }, [aberto])

  return (
    <section id="trabalhos" className="secao">
      <div className="container-site">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading rotulo="Portfólio" titulo="Trabalhos" texto="Toque em uma foto para ver de perto." />
          {(pode.voltar || pode.avancar) && (
            <div className="mb-respiro hidden gap-2 sm:flex">
              <button type="button" className="btn-circulo" aria-label="Foto anterior" disabled={!pode.voltar} onClick={() => embla?.scrollPrev()}><ArrowLeft size={18} /></button>
              <button type="button" className="btn-circulo" aria-label="Próxima foto" disabled={!pode.avancar} onClick={() => embla?.scrollNext()}><ArrowRight size={18} /></button>
            </div>
          )}
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-5 flex touch-pan-y">
            {PORTFOLIO.map((item) => (
              <div key={item.id} className="min-w-0 shrink-0 grow-0 basis-[82%] pl-5 sm:basis-1/2 lg:basis-1/4">
                <button type="button" onClick={() => setAberto(item)} aria-label={`Ampliar: ${item.titulo}`} className="group block w-full text-left">
                  <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-ink-3">
                    <img src={item.foto} alt={item.titulo} loading="lazy" draggable="false" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                  </div>
                  <h3 className="m-0 mt-4 text-[1.02rem] font-semibold">{item.titulo}</h3>
                  <p className="m-0 mt-0.5 text-[0.92rem] text-mute">{item.descricao}</p>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {aberto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={aberto.titulo}
            className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-5 bg-ink/95 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setAberto(null)}
          >
            <motion.img
              src={aberto.foto}
              alt={aberto.titulo}
              className="max-h-[76svh] w-auto max-w-full rounded-2xl object-contain"
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
            />
            <p className="m-0 text-center text-[1.05rem] font-semibold">{aberto.titulo}</p>
            <button type="button" className="btn-secundario min-h-[48px]" onClick={() => setAberto(null)}>
              <X size={18} aria-hidden="true" /> Fechar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

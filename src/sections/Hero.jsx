import { motion, useReducedMotion } from 'motion/react'
import foto from '../assets/images/evellyn-retrato.jpg'
import Button from '../components/ui/Button'
import Logo from '../components/ui/Logo'
import { SITE } from '../data/site'
import { temaDoMes } from '../data/temas'
import { diasAte, hoje } from '../lib/agenda'

/** "Faltam X dias para o Natal", a partir do tema do mês atual. */
function ContagemData() {
  const h = hoje()
  const tema = temaDoMes(h.getMonth())
  if (!tema.destaque) return null
  const n = diasAte(new Date(h.getFullYear(), h.getMonth(), tema.destaque.dia))
  if (n < 0) return null
  return (
    <p className="m-0 inline-flex items-center gap-2.5 text-[0.95rem] text-mute">
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: tema.cor }} aria-hidden="true" />
      <span>{n === 0 ? <>Hoje é {tema.destaque.nome}</> : <>Faltam <b className="font-semibold text-cream">{n} {n === 1 ? 'dia' : 'dias'}</b> para o {tema.destaque.nome}</>}</span>
    </p>
  )
}

export default function Hero() {
  const reduz = useReducedMotion()
  const entra = (delay) => (reduz ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] } })

  return (
    <section id="inicio" className="pt-[72px]">
      {/* Altura do primeiro bloco = tela inteira (sem passar de 860px), conteúdo centralizado na vertical */}
      <div className="container-site grid items-center gap-10 py-12 lg:min-h-[min(calc(100svh-72px),860px)] lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
          <motion.div
            className="mb-7"
            {...(reduz ? {} : { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1] } })}
          >
            <Logo className="w-16 sm:w-[72px]" alt="" />
          </motion.div>
          <motion.span className="rotulo" {...entra(0.1)}>Por Evellyn Melo</motion.span>
          <motion.h1 className="titulo texto-metal m-0 mt-4 pb-1 text-[clamp(2.6rem,6.2vw,4.6rem)] leading-[1.04]" {...entra(0.16)}>
            Universe Nails
          </motion.h1>
          <motion.span
            className="linha-metal mt-5 block h-px w-24 origin-center lg:origin-left"
            aria-hidden="true"
            {...(reduz ? {} : { initial: { scaleX: 0 }, animate: { scaleX: 1 }, transition: { duration: 1.1, delay: 0.5, ease: [0.7, 0, 0.2, 1] } })}
          />
          <motion.p className="m-0 mt-5 text-[0.82rem] font-semibold tracking-[0.26em] text-nude-frio sm:text-[0.88rem]" {...entra(0.24)}>
            PROFISSIONAL DE UNHAS EM GEL
          </motion.p>
          <motion.p className="m-0 mt-7 max-w-[42ch] text-[1.08rem] text-mute lg:text-[1.15rem]" {...entra(0.3)}>
            Alongamento, banho em gel, manutenções e esmaltação em gel, com cuidado com a saúde da sua unha. Atendimento com hora marcada em {SITE.cidade}.
          </motion.p>
          <motion.div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row" {...entra(0.36)}>
            <Button href="#agenda" className="w-full sm:w-auto">Agendar atendimento</Button>
            <Button href="#procedimentos" variante="secundario" className="w-full sm:w-auto">Ver procedimentos</Button>
          </motion.div>
          <motion.div className="mt-7" {...entra(0.42)}>
            <ContagemData />
          </motion.div>
        </div>

        <motion.div className="lg:col-span-5 lg:col-start-8" {...entra(0.12)}>
          {/* retrato recortado sem o nome bordado na camisa */}
          <div className="raio-foto relative mx-auto aspect-[6/7] w-full max-w-[460px] overflow-hidden shadow-[var(--sombra-foto)] transition-[border-radius] duration-700 lg:max-w-none">
            <motion.img
              src={foto}
              alt="Evellyn Melo"
              className="h-full w-full object-cover"
              {...(reduz ? {} : { initial: { scale: 1.08 }, animate: { scale: 1 }, transition: { duration: 1.8, ease: [0.2, 0.8, 0.2, 1] } })}
            />
            <div className="raio-foto pointer-events-none absolute inset-0 ring-1 ring-inset ring-cream/10" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

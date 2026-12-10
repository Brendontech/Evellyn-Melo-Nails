import { useEffect, useRef } from 'react'
import foto from '../assets/images/evellyn.jpg'
import Button from '../components/ui/Button'
import Logo from '../components/ui/Logo'
import { SITE } from '../data/site'
import { temaDoMes } from '../data/temas'
import { diasAte, hoje } from '../lib/agenda'

/** Palavra dividida em letras que sobem uma a uma depois da abertura. */
function PalavraAnimada({ texto, atraso, ativo, className = '' }) {
  return (
    <span className={`block ${className}`} aria-hidden="true">
      {[...texto].map((c, i) => (
        <span key={i} className="letra-mascara">
          <span className={`letra foil ${ativo ? 'ativa' : ''}`} style={{ animationDelay: `${atraso + i * 0.05}s` }}>
            {c}
          </span>
        </span>
      ))}
    </span>
  )
}

/** Aviso "Faltam X dias para o Natal" a partir do tema do mês atual. */
function ContagemData() {
  const h = hoje()
  const tema = temaDoMes(h.getMonth())
  if (!tema.destaque) return null
  const n = diasAte(new Date(h.getFullYear(), h.getMonth(), tema.destaque.dia))
  if (n < 0) return null
  return (
    <div className="inline-flex items-center gap-3 rounded-full border py-2 pl-2.5 pr-5 text-[0.92rem]" style={{ borderColor: `${tema.cor}88`, background: `${tema.cor}1a` }}>
      <span className="h-6 w-6 rounded-full animate-pulsar" style={{ background: `radial-gradient(circle at 35% 30%, #fff 0, ${tema.cor} 45%, transparent 72%)`, boxShadow: `0 0 18px ${tema.cor}` }} />
      <span>{n === 0 ? <>Hoje é <b className="font-semibold">{tema.destaque.nome}</b></> : <>Faltam <b className="font-semibold">{n} {n === 1 ? 'dia' : 'dias'}</b> para o {tema.destaque.nome}</>}</span>
    </div>
  )
}

/** Curva de cetim lavanda com fio dourado (elemento gráfico da marca). */
function Cetim({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="cetim" x1="0" x2="1">
          <stop offset="0" stopColor="#A99AAF" stopOpacity="0" />
          <stop offset=".55" stopColor="#A99AAF" stopOpacity=".42" />
          <stop offset="1" stopColor="#c9a063" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <path d="M0 300 C150 180 260 360 420 220 S600 120 600 120 L600 400 L0 400Z" fill="url(#cetim)" />
      <path d="M0 340 C170 230 280 390 440 270 S600 180 600 180" fill="none" stroke="#e3c088" strokeWidth="1.2" opacity=".6" />
    </svg>
  )
}

export default function Hero({ iniciado }) {
  const img = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const fn = () => img.current && (img.current.style.transform = `translateY(${window.scrollY * 0.12}px) scale(1.02)`)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <section id="inicio" className="relative overflow-x-clip">
      <Cetim className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[60%] w-full lg:block" />
      <div className="container-site relative grid items-center gap-0 lg:min-h-[min(900px,100svh)] lg:grid-cols-[1.1fr_.9fr] lg:gap-8 lg:pb-16 lg:pt-28">
        {/* Foto */}
        <div className="relative order-first -mx-4 h-[min(66svh,560px)] sm:-mx-5 lg:order-none lg:col-start-2 lg:row-start-1 lg:mx-0 lg:aspect-[3/4] lg:h-auto lg:w-full lg:max-w-[440px] lg:justify-self-end">
          <div className="pointer-events-none absolute -inset-7 hidden rounded-t-full rounded-b-[20px] border border-lavanda/20 lg:block" />
          <div className="pointer-events-none absolute -inset-3.5 hidden rounded-t-full rounded-b-[20px] border border-gold/40 lg:block" />
          <div className="absolute inset-0 overflow-hidden lg:rounded-t-full lg:rounded-b-[14px]">
            <img ref={img} src={foto} alt="Evellyn Melo atendendo no estúdio" className="block h-[115%] w-full object-cover object-[50%_12%] lg:object-[50%_20%]" />
            {/* escurece a parte de baixo: esconde o nome bordado na camisa e dá fundo ao texto no celular */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(33,25,35,.45)_0,transparent_18%,transparent_40%,rgba(33,25,35,.94)_62%,#211923_78%)] lg:bg-[linear-gradient(180deg,transparent_42%,rgba(33,25,35,.75)_62%,rgba(33,25,35,.97)_78%,#211923_90%)]" />
          </div>
          {/* selo girando (computador) */}
          <div aria-hidden="true" className="absolute -left-14 bottom-14 z-[4] hidden h-32 w-32 lg:block">
            <svg viewBox="0 0 120 120" className="h-full w-full animate-girar">
              <defs>
                <path id="circulo-selo" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
              </defs>
              <text className="fill-gold-light font-caps" style={{ fontSize: 9.6, letterSpacing: 2.6 }}>
                <textPath href="#circulo-selo">UNHAS EM GEL · HORA MARCADA · </textPath>
              </text>
            </svg>
            <div className="absolute inset-[32px] grid place-items-center rounded-full border border-gold bg-ink p-3">
              <Logo alt="" />
            </div>
          </div>
        </div>

        {/* Texto: centralizado no celular, à esquerda no computador */}
        <div className="relative z-[3] -mt-44 flex flex-col items-center pb-8 text-center sm:-mt-52 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:items-start lg:text-left">
          <h1 className="m-0 font-serif text-[clamp(2.9rem,12.5vw,6.6rem)] font-medium leading-[0.98] tracking-[0.06em]" aria-label={SITE.marca}>
            <PalavraAnimada texto="UNIVERSE" atraso={0} ativo={iniciado} />
            <PalavraAnimada texto="NAILS" atraso={0.3} ativo={iniciado} />
          </h1>
          <div className="mt-4 flex items-center gap-3 lg:mt-6">
            <span className="hidden h-px w-10 sm:block lg:w-16" style={{ background: 'var(--foil)' }} />
            <p className="m-0 whitespace-nowrap font-sans text-[0.78rem] font-semibold tracking-[0.2em] text-nude-frio sm:text-[0.9rem]">PROFISSIONAL DE UNHAS EM GEL</p>
            <span className="hidden h-px w-10 sm:block lg:hidden" style={{ background: 'var(--foil)' }} />
          </div>
          <p className="mb-6 mt-5 max-w-[36ch] text-balance text-[1.05rem] text-mute lg:mb-7 lg:max-w-[44ch] lg:text-[1.15rem]">
            Sou a Evellyn Melo. Unhas em gel com <em className="text-[1.08em] text-nude">técnica, saúde e elegância</em>, atendimento com hora marcada em {SITE.cidade}.
          </p>
          <div className="mb-7 lg:mb-9">
            <ContagemData />
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button href="#agenda" className="w-full sm:w-auto sm:min-w-[320px]">Agendar atendimento</Button>
            <Button href="#procedimentos" variante="secundario" className="w-full sm:w-auto">Ver procedimentos</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

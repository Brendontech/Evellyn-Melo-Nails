import { Check, Clock } from '@phosphor-icons/react'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'
import { ADICIONAIS, AVISOS, PROCEDIMENTOS } from '../data/procedimentos'
import { brl, duracaoTexto } from '../lib/format'

/** Abre a agenda já com o procedimento escolhido (a Agenda escuta este evento). */
const agendar = (id) => window.dispatchEvent(new CustomEvent('agendar-procedimento', { detail: id }))

/*
 * Lista em linhas, como um cardápio: nome e detalhes à esquerda, preço e botão à direita.
 * Todas as linhas usam as mesmas colunas, então preços e botões ficam sempre alinhados.
 */
export default function Procedimentos() {
  return (
    <section id="procedimentos" className="secao">
      <div className="container-site">
        <SectionHeading rotulo="Procedimentos e valores" titulo="Procedimentos" texto="Do maior para o menor valor, com o tempo médio de cada atendimento." />

        <ul className="m-0 list-none divide-y divide-hair border-y border-hair p-0">
          {PROCEDIMENTOS.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 0.04} className="grid gap-y-5 py-7 lg:grid-cols-[1fr_160px_200px] lg:items-center lg:gap-x-8">
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="m-0 font-serif text-[1.2rem] font-medium leading-snug tracking-[0.03em] sm:text-[1.35rem]">{p.nome}</h3>
                  <span className="whitespace-nowrap text-[1.25rem] font-semibold tabular-nums text-gold-light lg:hidden">{brl(p.preco)}</span>
                </div>
                <p className="m-0 mt-1.5 max-w-[62ch] text-[0.98rem] text-mute">{p.descricao}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.92rem] text-mute">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-nude">
                    <Clock size={16} weight="regular" aria-hidden="true" />
                    {duracaoTexto(p.duracao)}
                  </span>
                  {p.inclui.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <Check size={14} weight="bold" className="text-gold-light" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <span className="hidden whitespace-nowrap text-right text-[1.5rem] font-semibold tabular-nums text-gold-light lg:block">{brl(p.preco)}</span>
              <Button variante="secundario" seta={false} className="w-full" onClick={() => agendar(p.id)} aria-label={`Agendar ${p.nome}`}>
                Agendar
              </Button>
            </Reveal>
          ))}
        </ul>

        <div className="mt-respiro grid gap-respiro lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h3 className="m-0 text-[1.05rem] font-semibold">Adicionais</h3>
            <ul className="m-0 mt-3 list-none p-0">
              {ADICIONAIS.map((a) => (
                <li key={a.nome} className="flex items-baseline justify-between gap-4 border-b border-hair py-3.5">
                  <span className="text-mute">{a.nome}</span>
                  <span className="whitespace-nowrap font-semibold tabular-nums text-cream">+ {brl(a.preco)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="m-0 text-[1.05rem] font-semibold">Bom saber</h3>
            <ul className="m-0 mt-3 flex list-none flex-col p-0">
              {AVISOS.map((a) => (
                <li key={a} className="flex gap-3 border-b border-hair py-3.5 text-mute">
                  <Check size={16} weight="bold" className="mt-1 shrink-0 text-gold-light" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

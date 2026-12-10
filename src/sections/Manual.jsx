import { Plus } from '@phosphor-icons/react'
import * as Accordion from '@radix-ui/react-accordion'
import SectionHeading from '../components/ui/SectionHeading'
import { MANUAL } from '../data/manual'

/*
 * Manual em acordeão (Radix): uma coluna, um item aberto por vez.
 * Abrir um item não mexe no tamanho dos outros.
 */
export default function Manual() {
  const temProvisorio = MANUAL.some((m) => m.provisorio)
  return (
    <section id="manual" className="secao">
      <div className="container-site">
        <div className="grid gap-respiro lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading rotulo="Antes do atendimento" titulo="Manual de atendimento" texto="Local, horários, cancelamentos e garantia." />
          </div>
          <div className="lg:col-span-8">
            <Accordion.Root type="single" collapsible className="border-t border-hair">
              {MANUAL.map((m) => (
                <Accordion.Item key={m.titulo} value={m.titulo} className="border-b border-hair">
                  <Accordion.Header className="m-0">
                    <Accordion.Trigger className="group flex min-h-[68px] w-full items-center justify-between gap-6 py-4 text-left text-[1.05rem] font-semibold text-cream transition-colors hover:text-gold-pale">
                      {m.titulo}
                      <Plus size={20} weight="light" className="shrink-0 text-gold-light transition-transform duration-300 group-data-[state=open]:rotate-45" aria-hidden="true" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-[fechar_.25s_ease] data-[state=open]:animate-[abrir_.3s_ease]">
                    <p className="m-0 max-w-[62ch] pb-6 text-mute">{m.texto}</p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
            {temProvisorio && <p className="m-0 mt-5 text-[0.9rem] text-mute/80">Alguns textos são provisórios e serão trocados pelo manual oficial do estúdio.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

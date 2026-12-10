import * as Dialog from '@radix-ui/react-dialog'
import { X } from '@phosphor-icons/react'

/**
 * Painel lateral (desktop) / folha de baixo (celular).
 * Radix cuida do foco, do Esc e do bloqueio da rolagem.
 */
export default function Dialogo({ aberto, aoFechar, titulo, descricao, children, rodape }) {
  return (
    <Dialog.Root open={aberto} onOpenChange={(v) => !v && aoFechar()}>
      <Dialog.Portal>
        <Dialog.Overlay className="painel-overlay fixed inset-0 z-[80] bg-black/60 backdrop-blur-[2px]" />
        <Dialog.Content className="painel-folha fixed inset-x-0 bottom-0 z-[81] flex max-h-[92svh] flex-col rounded-t-3xl border border-hair bg-ink-2 shadow-2xl outline-none md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[460px] md:rounded-none md:rounded-l-3xl">
          <div className="flex items-start justify-between gap-4 border-b border-hair px-6 pb-5 pt-6">
            <div className="min-w-0">
              <Dialog.Title className="m-0 font-serif text-[1.35rem] font-medium tracking-[0.03em] text-cream">{titulo}</Dialog.Title>
              {descricao ? <Dialog.Description className="m-0 mt-1 text-[0.95rem] text-mute">{descricao}</Dialog.Description> : <Dialog.Description className="sr-only">{titulo}</Dialog.Description>}
            </div>
            <Dialog.Close className="btn-circulo shrink-0" aria-label="Fechar">
              <X size={18} weight="bold" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">{children}</div>
          {rodape ? <div className="flex flex-wrap gap-3 border-t border-hair px-6 py-5">{rodape}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

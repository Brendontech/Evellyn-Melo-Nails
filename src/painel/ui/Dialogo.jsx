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
        <Dialog.Overlay className="painel-overlay fixed inset-0 z-[80] bg-[#211923]/40 backdrop-blur-[3px]" />
        <Dialog.Content className="painel-folha fixed inset-x-0 bottom-0 z-[81] flex max-h-[92svh] flex-col rounded-t-[28px] bg-white shadow-[0_-20px_60px_-20px_rgba(33,25,35,0.35)] outline-none md:inset-y-3 md:left-auto md:right-3 md:max-h-none md:w-[460px] md:rounded-[28px]">
          <span className="mx-auto mt-2.5 h-1.5 w-11 rounded-full bg-[#e3dad5] md:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-4 md:pt-6">
            <div className="min-w-0">
              <Dialog.Title className="m-0 font-serif text-[1.6rem] font-semibold leading-tight text-cream">{titulo}</Dialog.Title>
              {descricao ? <Dialog.Description className="m-0 mt-1 text-[0.95rem] text-mute">{descricao}</Dialog.Description> : <Dialog.Description className="sr-only">{titulo}</Dialog.Description>}
            </div>
            <Dialog.Close className="p-icone-btn h-10! w-10! bg-ink! border-0!" aria-label="Fechar">
              <X size={18} weight="bold" />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-2">{children}</div>
          {rodape ? <div className="flex flex-wrap gap-2.5 border-t border-hair px-6 pb-[max(env(safe-area-inset-bottom),20px)] pt-4">{rodape}</div> : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

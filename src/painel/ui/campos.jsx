import { CaretDown } from '@phosphor-icons/react'

// Campos de formulário do painel: rótulo sempre visível, fonte grande, área de toque de 48px.

export function Campo({ rotulo, id, ajuda, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[0.88rem] font-semibold text-cream">
        {rotulo}
      </label>
      {children}
      {ajuda ? <p className="m-0 text-[0.85rem] text-mute">{ajuda}</p> : null}
    </div>
  )
}

export function Entrada({ id, ...props }) {
  return <input id={id} name={id} className="p-input" {...props} />
}

export function Selecao({ id, children, ...props }) {
  return (
    <div className="relative">
      <select id={id} name={id} className="p-input appearance-none pr-11" {...props}>
        {children}
      </select>
      <CaretDown size={16} weight="bold" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gold-light" aria-hidden="true" />
    </div>
  )
}

export function Interruptor({ id, ligado, onChange, rotulo, descricao }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-6 py-4">
      <span>
        <span className="block font-semibold text-cream">{rotulo}</span>
        {descricao ? <span className="mt-0.5 block text-[0.9rem] text-mute">{descricao}</span> : null}
      </span>
      <span className="relative inline-flex shrink-0">
        <input id={id} type="checkbox" className="peer sr-only" checked={ligado} onChange={(e) => onChange(e.target.checked)} />
        <span className="h-7 w-12 rounded-full border border-hair bg-ink-3 transition-colors peer-checked:border-gold-light peer-checked:bg-gold-light peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-gold-light" />
        <span className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  )
}

// Botões compactos do painel (literais para o Tailwind)
export const BTN = {
  primario: 'btn-primario min-h-[48px] px-5',
  secundario: 'btn-secundario min-h-[48px] px-5',
  perigo:
    'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-[#e58b8b]/50 px-5 font-semibold text-[color:var(--erro)] transition-colors hover:bg-[#e58b8b]/10',
}

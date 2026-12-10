import { useState } from 'react'
import Button from '../../../components/ui/Button'
import { brl, mascaraTelefone } from '../../../lib/format'

/** Passo 4: nome, WhatsApp e autorização de uso dos dados (LGPD). */
export default function PassoDados({ nomeInicial, telefoneInicial, valor, comSinal, enviando, onEnviar, onVoltar }) {
  const [nome, setNome] = useState(nomeInicial)
  const [telefone, setTelefone] = useState(telefoneInicial)
  const [aceite, setAceite] = useState(false)
  const [erro, setErro] = useState('')

  const enviar = (e) => {
    e.preventDefault()
    if (nome.trim().length < 2) return setErro('Escreva seu nome, por favor.')
    if (telefone.replace(/\D/g, '').length < 10) return setErro('Confira o WhatsApp: DDD e número completo.')
    if (!aceite) return setErro('Marque a autorização para recebermos sua confirmação no WhatsApp.')
    setErro('')
    onEnviar({ nome: nome.trim(), telefone })
  }

  return (
    <form onSubmit={enviar} noValidate>
      <h3 className="mb-5 mt-1 font-serif text-[clamp(1.45rem,3vw,1.8rem)] font-medium leading-snug tracking-[0.02em]">
        Quase <span className="text-gold-light">pronto</span>
      </h3>
      <div className="flex flex-col gap-4">
        <label className="campo" htmlFor="ag-nome">
          <span>Seu nome</span>
          <input id="ag-nome" autoComplete="name" placeholder="Ex.: Maria Aparecida" value={nome} onChange={(e) => setNome(e.target.value)} />
        </label>
        <label className="campo" htmlFor="ag-telefone">
          <span>Seu WhatsApp com DDD</span>
          <input id="ag-telefone" inputMode="tel" autoComplete="tel" placeholder="(34) 9 0000-0000" value={telefone} onChange={(e) => setTelefone(mascaraTelefone(e.target.value))} />
        </label>
        <label htmlFor="ag-aceite" className="flex cursor-pointer items-start gap-3 rounded-2xl border border-hair p-4 text-[0.95rem] text-mute">
          <input id="ag-aceite" type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-0.5 h-6 w-6 shrink-0 accent-[#c9a063]" />
          <span>Autorizo o uso do meu nome e WhatsApp para confirmar e lembrar meu atendimento. Meus dados não são compartilhados.</span>
        </label>
      </div>
      <p className="mb-0 mt-3 min-h-[1.4em] text-[0.95rem] text-[#ffb3a7]" role="alert">{erro}</p>
      <div className="flex items-baseline justify-between gap-4 border-t border-hair pt-4">
        <span className="text-mute">Valor do atendimento</span>
        <span className="text-[1.3rem] font-semibold tabular-nums text-gold-pale">{brl(valor)}</span>
      </div>
      <div className="mt-5">
        <Button type="submit" className="w-full" disabled={enviando}>
          {enviando ? 'Confirmando…' : comSinal ? 'Ir para o sinal' : 'Confirmar agendamento'}
        </Button>
      </div>
      <button type="button" className="link-voltar" onClick={onVoltar}>← Trocar o horário</button>
    </form>
  )
}

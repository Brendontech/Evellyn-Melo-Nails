import Button from '../../../components/ui/Button'
import { SINAL_PIX, SITE } from '../../../data/site'
import { linkGoogleAgenda } from '../../../lib/agenda'
import { brl, dataCurta, dataLonga, primeiroNome } from '../../../lib/format'

/** Balão de mensagem no estilo do WhatsApp (prévia do que a cliente recebe). */
function Mensagem({ quando, children, atraso = 0 }) {
  return (
    <div className="flex flex-col gap-1.5">
      <small className="text-[0.82rem] text-[#9cc7b0]">{quando}</small>
      <div className="animate-surgir max-w-[96%] self-start whitespace-pre-line rounded-[14px] rounded-bl-[4px] bg-[#1f4a37] px-3.5 py-3 text-[0.95rem] leading-relaxed text-[#ecf7f0]" style={{ animationDelay: `${1.1 + atraso}s` }}>
        {children}
      </div>
    </div>
  )
}

/** Passo final: confirmação + prévia das mensagens automáticas. */
export default function PassoConfirmado({ data, horario, procedimento, valor, nome, telefone, comSinal, onNovo }) {
  const [hh, mm] = horario.split(':').map(Number)
  const inicio = new Date(data.getFullYear(), data.getMonth(), data.getDate(), hh, mm)
  const vespera = new Date(data)
  vespera.setDate(vespera.getDate() - 1)
  const pn = primeiroNome(nome)
  const link = linkGoogleAgenda({ titulo: `${procedimento.nome} · ${SITE.marca}`, inicio, duracaoMin: procedimento.duracao, local: SITE.endereco })

  return (
    <>
      <div className="text-center">
        <div className="mx-auto mb-4 h-24 w-24">
          <svg viewBox="0 0 110 110" className="h-full w-full" aria-hidden="true">
            <circle cx="55" cy="55" r="52" fill="none" stroke="#c9a063" strokeWidth="1.5" strokeDasharray="330" strokeDashoffset="330" style={{ animation: 'tracar 1.2s cubic-bezier(.7,0,.2,1) forwards' }} />
            <path d="M36 56 L50 70 L76 42" fill="none" stroke="#f6e3b8" strokeWidth="3" strokeLinecap="round" strokeDasharray="60" strokeDashoffset="60" style={{ animation: 'tracar .6s .9s forwards' }} />
          </svg>
        </div>
        <span className="font-sans text-[0.9rem] font-semibold text-gold">Agendamento confirmado</span>
        <h3 className="mb-2 mt-1 font-serif text-[clamp(1.45rem,3vw,1.8rem)] font-medium leading-snug tracking-[0.02em]">
          Te espero, <span className="text-gold-light">{pn}</span>!
        </h3>
        <p className="m-0 text-cream first-letter:uppercase">{dataLonga(data)}, às {horario}</p>
        <p className="m-0 text-mute">{procedimento.nome} · {brl(valor)}</p>
      </div>

      {comSinal && (
        <p className="mb-0 mt-4 text-center text-[0.95rem] text-mute">
          A Evellyn confere o seu PIX de {brl((valor * SINAL_PIX.porcentagem) / 100)} e confirma a reserva.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#244a38] bg-[#0f1b16] p-4">
        <p className="m-0 text-[0.85rem] font-semibold text-[#9cc7b0]">Mensagens que você recebe no WhatsApp {telefone}</p>
        <Mensagem quando="Agora">
          {`Oi, ${pn}! Seu horário na ${SITE.marca} está confirmado.\n\n${procedimento.nome}\n${dataLonga(data)}, às ${horario}\nValor: ${brl(valor)}\n\nO procedimento já inclui decoração simples e cuidados com a cutícula. Qualquer dúvida, é só me chamar por aqui. Evellyn`}
        </Mensagem>
        <Mensagem quando={`${dataCurta(vespera)}, um dia antes`} atraso={0.4}>
          {`Oi, ${pn}! Passando para lembrar do seu atendimento amanhã, às ${horario}: ${procedimento.nome}.\n\nEndereço: ${SITE.endereco}\n\nJá escolheu a decoração? Se sim, pode me mandar a referência por aqui. Se ainda não, decidimos juntas no estúdio. Até amanhã!`}
        </Mensagem>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <Button href={link} variante="secundario" target="_blank" rel="noopener noreferrer">Salvar na minha agenda</Button>
        <Button onClick={onNovo}>Fazer outro agendamento</Button>
      </div>
    </>
  )
}

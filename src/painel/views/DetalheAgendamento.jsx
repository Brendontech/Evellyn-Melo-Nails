import { useState } from 'react'
import { CalendarBlank, CheckCircle, Clock, WhatsappLogo } from '@phosphor-icons/react'
import { useToast } from '../../components/ui/Toast'
import { SITE } from '../../data/site'
import { brl, dataLonga } from '../../lib/format'
import { usePainel } from '../store'
import { inicial, deChave, linkWhatsApp, STATUS } from '../util'
import { BTN } from '../ui/campos'
import Dialogo from '../ui/Dialogo'

export default function DetalheAgendamento({ id, aoFechar, remarcar }) {
  const p = usePainel()
  const toast = useToast()
  const [confirmaCancelar, setConfirmaCancelar] = useState(false)
  const ag = id ? p.agendamentos.find((a) => a.id === id) : null
  const cliente = ag ? p.clientePorId.get(ag.clienteId) : null
  const proc = ag ? p.procPorId.get(ag.procedimentoId) : null

  const fechar = () => {
    setConfirmaCancelar(false)
    aoFechar()
  }

  const status = (s, msg) => {
    p.despachar({ tipo: 'statusAgendamento', id: ag.id, status: s })
    toast(msg)
    fechar()
  }

  const historico = ag ? p.agendamentos.filter((a) => a.clienteId === ag.clienteId && a.status === 'concluido').length : 0
  const mensagem = ag
    ? `Oi, ${cliente?.nome.split(' ')[0]}! Passando para lembrar do seu horário de ${proc?.nome} em ${dataLonga(deChave(ag.data))}, às ${ag.inicio}. Endereço: ${SITE.endereco}.`
    : ''

  return (
    <Dialogo
      aberto={!!ag}
      aoFechar={fechar}
      titulo={cliente?.nome ?? ''}
      descricao={ag ? `${historico} ${historico === 1 ? 'atendimento concluído' : 'atendimentos concluídos'} com você` : ''}
      rodape={
        ag && ag.status === 'confirmado' ? (
          confirmaCancelar ? (
            <>
              <p className="m-0 w-full text-[0.95rem] text-cream">Cancelar este horário? Ele volta a ficar livre no site.</p>
              <button type="button" className={BTN.perigo} onClick={() => status('cancelado', 'Horário cancelado')}>
                Sim, cancelar
              </button>
              <button type="button" className={BTN.secundario} onClick={() => setConfirmaCancelar(false)}>
                Voltar
              </button>
            </>
          ) : (
            <>
              <button type="button" className={`${BTN.primario} flex-1`} onClick={() => status('concluido', 'Atendimento concluído')}>
                <CheckCircle size={20} aria-hidden="true" /> Concluir
              </button>
              <button type="button" className={`${BTN.secundario} flex-1`} onClick={() => remarcar(ag)}>
                Remarcar
              </button>
              <button type="button" className="min-h-[44px] w-full text-[0.92rem] font-semibold text-[color:var(--erro)] underline-offset-4 hover:underline" onClick={() => setConfirmaCancelar(true)}>
                Cancelar horário
              </button>
            </>
          )
        ) : ag ? (
          <button type="button" className={BTN.secundario} onClick={() => status('confirmado', 'Horário reaberto')}>
            Voltar para confirmado
          </button>
        ) : null
      }
    >
      {ag ? (
        <div className="flex flex-col gap-6">
          <span className={`w-fit rounded-full px-3 py-1 text-[0.82rem] font-semibold ${STATUS[ag.status].selo}`}>
            {STATUS[ag.status].nome} · {ag.origem === 'site' ? 'marcado pelo site' : 'marcado por você'}
          </span>

          <dl className="m-0 grid gap-4">
            <Linha icone={<CalendarBlank size={20} />} rotulo="Dia">
              {inicial(dataLonga(deChave(ag.data)))}
            </Linha>
            <Linha icone={<Clock size={20} />} rotulo="Horário">
              {ag.inicio} às {ag.fim}
            </Linha>
          </dl>

          <div className="rounded-[16px] bg-ink px-5 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold text-cream">{proc?.nome}</span>
              <span className="text-[1.2rem] font-semibold tabular-nums text-gold-light">{brl(ag.valor)}</span>
            </div>
            {ag.obs ? <p className="m-0 mt-2 text-[0.95rem] text-mute">Obs.: {ag.obs}</p> : null}
          </div>

          <div>
            <p className="m-0 text-[0.88rem] font-semibold text-mute">WhatsApp</p>
            <p className="m-0 mt-1 text-[1.05rem] tabular-nums text-cream">{cliente?.telefone}</p>
            <a href={linkWhatsApp(cliente?.telefone ?? '', mensagem)} target="_blank" rel="noreferrer" className={`${BTN.secundario} mt-3 w-full no-underline`}>
              <WhatsappLogo size={20} aria-hidden="true" /> Chamar no WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </Dialogo>
  )
}

function Linha({ icone, rotulo, children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-gold-light" aria-hidden="true">
        {icone}
      </span>
      <div>
        <dt className="text-[0.85rem] text-mute">{rotulo}</dt>
        <dd className="m-0 text-[1.05rem] font-semibold text-cream">{children}</dd>
      </div>
    </div>
  )
}

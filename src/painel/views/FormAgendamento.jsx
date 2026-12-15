import { useMemo, useState } from 'react'
import { Warning } from '@phosphor-icons/react'
import { useToast } from '../../components/ui/Toast'
import { ACRESCIMO_NOTURNO } from '../../data/site'
import { emHorario, emMinutos } from '../../lib/agenda'
import { brl, duracaoTexto, mascaraTelefone } from '../../lib/format'
import { ativos, livresNoDia, usePainel } from '../store'
import { deChave, hojeChave } from '../util'
import { BTN, Campo, Entrada, Selecao } from '../ui/campos'
import Dialogo from '../ui/Dialogo'

/** Novo agendamento feito pela Evellyn (cliente que chamou no WhatsApp, por exemplo) ou remarcação. */
export default function FormAgendamento({ aberto, item, dataInicial, horarioInicial, clienteInicial, aoFechar }) {
  return (
    <Dialogo
      aberto={aberto}
      aoFechar={aoFechar}
      titulo={item ? 'Remarcar horário' : 'Novo agendamento'}
      descricao={item ? 'Escolha o novo dia e horário.' : 'A cliente recebe a confirmação no WhatsApp.'}
      rodape={
        <>
          <button type="submit" form="form-agendamento" className={`${BTN.primario} flex-1`}>
            {item ? 'Salvar novo horário' : 'Agendar'}
          </button>
          <button type="button" className={BTN.secundario} onClick={aoFechar}>
            Cancelar
          </button>
        </>
      }
    >
      <Formulario item={item} dataInicial={dataInicial} horarioInicial={horarioInicial} clienteInicial={clienteInicial} aoFechar={aoFechar} />
    </Dialogo>
  )
}

function Formulario({ item, dataInicial, horarioInicial, clienteInicial, aoFechar }) {
  const p = usePainel()
  const toast = useToast()
  const [clienteId, setClienteId] = useState(item?.clienteId ?? clienteInicial ?? '')
  const [novaNome, setNovaNome] = useState('')
  const [novaTel, setNovaTel] = useState('')
  const [procId, setProcId] = useState(item?.procedimentoId ?? p.procedimentos[0].id)
  const [data, setData] = useState(item?.data ?? (dataInicial && dataInicial >= hojeChave() ? dataInicial : hojeChave()))
  const [horario, setHorario] = useState(item?.inicio ?? horarioInicial ?? '')
  const [outro, setOutro] = useState(false)
  const [obs, setObs] = useState(item?.obs ?? '')
  const [erro, setErro] = useState('')

  const proc = p.procPorId.get(procId)
  const dataObj = deChave(data)
  const livres = useMemo(() => livresNoDia(p, dataObj, proc.duracao, item?.id), [p, data, proc, item]) // eslint-disable-line react-hooks/exhaustive-deps
  const qtdDia = ativos(p.porDia.get(data)).filter((a) => a.id !== item?.id).length
  const noturno = horario && emMinutos(horario) >= emMinutos(ACRESCIMO_NOTURNO.aPartirDe)
  const valor = proc.preco + (noturno ? ACRESCIMO_NOTURNO.valor : 0)
  const fechado = p.config.diasFechados.includes(dataObj.getDay())

  const salvar = (e) => {
    e.preventDefault()
    if (clienteId === '' ) return setErro('Escolha a cliente.')
    if (clienteId === 'nova' && (novaNome.trim().length < 3 || novaTel.replace(/\D/g, '').length < 10))
      return setErro('Preencha o nome e o WhatsApp da nova cliente.')
    if (!horario) return setErro('Escolha o horário.')

    let idCliente = clienteId
    if (clienteId === 'nova') {
      idCliente = `c${Date.now().toString(36)}`
      p.despachar({ tipo: 'salvarCliente', item: { id: idCliente, nome: novaNome.trim(), telefone: novaTel, obs: '' } })
    }
    p.despachar({
      tipo: 'salvarAgendamento',
      item: {
        ...(item ?? { status: 'confirmado', origem: 'manual' }),
        clienteId: idCliente,
        procedimentoId: procId,
        data,
        inicio: horario,
        fim: emHorario(emMinutos(horario) + proc.duracao),
        valor,
        obs,
      },
    })
    toast(item ? 'Horário remarcado. A cliente foi avisada.' : 'Agendado. Confirmação enviada no WhatsApp.')
    aoFechar()
  }

  return (
    <form id="form-agendamento" onSubmit={salvar} className="flex flex-col gap-6" noValidate>
      <Campo rotulo="Cliente" id="ag-cliente">
        <Selecao id="ag-cliente" value={clienteId} onChange={(e) => setClienteId(e.target.value)} disabled={!!item}>
          <option value="">Escolha a cliente</option>
          <option value="nova">+ Nova cliente</option>
          {[...p.clientes]
            .sort((a, b) => a.nome.localeCompare(b.nome))
            .map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
        </Selecao>
      </Campo>

      {clienteId === 'nova' ? (
        <div className="grid gap-4 rounded-[16px] bg-ink p-4">
          <Campo rotulo="Nome" id="ag-nome">
            <Entrada id="ag-nome" value={novaNome} onChange={(e) => setNovaNome(e.target.value)} autoComplete="off" />
          </Campo>
          <Campo rotulo="WhatsApp" id="ag-tel">
            <Entrada id="ag-tel" inputMode="tel" value={novaTel} onChange={(e) => setNovaTel(mascaraTelefone(e.target.value))} placeholder="(34) 9 0000-0000" />
          </Campo>
        </div>
      ) : null}

      <Campo rotulo="Procedimento" id="ag-proc">
        <Selecao id="ag-proc" value={procId} onChange={(e) => { setProcId(e.target.value); setHorario('') }}>
          {p.procedimentos.map((x) => (
            <option key={x.id} value={x.id}>
              {x.nome} · {duracaoTexto(x.duracao)} · {brl(x.preco)}
            </option>
          ))}
        </Selecao>
      </Campo>

      <Campo rotulo="Dia" id="ag-data">
        <Entrada id="ag-data" type="date" value={data} min={hojeChave()} onChange={(e) => { setData(e.target.value || hojeChave()); setHorario('') }} />
      </Campo>

      {qtdDia >= p.config.maxPorDia ? (
        <Aviso>Este dia já tem {qtdDia} atendimentos (seu limite é {p.config.maxPorDia}). Você ainda pode marcar, se quiser.</Aviso>
      ) : null}
      {fechado ? <Aviso>Este dia está marcado como fechado nos seus horários.</Aviso> : null}

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-3 text-[0.92rem] font-semibold text-nude">Horário</legend>
        {outro ? (
          <Entrada id="ag-hora" type="time" step="900" value={horario} onChange={(e) => setHorario(e.target.value)} />
        ) : livres.length ? (
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {livres.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorario(h)}
                aria-pressed={horario === h}
                className={`min-h-[46px] rounded-xl border text-[0.98rem] font-semibold tabular-nums transition-colors ${
                  horario === h ? 'border-gold-light bg-gold-light text-white' : 'border-[#e3dad5] bg-white text-cream hover:border-gold-light/50'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        ) : (
          <p className="m-0 text-mute">Nenhum horário livre para {duracaoTexto(proc.duracao)} neste dia.</p>
        )}
        <button type="button" onClick={() => { setOutro((v) => !v); setHorario('') }} className="mt-3 min-h-[44px] text-[0.92rem] font-semibold text-gold-light underline-offset-4 hover:underline">
          {outro ? 'Ver os horários livres' : 'Marcar em outro horário (encaixe)'}
        </button>
      </fieldset>

      <Campo rotulo="Observação (opcional)" id="ag-obs">
        <Entrada id="ag-obs" value={obs} onChange={(e) => setObs(e.target.value)} placeholder="Ex.: quer decoração elaborada" />
      </Campo>

      <div className="flex items-baseline justify-between rounded-[16px] bg-ink px-5 py-4">
        <span className="text-mute">Valor{noturno ? ' (com acréscimo após 18h)' : ''}</span>
        <span className="text-[1.3rem] font-semibold tabular-nums text-gold-light">{brl(valor)}</span>
      </div>

      {erro ? (
        <p role="alert" className="m-0 font-semibold text-[color:var(--erro)]">
          {erro}
        </p>
      ) : null}
    </form>
  )
}

function Aviso({ children }) {
  return (
    <p className="m-0 flex items-start gap-3 rounded-[14px] bg-[#fbf3e6] px-4 py-3 text-[0.92rem] text-[#7a5a2a]">
      <Warning size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}

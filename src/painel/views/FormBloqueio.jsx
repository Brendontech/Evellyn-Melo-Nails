import { useState } from 'react'
import { useToast } from '../../components/ui/Toast'
import { emMinutos } from '../../lib/agenda'
import { ativos, usePainel } from '../store'
import { hojeChave } from '../util'
import { BTN, Campo, Entrada, Interruptor } from '../ui/campos'
import Dialogo from '../ui/Dialogo'

/** Bloqueia um horário ou o dia inteiro: some do site na hora. */
export default function FormBloqueio({ aberto, dataInicial, aoFechar }) {
  return (
    <Dialogo
      aberto={aberto}
      aoFechar={aoFechar}
      titulo="Bloquear horário"
      descricao="O horário bloqueado deixa de aparecer para as clientes no site."
      rodape={
        <>
          <button type="submit" form="form-bloqueio" className={`${BTN.primario} flex-1`}>
            Bloquear
          </button>
          <button type="button" className={BTN.secundario} onClick={aoFechar}>
            Cancelar
          </button>
        </>
      }
    >
      <Formulario dataInicial={dataInicial} aoFechar={aoFechar} />
    </Dialogo>
  )
}

function Formulario({ dataInicial, aoFechar }) {
  const p = usePainel()
  const toast = useToast()
  const [data, setData] = useState(dataInicial && dataInicial >= hojeChave() ? dataInicial : hojeChave())
  const [diaInteiro, setDiaInteiro] = useState(false)
  const [inicio, setInicio] = useState('12:00')
  const [fim, setFim] = useState('14:00')
  const [motivo, setMotivo] = useState('')
  const [erro, setErro] = useState('')

  const ini = diaInteiro ? '00:00' : inicio
  const fi = diaInteiro ? '23:59' : fim
  const conflitos = ativos(p.porDia.get(data)).filter((a) => emMinutos(a.inicio) < emMinutos(fi) && emMinutos(a.fim) > emMinutos(ini))

  const salvar = (e) => {
    e.preventDefault()
    if (!diaInteiro && emMinutos(fim) <= emMinutos(inicio)) return setErro('O fim precisa ser depois do início.')
    p.despachar({ tipo: 'salvarBloqueio', item: { data, inicio: diaInteiro ? p.config.abertura : inicio, fim: diaInteiro ? '21:00' : fim, motivo: motivo.trim(), diaInteiro } })
    toast(diaInteiro ? 'Dia bloqueado' : 'Horário bloqueado')
    aoFechar()
  }

  return (
    <form id="form-bloqueio" onSubmit={salvar} className="flex flex-col gap-6" noValidate>
      <Campo rotulo="Dia" id="bl-data">
        <Entrada id="bl-data" type="date" value={data} min={hojeChave()} onChange={(e) => setData(e.target.value || hojeChave())} />
      </Campo>
      <div className="border-y border-hair">
        <Interruptor id="bl-dia" ligado={diaInteiro} onChange={setDiaInteiro} rotulo="Dia inteiro" descricao="Folga, viagem, curso, feriado" />
      </div>
      {!diaInteiro ? (
        <div className="grid grid-cols-2 gap-4">
          <Campo rotulo="Das" id="bl-ini">
            <Entrada id="bl-ini" type="time" step="900" value={inicio} onChange={(e) => setInicio(e.target.value)} />
          </Campo>
          <Campo rotulo="Até" id="bl-fim">
            <Entrada id="bl-fim" type="time" step="900" value={fim} onChange={(e) => setFim(e.target.value)} />
          </Campo>
        </div>
      ) : null}
      <Campo rotulo="Motivo (só você vê)" id="bl-motivo">
        <Entrada id="bl-motivo" value={motivo} onChange={(e) => setMotivo(e.target.value)} placeholder="Ex.: médico, compromisso" />
      </Campo>
      {conflitos.length ? (
        <p className="m-0 rounded-xl border border-gold-light/30 bg-gold-light/[0.06] px-4 py-3 text-[0.92rem] text-gold-pale">
          Já existe {conflitos.length === 1 ? '1 cliente marcada' : `${conflitos.length} clientes marcadas`} nesse período. O bloqueio não cancela esses horários: remarque pela agenda, se precisar.
        </p>
      ) : null}
      {erro ? (
        <p role="alert" className="m-0 font-semibold text-[#f0a8a8]">
          {erro}
        </p>
      ) : null}
    </form>
  )
}

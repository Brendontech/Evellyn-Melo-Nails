import Button from '../../../components/ui/Button'
import { hoje, mesmoDia, proximoDiaLivre } from '../../../lib/agenda'
import { DIAS_SEMANA, MESES, pad } from '../../../lib/format'

/**
 * Passo 2: escolher o dia no calendário.
 * Mostra o dia de hoje e um atalho para o primeiro dia com horário livre para o procedimento.
 */
export default function PassoDia({ procedimento, compromissos, onEscolher, onVoltar, irParaCalendario }) {
  const h = hoje()
  const proximo = proximoDiaLivre(procedimento.duracao, compromissos)
  const ehHoje = proximo && mesmoDia(proximo, h)
  const ehAmanha = proximo && mesmoDia(proximo, new Date(h.getFullYear(), h.getMonth(), h.getDate() + 1))
  const rotulo = !proximo ? '' : ehHoje ? 'Ver horários de hoje' : ehAmanha ? 'Ver horários de amanhã' : `Ver ${DIAS_SEMANA[proximo.getDay()]}, ${pad(proximo.getDate())}/${pad(proximo.getMonth() + 1)}`

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="flex flex-col items-center rounded-2xl border border-hair px-6 py-4">
        <span className="text-[0.85rem] font-semibold text-mute">Hoje</span>
        <b className="text-[2.2rem] font-semibold leading-tight text-gold-light">{h.getDate()}</b>
        <span className="text-[0.9rem] capitalize text-mute">{DIAS_SEMANA[h.getDay()]}, {MESES[h.getMonth()]}</span>
      </div>
      <h3 className="m-0 font-serif text-[clamp(1.45rem,3vw,1.8rem)] font-medium tracking-[0.02em]">
        Escolha o <span className="text-gold-light">dia</span>
      </h3>
      <p className="m-0 max-w-[34ch] text-mute">
        Toque em um dia claro no calendário. Só aparecem os dias com tempo livre para {procedimento.nome.toLowerCase()}.
      </p>
      {proximo ? (
        <Button className="w-full max-w-[380px]" onClick={() => onEscolher(proximo)}>{rotulo}</Button>
      ) : (
        <p className="m-0 text-mute">Não há horários livres nos próximos meses.</p>
      )}
      <button type="button" className="btn-secundario min-h-[52px] w-full max-w-[380px] lg:hidden" onClick={irParaCalendario}>
        <span className="btn-texto">Abrir o calendário</span>
      </button>
      <button type="button" className="link-voltar" onClick={onVoltar}>← Trocar o procedimento</button>
    </div>
  )
}

import { ACRESCIMO_NOTURNO } from '../../../data/site'
import { agruparPorPeriodo, hoje, horariosLivres, mesmoDia } from '../../../lib/agenda'
import { brl, MESES } from '../../../lib/format'

/** Passo 3: só os horários em que o procedimento cabe inteiro, separados por período. */
export default function PassoHorario({ data, procedimento, compromissos, onEscolher, onVoltar }) {
  const ehHoje = mesmoDia(data, hoje())
  const grupos = agruparPorPeriodo(horariosLivres(data, procedimento.duracao, compromissos))

  return (
    <>
      <h3 className="mb-1 mt-1 font-serif text-[clamp(1.45rem,3vw,1.8rem)] font-medium leading-snug tracking-[0.02em]">
        Que horas, <span className="text-gold-light">{ehHoje ? 'hoje' : `${data.getDate()} de ${MESES[data.getMonth()]}`}</span>?
      </h3>
      <p className="m-0 mb-5 text-[0.95rem] text-mute">Aparecem só os horários livres para {procedimento.nome.toLowerCase()}.</p>

      {grupos.length === 0 && <p className="text-mute">Este dia não tem mais horários livres. Escolha outro dia no calendário.</p>}

      <div className="flex flex-col gap-5">
        {grupos.map((g) => (
          <div key={g.nome}>
            <h4 className="m-0 mb-2 text-[0.95rem] font-semibold text-nude">
              {g.nome}
              {g.nome === 'Noite' && <span className="font-normal text-mute"> · acréscimo de {brl(ACRESCIMO_NOTURNO.valor)}</span>}
            </h4>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-2.5">
              {g.itens.map((s) => (
                <button
                  key={s.horario}
                  type="button"
                  onClick={() => onEscolher(s.horario)}
                  aria-label={`${s.horario}${s.noturno ? `, com acréscimo de ${brl(ACRESCIMO_NOTURNO.valor)}` : ''}`}
                  className="min-h-[56px] rounded-2xl border border-hair bg-cream/[0.04] text-[1.15rem] font-semibold tabular-nums text-cream transition-all hover:border-gold-light hover:bg-gold-light/10"
                >
                  {s.horario}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="link-voltar" onClick={onVoltar}>← Trocar o dia</button>
    </>
  )
}

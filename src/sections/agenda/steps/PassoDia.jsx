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
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 120 120" className="h-full w-full animate-girar" aria-hidden="true">
          <defs>
            <path id="circulo-hoje" d="M60,60 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
          </defs>
          <text className="fill-gold-light font-caps" style={{ fontSize: 9.6, letterSpacing: 3 }}>
            <textPath href="#circulo-hoje">HOJE · {DIAS_SEMANA[h.getDay()].toUpperCase()} · HOJE · {DIAS_SEMANA[h.getDay()].toUpperCase()} · </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <b className="font-sans text-[2.3rem] font-semibold text-gold-pale">{h.getDate()}</b>
          <span className="mt-1 font-caps text-[0.8rem] uppercase tracking-[0.12em] text-gold">{MESES[h.getMonth()].slice(0, 3)}</span>
        </div>
      </div>
      <h3 className="m-0 font-serif text-[clamp(1.6rem,3.6vw,2.1rem)] font-medium">
        Escolha o <i className="text-nude">dia</i>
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

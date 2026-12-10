import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { useRef } from 'react'
import SeasonScene from '../../components/effects/SeasonScene'
import { MESES_AGENDA, SINAL_PIX } from '../../data/site'
import { temaDoMes } from '../../data/temas'
import { chaveData, diaDisponivel, diasAte, gradeDoMes, hoje, mesmoDia } from '../../lib/agenda'
import { DIAS_CURTOS, MESES, pad } from '../../lib/format'

function Mes({ ano, mes, compromissos, duracao, selecionado, onEscolher }) {
  const tema = temaDoMes(mes)
  const h = hoje()
  return (
    <div className="w-full shrink-0">
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
        {DIAS_CURTOS.map((d) => (
          <div key={d} className="pb-1.5 text-center font-sans text-[0.78rem] font-semibold tracking-[0.04em] text-mute sm:text-[0.82rem]">{d}</div>
        ))}
        {gradeDoMes(ano, mes).map((data, i) => {
          if (!data) return <span key={`v${i}`} aria-hidden="true" />
          const livre = diaDisponivel(data, duracao, compromissos)
          const comemorativa = tema.datas[data.getDate()]
          const sel = mesmoDia(data, selecionado)
          const ehHoje = mesmoDia(data, h)
          return (
            <button
              key={chaveData(data)}
              type="button"
              disabled={!livre}
              onClick={() => onEscolher(data)}
              title={comemorativa}
              aria-pressed={sel}
              aria-label={`${data.getDate()} de ${MESES[mes]}${comemorativa ? `, ${comemorativa}` : ''}${livre ? '' : ', indisponível'}`}
              className={[
                'relative aspect-square rounded-full border text-[1rem] font-medium tabular-nums transition-all duration-300 sm:text-[1.1rem]',
                sel
                  ? 'border-transparent bg-gold-light font-semibold text-ink'
                  : livre
                    ? 'border-lavanda/30 bg-cream/[0.06] text-cream hover:scale-[1.08] hover:border-gold-light hover:shadow-[0_0_22px_-6px_#e3c088]'
                    : 'cursor-not-allowed border-transparent text-mute/30',
                ehHoje && !sel ? 'text-gold-light! ring-1 ring-gold-light/70' : '',
              ].join(' ')}
            >
              {data.getDate()}
              {comemorativa && (
                <span className="absolute right-[10%] top-[6%] h-1.5 w-1.5 rounded-full sm:h-[7px] sm:w-[7px]" style={{ background: tema.cor, }} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function Calendario({ indice, setIndice, compromissos, duracao, selecionado, onEscolher }) {
  const toque = useRef(null)
  const atual = MESES_AGENDA[indice]
  const tema = temaDoMes(atual.mes)
  const ir = (i) => setIndice(Math.max(0, Math.min(MESES_AGENDA.length - 1, i)))
  const faltam = tema.destaque ? diasAte(new Date(atual.ano, atual.mes, tema.destaque.dia)) : null

  return (
    <div className="relative h-full min-w-0 overflow-hidden rounded-2xl border border-hair bg-ink-2">
      {/* Cena do mês */}
      <div className="relative h-[140px] overflow-hidden transition-[background] duration-700 sm:h-[170px]" style={{ background: tema.ceu }}>
        <SeasonScene key={`${atual.mes}-${tema.cena}`} cena={tema.cena} cores={tema.cores} />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-b from-transparent to-ink/80 p-4 sm:px-6 sm:py-5">
          <h3 className="m-0 font-serif text-[clamp(1.6rem,4vw,2.2rem)] font-medium capitalize leading-none tracking-[0.04em] text-cream">{MESES[atual.mes]}</h3>
          {tema.destaque && (
            <div className="text-right text-[0.82rem] leading-snug text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,.6)] sm:text-[0.92rem]">
              <b className="block text-[0.82rem] font-semibold" style={{ color: tema.cor }}>
                {tema.destaque.nome} · {pad(tema.destaque.dia)}/{pad(atual.mes + 1)}
              </b>
              <strong className="text-[1.05rem] font-semibold sm:text-[1.2rem]">
                {faltam > 0 ? `faltam ${faltam} dias` : faltam === 0 ? 'é hoje' : 'já passou'}
              </strong>
              {SINAL_PIX.meses.includes(atual.mes) && <span className="block text-mute">Sinal de {SINAL_PIX.porcentagem}% via PIX</span>}
            </div>
          )}
        </div>
      </div>

      <div className="px-3 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
        {/* Navegação de meses */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <button className="btn-circulo" aria-label="Mês anterior" disabled={indice === 0} onClick={() => ir(indice - 1)}><CaretLeft size={18} /></button>
          <div className="flex gap-1.5 sm:gap-2">
            {MESES_AGENDA.map((m, i) => (
              <button
                key={`${m.ano}-${m.mes}`}
                type="button"
                onClick={() => ir(i)}
                className={`min-h-[40px] rounded-full border px-3.5 text-[0.85rem] font-semibold transition-colors duration-300 sm:px-4 ${
                  i === indice ? 'border-gold-light bg-gold-light text-ink' : 'border-hair text-mute hover:text-cream'
                }`}
              >
                {MESES[m.mes].slice(0, 3).toUpperCase()}
              </button>
            ))}
          </div>
          <button className="btn-circulo" aria-label="Próximo mês" disabled={indice === MESES_AGENDA.length - 1} onClick={() => ir(indice + 1)}><CaretRight size={18} /></button>
        </div>

        {/* Meses lado a lado, troca por swipe */}
        <div
          className="overflow-hidden [touch-action:pan-y]"
          onTouchStart={(e) => (toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
          onTouchEnd={(e) => {
            if (!toque.current) return
            const dx = e.changedTouches[0].clientX - toque.current.x
            const dy = e.changedTouches[0].clientY - toque.current.y
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) ir(indice + (dx < 0 ? 1 : -1))
            toque.current = null
          }}
        >
          <div className="flex transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)]" style={{ transform: `translateX(-${indice * 100}%)` }}>
            {MESES_AGENDA.map((m) => (
              <Mes key={`${m.ano}-${m.mes}`} {...m} compromissos={compromissos} duracao={duracao} selecionado={selecionado} onEscolher={onEscolher} />
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.84rem] text-mute">
          <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full border border-gold-light/30 bg-cream/10" />Dia livre</span>
          <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full bg-gold-light" />Seu dia</span>
          <span className="flex items-center gap-2"><i className="h-3 w-3 rounded-full" style={{ background: tema.cor }} />Data comemorativa</span>
        </div>
        <p className="mb-0 mt-3 text-center text-[0.85rem] text-mute lg:hidden">Deslize o calendário para ver os próximos meses</p>
      </div>
    </div>
  )
}

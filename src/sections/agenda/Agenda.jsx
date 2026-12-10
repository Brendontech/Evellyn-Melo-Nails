import { useCallback, useEffect, useRef, useState } from 'react'
import SectionHeading from '../../components/ui/SectionHeading'
import { PROCEDIMENTOS } from '../../data/procedimentos'
import { MESES_AGENDA } from '../../data/site'
import { temaDoMes } from '../../data/temas'
import { exigeSinal, indiceDoMes, valorTotal } from '../../lib/agenda'
import { rolarPara } from '../../lib/scroll'
import { buscarCompromissos, criarAgendamento } from '../../services/agendaService'
import Calendario from './Calendario'
import PassoConfirmado from './steps/PassoConfirmado'
import PassoDados from './steps/PassoDados'
import PassoDia from './steps/PassoDia'
import PassoHorario from './steps/PassoHorario'
import PassoPix from './steps/PassoPix'
import PassoProcedimento from './steps/PassoProcedimento'
import Progresso from './steps/Progresso'
import Resumo from './steps/Resumo'

/**
 * Caminho da cliente: procedimento → dia → horário → dados → (sinal PIX, se ligado) → confirmado.
 * A duração do procedimento escolhido define quais dias e horários aparecem livres.
 */
const VAZIO = { passo: 'procedimento', procedimentoId: null, data: null, horario: null, nome: '', telefone: '' }
const DURACAO_MINIMA = Math.min(...PROCEDIMENTOS.map((p) => p.duracao))

export default function Agenda() {
  const [indiceMes, setIndiceMes] = useState(0)
  const [compromissos, setCompromissos] = useState(() => new Map())
  const [estado, setEstado] = useState(VAZIO)
  const [enviando, setEnviando] = useState(false)
  const painel = useRef(null)

  useEffect(() => {
    buscarCompromissos().then(setCompromissos)
  }, [])

  // a cor sazonal do site acompanha o mês aberto no calendário
  useEffect(() => {
    document.documentElement.style.setProperty('--season', temaDoMes(MESES_AGENDA[indiceMes].mes).cor)
  }, [indiceMes])

  const atualizar = (parcial) => setEstado((s) => ({ ...s, ...parcial }))
  const rolarPainel = useCallback(() => setTimeout(() => rolarPara(painel.current), 60), [])
  const rolarCalendario = useCallback(() => setTimeout(() => rolarPara('#calendario'), 60), [])

  // botão "Agendar" na lista de procedimentos
  useEffect(() => {
    const fn = (e) => {
      setEstado((s) => ({ ...s, procedimentoId: e.detail, data: null, horario: null, passo: 'dia' }))
      rolarPara('#agenda')
    }
    window.addEventListener('agendar-procedimento', fn)
    return () => window.removeEventListener('agendar-procedimento', fn)
  }, [])

  const procedimento = PROCEDIMENTOS.find((p) => p.id === estado.procedimentoId)
  const valor = valorTotal(procedimento, estado.horario)
  const comSinal = exigeSinal(estado.data)
  const passos = ['procedimento', 'dia', 'horario', 'dados', ...(comSinal ? ['pix'] : [])]
  const NOMES = { procedimento: 'Procedimento', dia: 'Dia', horario: 'Horário', dados: 'Seus dados', pix: 'Sinal PIX' }

  const escolherDia = (data) => {
    setIndiceMes(indiceDoMes(data))
    // sem procedimento ainda: guarda o dia e pede o procedimento primeiro
    setEstado((s) => ({ ...s, data, horario: null, passo: s.procedimentoId ? 'horario' : 'procedimento' }))
    if (window.innerWidth < 1024) rolarPainel()
  }

  const finalizar = async (extra = {}) => {
    setEnviando(true)
    await criarAgendamento({ data: estado.data, horario: estado.horario, procedimentoId: estado.procedimentoId, nome: estado.nome, telefone: estado.telefone, valor, ...extra })
    setEnviando(false)
    atualizar({ ...extra, passo: 'confirmado' })
    rolarPainel()
  }

  let conteudo
  switch (estado.passo) {
    case 'dia':
      conteudo = <PassoDia procedimento={procedimento} compromissos={compromissos} onEscolher={escolherDia} onVoltar={() => atualizar({ passo: 'procedimento' })} irParaCalendario={rolarCalendario} />
      break
    case 'horario':
      conteudo = <PassoHorario data={estado.data} procedimento={procedimento} compromissos={compromissos} onEscolher={(horario) => atualizar({ horario, passo: 'dados' })} onVoltar={() => atualizar({ passo: 'dia', data: null })} />
      break
    case 'dados':
      conteudo = (
        <PassoDados
          nomeInicial={estado.nome}
          telefoneInicial={estado.telefone}
          valor={valor}
          comSinal={comSinal}
          enviando={enviando}
          onVoltar={() => atualizar({ passo: 'horario' })}
          onEnviar={(dados) => {
            if (comSinal) {
              atualizar({ ...dados, passo: 'pix' })
              rolarPainel()
            } else {
              setEstado((s) => ({ ...s, ...dados }))
              finalizar(dados)
            }
          }}
        />
      )
      break
    case 'pix':
      conteudo = <PassoPix procedimento={{ ...procedimento, preco: valor }} enviando={enviando} onPago={() => finalizar({ sinalPago: true })} onVoltar={() => atualizar({ passo: 'dados' })} />
      break
    case 'confirmado':
      conteudo = (
        <PassoConfirmado
          {...estado}
          procedimento={procedimento}
          valor={valor}
          comSinal={comSinal}
          onNovo={() => {
            setEstado(VAZIO)
            rolarPara('#agenda')
          }}
        />
      )
      break
    default:
      conteudo = (
        <PassoProcedimento
          selecionado={estado.procedimentoId}
          onSelecionar={(procedimentoId) => atualizar({ procedimentoId })}
          onContinuar={() => {
            // se a cliente já tinha tocado num dia, vai direto aos horários
            if (estado.data) atualizar({ passo: 'horario' })
            else {
              atualizar({ passo: 'dia' })
              if (window.innerWidth < 1024) rolarCalendario()
            }
          }}
        />
      )
  }

  const indicePasso = passos.indexOf(estado.passo)

  return (
    <section id="agenda" className="relative z-[2] pb-20 lg:pb-32">
      <div className="container-site">
        <SectionHeading rotulo="Agenda online" titulo="Agende o seu" destaque="horário" texto="Escolha o procedimento, o dia e o horário. A confirmação chega no seu WhatsApp." />

        <div className="grid items-start gap-5 lg:grid-cols-[1.05fr_.95fr] lg:gap-7">
          {/* No celular o painel vem primeiro (começa pelo procedimento); no computador fica à direita */}
          <div ref={painel} aria-live="polite" className="order-first min-w-0 scroll-mt-24 rounded-[18px] border border-hair bg-ink-2 px-4 py-6 sm:rounded-[22px] sm:px-7 sm:py-8 lg:order-none lg:col-start-2 lg:row-start-1">
            <div key={estado.passo} className="animate-deslizar">
              {indicePasso >= 0 && <Progresso atual={indicePasso + 1} total={passos.length} nomes={passos.map((p) => NOMES[p])} />}
              {indicePasso >= 1 && <Resumo procedimento={procedimento} data={estado.data} horario={estado.horario} valor={valor} />}
              {conteudo}
            </div>
          </div>

          <div id="calendario" className="min-w-0 scroll-mt-24 lg:col-start-1 lg:row-start-1">
            <Calendario
              indice={indiceMes}
              setIndice={setIndiceMes}
              compromissos={compromissos}
              duracao={procedimento?.duracao ?? DURACAO_MINIMA}
              selecionado={estado.data}
              onEscolher={escolherDia}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

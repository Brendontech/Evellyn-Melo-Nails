import { useMemo, useState } from 'react'
import { CaretRight, MagnifyingGlass, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { useToast } from '../../components/ui/Toast'
import { brl, dataCurta, mascaraTelefone } from '../../lib/format'
import { usePainel } from '../store'
import { deChave, hojeChave, linkWhatsApp, STATUS } from '../util'
import { BTN, Campo, Entrada } from '../ui/campos'
import Dialogo from '../ui/Dialogo'
import FormAgendamento from './FormAgendamento'

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export default function ClientesView() {
  const p = usePainel()
  const [busca, setBusca] = useState('')
  const [aberta, setAberta] = useState(null) // id da cliente | 'nova'
  const [agendarPara, setAgendarPara] = useState(null)

  const lista = useMemo(() => {
    const hoje = hojeChave()
    return p.clientes
      .map((c) => {
        const ags = p.agendamentos.filter((a) => a.clienteId === c.id)
        const feitos = ags.filter((a) => a.status === 'concluido')
        const ultimo = feitos.map((a) => a.data).sort().at(-1)
        const proximo = ags.filter((a) => a.status === 'confirmado' && a.data >= hoje).map((a) => a.data).sort()[0]
        return { ...c, feitos: feitos.length, total: feitos.reduce((s, a) => s + a.valor, 0), ultimo, proximo }
      })
      .filter((c) => !busca || normalizar(c.nome).includes(normalizar(busca)) || c.telefone.replace(/\D/g, '').includes(busca.replace(/\D/g, '') || '#'))
      .sort((a, b) => a.nome.localeCompare(b.nome))
  }, [p, busca])

  return (
    <>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="rotulo m-0">Clientes</p>
          <h1 className="m-0 mt-2 font-serif text-[clamp(1.6rem,3vw,2.1rem)] font-medium tracking-[0.02em]">{p.clientes.length} clientes</h1>
        </div>
        <button type="button" className={BTN.primario} onClick={() => setAberta('nova')}>
          <Plus size={18} weight="bold" aria-hidden="true" /> Nova cliente
        </button>
      </div>

      <div className="relative mt-8 max-w-md">
        <label htmlFor="busca" className="sr-only">
          Buscar cliente
        </label>
        <MagnifyingGlass size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" aria-hidden="true" />
        <input id="busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nome ou telefone" className="p-input pl-12" />
      </div>

      <div className="p-cartao mt-5 overflow-hidden">
        {/* cabeçalho só no computador */}
        <div className="hidden grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.9fr_24px] gap-4 border-b border-hair px-6 py-3 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-mute lg:grid">
          <span>Nome</span>
          <span>WhatsApp</span>
          <span>Atendimentos</span>
          <span>Último</span>
          <span>Total gasto</span>
          <span />
        </div>
        <ul className="m-0 list-none divide-y divide-hair p-0">
          {lista.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setAberta(c.id)}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-4 text-left transition-colors hover:bg-cream/[0.03] lg:grid-cols-[1.6fr_1fr_0.8fr_0.8fr_0.9fr_24px] lg:px-6"
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-cream">{c.nome}</span>
                  <span className="block text-[0.88rem] text-mute lg:hidden">
                    {c.feitos} atendimentos · {c.proximo ? `próximo ${dataCurta(deChave(c.proximo))}` : c.ultimo ? `último ${dataCurta(deChave(c.ultimo))}` : 'sem histórico'}
                  </span>
                  {c.proximo ? <span className="hidden text-[0.85rem] text-gold-light lg:block">Próximo: {dataCurta(deChave(c.proximo))}</span> : null}
                </span>
                <span className="hidden tabular-nums text-mute lg:block">{c.telefone}</span>
                <span className="hidden tabular-nums text-cream lg:block">{c.feitos}</span>
                <span className="hidden tabular-nums text-mute lg:block">{c.ultimo ? dataCurta(deChave(c.ultimo)) : '—'}</span>
                <span className="hidden tabular-nums text-cream lg:block">{brl(c.total)}</span>
                <CaretRight size={18} className="text-mute" aria-hidden="true" />
              </button>
            </li>
          ))}
          {lista.length === 0 ? <li className="px-6 py-8 text-mute">Nenhuma cliente encontrada.</li> : null}
        </ul>
      </div>

      <FichaCliente
        id={aberta}
        aoFechar={() => setAberta(null)}
        agendar={(id) => {
          setAberta(null)
          setAgendarPara(id)
        }}
      />
      <FormAgendamento aberto={!!agendarPara} clienteInicial={agendarPara} aoFechar={() => setAgendarPara(null)} />
    </>
  )
}

function FichaCliente({ id, aoFechar, agendar }) {
  const nova = id === 'nova'
  const p = usePainel()
  const c = nova ? null : p.clientePorId.get(id)
  return (
    <Dialogo
      aberto={!!id}
      aoFechar={aoFechar}
      titulo={nova ? 'Nova cliente' : (c?.nome ?? '')}
      descricao={nova ? 'Cadastre quem marcou com você por fora do site.' : c?.telefone}
      rodape={
        <>
          <button type="submit" form="form-cliente" className={`${BTN.primario} flex-1`}>
            Salvar
          </button>
          {!nova ? (
            <button type="button" className={`${BTN.secundario} flex-1`} onClick={() => agendar(id)}>
              Agendar para ela
            </button>
          ) : null}
        </>
      }
    >
      <Ficha c={c} aoFechar={aoFechar} />
    </Dialogo>
  )
}

function Ficha({ c, aoFechar }) {
  const p = usePainel()
  const toast = useToast()
  const [nome, setNome] = useState(c?.nome ?? '')
  const [tel, setTel] = useState(c?.telefone ?? '')
  const [obs, setObs] = useState(c?.obs ?? '')
  const [erro, setErro] = useState('')
  const historico = c ? p.agendamentos.filter((a) => a.clienteId === c.id).sort((a, b) => (b.data + b.inicio).localeCompare(a.data + a.inicio)) : []

  const salvar = (e) => {
    e.preventDefault()
    if (nome.trim().length < 3 || tel.replace(/\D/g, '').length < 10) return setErro('Preencha o nome e o WhatsApp.')
    p.despachar({ tipo: 'salvarCliente', item: { id: c?.id ?? `c${Date.now().toString(36)}`, nome: nome.trim(), telefone: tel, obs } })
    toast('Cliente salva')
    aoFechar()
  }

  return (
    <div className="flex flex-col gap-8">
      <form id="form-cliente" onSubmit={salvar} className="flex flex-col gap-5" noValidate>
        <Campo rotulo="Nome" id="cl-nome">
          <Entrada id="cl-nome" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="off" />
        </Campo>
        <Campo rotulo="WhatsApp" id="cl-tel">
          <Entrada id="cl-tel" inputMode="tel" value={tel} onChange={(e) => setTel(mascaraTelefone(e.target.value))} placeholder="(34) 9 0000-0000" />
        </Campo>
        <Campo rotulo="Anotações (só você vê)" id="cl-obs" ajuda="Formato preferido, cor, cuidados, alergias a produtos...">
          <textarea id="cl-obs" value={obs} onChange={(e) => setObs(e.target.value)} rows={3} className="p-input py-3" />
        </Campo>
        {erro ? (
          <p role="alert" className="m-0 font-semibold text-[#f0a8a8]">
            {erro}
          </p>
        ) : null}
      </form>

      {c ? (
        <>
          <a href={linkWhatsApp(c.telefone)} target="_blank" rel="noreferrer" className={`${BTN.secundario} no-underline`}>
            <WhatsappLogo size={20} aria-hidden="true" /> Chamar no WhatsApp
          </a>
          <section>
            <h3 className="m-0 text-[1rem] font-semibold text-cream">Histórico</h3>
            {historico.length === 0 ? (
              <p className="m-0 mt-3 text-mute">Ainda sem atendimentos.</p>
            ) : (
              <ul className="m-0 mt-3 list-none divide-y divide-hair p-0">
                {historico.map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                    <span className="min-w-0">
                      <span className="block text-[0.85rem] tabular-nums text-mute">
                        {dataCurta(deChave(a.data))}/{a.data.slice(2, 4)} · {a.inicio}
                      </span>
                      <span className="block truncate text-cream">{p.procPorId.get(a.procedimentoId)?.nome}</span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <span className="tabular-nums text-cream">{brl(a.valor)}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[0.72rem] font-semibold ${STATUS[a.status].selo}`}>{STATUS[a.status].nome}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      ) : null}
    </div>
  )
}

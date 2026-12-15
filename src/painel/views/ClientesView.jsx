import { useMemo, useState } from 'react'
import { CaretRight, MagnifyingGlass, Plus, WhatsappLogo } from '@phosphor-icons/react'
import { useToast } from '../../components/ui/Toast'
import { brl, dataCurta, mascaraTelefone } from '../../lib/format'
import { usePainel } from '../store'
import { deChave, hojeChave, iniciais, linkWhatsApp, STATUS } from '../util'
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

  const grupos = useMemo(() => {
    const m = new Map()
    for (const c of lista) {
      const l = normalizar(c.nome)[0].toUpperCase()
      if (!m.has(l)) m.set(l, [])
      m.get(l).push(c)
    }
    return [...m.entries()]
  }, [lista])

  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="m-0 text-[0.92rem] text-mute">{p.clientes.length} cadastradas</p>
          <h1 className="p-titulo mt-1">Clientes</h1>
        </div>
        <button type="button" className="btn-primario min-h-[46px]! px-4 sm:px-5" onClick={() => setAberta('nova')}>
          <Plus size={18} weight="bold" aria-hidden="true" /> Nova
        </button>
      </div>

      <div className="relative mt-5">
        <label htmlFor="busca" className="sr-only">
          Buscar cliente
        </label>
        <MagnifyingGlass size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mute" aria-hidden="true" />
        <input id="busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nome ou telefone" className="p-input pl-12" />
      </div>

      {lista.length === 0 ? <p className="mt-8 text-center text-mute">Nenhuma cliente encontrada.</p> : null}

      <div className="mt-5 flex flex-col gap-5">
        {grupos.map(([letra, itens]) => (
          <section key={letra} className="entra">
            <h2 className="m-0 mb-2 px-1 text-[0.8rem] font-bold text-mute">{letra}</h2>
            <ul className="p-cartao m-0 list-none divide-y divide-hair overflow-hidden p-0">
              {itens.map((c) => (
                <li key={c.id}>
                  <button type="button" onClick={() => setAberta(c.id)} className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-ink sm:px-5">
                    <span className="p-avatar h-11 w-11 text-[0.88rem]" aria-hidden="true">
                      {iniciais(c.nome)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-cream">{c.nome}</span>
                      <span className="block truncate text-[0.86rem] text-mute">
                        {c.proximo ? (
                          <span className="font-semibold text-gold-light">Próximo {dataCurta(deChave(c.proximo))}</span>
                        ) : c.ultimo ? (
                          `Última vez ${dataCurta(deChave(c.ultimo))}`
                        ) : (
                          'Sem atendimentos'
                        )}
                        {c.feitos ? ` · ${c.feitos} ${c.feitos === 1 ? 'visita' : 'visitas'}` : ''}
                      </span>
                    </span>
                    <span className="hidden text-right sm:block">
                      <span className="block font-bold tabular-nums text-cream">{brl(c.total).replace(',00', '')}</span>
                      <span className="block text-[0.78rem] text-mute">total</span>
                    </span>
                    <CaretRight size={18} className="shrink-0 text-mute" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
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
          <p role="alert" className="m-0 font-semibold text-[color:var(--erro)]">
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

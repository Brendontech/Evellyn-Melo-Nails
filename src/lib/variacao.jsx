import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { IconContext } from '@phosphor-icons/react'
import { ICONES, LOGOS, PADRAO, TEMAS } from '../data/variacoes'

const CHAVE = 'universe-variacao-v1'
const OPCOES = { tema: TEMAS, logo: LOGOS, icones: ICONES }

/** Lê ?tema=&logo=&icones= do link (prioridade) ou a última escolha salva no navegador. */
function inicial() {
  let salvo = {}
  try {
    salvo = JSON.parse(localStorage.getItem(CHAVE) || '{}')
  } catch {
    /* sem armazenamento */
  }
  const url = new URLSearchParams(window.location.search)
  const v = { ...PADRAO }
  for (const k of Object.keys(OPCOES)) {
    const valor = url.get(k) ?? salvo[k]
    if (OPCOES[k].some((o) => o.id === valor)) v[k] = valor
  }
  return v
}

const PESO = { fino: 'thin', leve: 'light', duotone: 'duotone', anel: 'fill' }

const Ctx = createContext({ ...PADRAO, mudar: () => {} })

export function VariacaoProvider({ children }) {
  const [v, setV] = useState(inicial)

  useEffect(() => {
    const raiz = document.documentElement
    raiz.dataset.tema = v.tema
    raiz.style.removeProperty('background')
    raiz.style.removeProperty('color')
    raiz.dataset.icones = v.icones
    try {
      localStorage.setItem(CHAVE, JSON.stringify(v))
    } catch {
      /* sem armazenamento */
    }
    // mantém o link atualizado para poder mandar a combinação para a cliente
    const url = new URL(window.location.href)
    for (const [k, valor] of Object.entries(v)) url.searchParams.set(k, valor)
    window.history.replaceState(null, '', url)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', getComputedStyle(raiz).getPropertyValue('--color-ink').trim())
  }, [v])

  const mudar = useCallback((k, valor) => setV((x) => ({ ...x, [k]: valor })), [])
  const valor = useMemo(() => ({ ...v, mudar }), [v, mudar])

  return (
    <Ctx.Provider value={valor}>
      <IconContext.Provider value={{ weight: PESO[v.icones] }}>{children}</IconContext.Provider>
    </Ctx.Provider>
  )
}

export const useVariacao = () => useContext(Ctx)

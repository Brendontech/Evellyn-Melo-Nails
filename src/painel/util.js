import { chaveData } from '../lib/agenda'
import { DIAS_SEMANA, MESES } from '../lib/format'

export const deChave = (k) => {
  const [a, m, d] = k.split('-').map(Number)
  return new Date(a, m - 1, d)
}

export const somarDias = (data, n) => {
  const d = new Date(data)
  d.setDate(d.getDate() + n)
  return d
}

// semana de segunda a domingo
export const inicioDaSemana = (data) => somarDias(data, -((data.getDay() + 6) % 7))

export const diasDaSemana = (data) => Array.from({ length: 7 }, (_, i) => somarDias(inicioDaSemana(data), i))

export const hojeChave = () => chaveData(new Date())

export const tituloData = (modo, data) => {
  if (modo === 'dia') return inicial(`${DIAS_SEMANA[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}`)
  if (modo === 'semana') {
    const [i, f] = [inicioDaSemana(data), somarDias(inicioDaSemana(data), 6)]
    return i.getMonth() === f.getMonth()
      ? `${i.getDate()} a ${f.getDate()} de ${MESES[f.getMonth()]}`
      : `${i.getDate()} de ${MESES[i.getMonth()]} a ${f.getDate()} de ${MESES[f.getMonth()]}`
  }
  return inicial(`${MESES[data.getMonth()]} de ${data.getFullYear()}`)
}

export const linkWhatsApp = (telefone, texto = '') =>
  `https://wa.me/55${telefone.replace(/\D/g, '')}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`

export const STATUS = {
  confirmado: { nome: 'Confirmado', barra: 'bg-gold-light', selo: 'bg-[#efe7f1] text-gold-light', bloco: 'border-gold-light bg-[#f3ecf5]' },
  concluido: { nome: 'Concluído', barra: 'bg-[#6f9a80]', selo: 'bg-[#e7f1eb] text-[#3e6a51]', bloco: 'border-[#6f9a80] bg-[#edf5f0]' },
  cancelado: { nome: 'Cancelado', barra: 'bg-[#c9c0c4]', selo: 'bg-ink-3 text-mute', bloco: 'border-[#c9c0c4] bg-ink-3 opacity-70' },
}

export const inicial = (t) => (t ? t[0].toUpperCase() + t.slice(1) : t)

export const saudacao = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export const iniciais = (nome = '') =>
  nome
    .trim()
    .split(/\s+/)
    .filter((_, i, l) => i === 0 || i === l.length - 1)
    .map((p) => p[0]?.toUpperCase())
    .join('')

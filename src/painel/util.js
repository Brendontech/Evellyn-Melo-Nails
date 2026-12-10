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
  confirmado: { nome: 'Confirmado', bloco: 'border-gold-light bg-gold-light/[0.13]', selo: 'bg-gold-light/15 text-gold-light' },
  concluido: { nome: 'Concluído', bloco: 'border-lavanda bg-lavanda/[0.16]', selo: 'bg-lavanda/20 text-nude' },
  cancelado: { nome: 'Cancelado', bloco: 'border-mute/40 bg-cream/[0.03] opacity-60', selo: 'bg-cream/10 text-mute' },
}

export const inicial = (t) => (t ? t[0].toUpperCase() + t.slice(1) : t)

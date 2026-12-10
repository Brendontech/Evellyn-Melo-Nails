/**
 * Dados de exemplo do painel (MODO DEMONSTRAÇÃO).
 *
 * Em produção estes dados vêm do backend:
 *   GET  /api/painel/agendamentos?inicio&fim   (banco + Google Agenda)
 *   GET  /api/painel/clientes
 *   POST /api/painel/agendamentos              (cria no banco e no Google Agenda, envia WhatsApp)
 *   PATCH /api/painel/agendamentos/:id         (remarcar, concluir, cancelar)
 *   POST /api/painel/bloqueios
 *   PUT  /api/painel/configuracoes             (preços e horários)
 */
import { AGENDA } from '../data/site'
import { ADICIONAIS, PROCEDIMENTOS } from '../data/procedimentos'
import { chaveData, emHorario, emMinutos } from '../lib/agenda'

const NOMES = [
  'Ana Clara Souza', 'Bianca Ferreira', 'Camila Rocha', 'Daniela Martins', 'Eduarda Lima', 'Fernanda Alves',
  'Gabriela Nunes', 'Helena Duarte', 'Isabela Castro', 'Juliana Prado', 'Larissa Mendes', 'Mariana Teixeira',
  'Natália Ribeiro', 'Patrícia Gomes', 'Rafaela Barbosa', 'Sabrina Moreira', 'Thaís Cardoso', 'Vitória Pires',
]

// número pseudoaleatório fixo (o exemplo é sempre o mesmo)
function gerador(seed) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const configPadrao = () => ({
  abertura: AGENDA.abertura,
  ultimoInicio: AGENDA.ultimoInicio,
  intervalo: AGENDA.intervaloEntreAtendimentos,
  maxPorDia: AGENDA.maxAtendimentosPorDia,
  almocoInicio: AGENDA.almoco.inicio,
  almocoFim: AGENDA.almoco.fim,
  diasFechados: [...AGENDA.diasFechados],
  lembreteDiaAnterior: true,
  confirmacaoAutomatica: true,
})

export function dadosDeExemplo() {
  const rnd = gerador(2026)
  const clientes = NOMES.map((nome, i) => ({
    id: `c${i + 1}`,
    nome,
    telefone: `(34) 9 9${String(100 + i * 37).padStart(3, '0')}-${String(1000 + i * 271).slice(0, 4)}`,
    obs: i % 5 === 0 ? 'Prefere formato amendoado' : '',
  }))

  const agendamentos = []
  const bloqueios = []
  const base = new Date()
  base.setHours(0, 0, 0, 0)
  const inicios = ['07:30', '09:30', '13:30', '15:30', '17:30', '19:00']
  let n = 1

  for (let d = -50; d <= 35; d++) {
    const data = new Date(base)
    data.setDate(base.getDate() + d)
    if (data.getDay() === 0) continue
    const chave = chaveData(data)
    if (d > 0 && rnd() < 0.06) {
      bloqueios.push({ id: `b${n++}`, data: chave, inicio: '07:00', fim: '21:00', motivo: 'Folga', diaInteiro: true })
      continue
    }
    const qtd = d > 14 ? Math.floor(rnd() * 3) : 2 + Math.floor(rnd() * 3)
    const usados = new Set()
    for (let k = 0; k < qtd; k++) {
      const ini = inicios[Math.floor(rnd() * inicios.length)]
      if (usados.has(ini)) continue
      usados.add(ini)
      const proc = PROCEDIMENTOS[Math.floor(rnd() * PROCEDIMENTOS.length)]
      const cliente = clientes[Math.floor(rnd() * clientes.length)]
      const passado = d < 0 || (d === 0 && emMinutos(ini) < new Date().getHours() * 60)
      const noturno = emMinutos(ini) >= 18 * 60
      agendamentos.push({
        id: `a${n++}`,
        clienteId: cliente.id,
        procedimentoId: proc.id,
        data: chave,
        inicio: ini,
        fim: emHorario(emMinutos(ini) + proc.duracao),
        valor: proc.preco + (noturno ? 10 : 0),
        status: passado ? (rnd() < 0.08 ? 'cancelado' : 'concluido') : 'confirmado',
        origem: rnd() < 0.75 ? 'site' : 'manual',
        obs: rnd() < 0.15 ? 'Quer decoração elaborada' : '',
      })
    }
    if (d >= 0 && d < 10 && rnd() < 0.2) {
      bloqueios.push({ id: `b${n++}`, data: chave, inicio: '11:00', fim: '12:00', motivo: 'Compromisso pessoal', diaInteiro: false })
    }
  }

  return {
    clientes,
    agendamentos,
    bloqueios,
    procedimentos: PROCEDIMENTOS.map(({ id, nome, duracao, preco }) => ({ id, nome, duracao, preco })),
    adicionais: ADICIONAIS.map((a, i) => ({ id: `ad${i}`, ...a })),
    config: configPadrao(),
  }
}

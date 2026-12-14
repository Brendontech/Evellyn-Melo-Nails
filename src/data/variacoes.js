/**
 * Variações para a cliente escolher (só na prévia).
 * As cores, fontes e espaçamentos de cada tema ficam em src/styles/temas.css.
 */

export const TEMAS = [
  {
    id: 'ameixa',
    nome: 'Ameixa',
    descricao: 'O quadro da cliente: ameixa, lavanda e dourado metálico',
    amostras: ['#211923', '#A99AAF', '#DED4D0', '#d9ad84'],
  },
  {
    id: 'marfim',
    nome: 'Marfim',
    descricao: 'Fundo claro, ameixa no texto, ar de revista',
    amostras: ['#F4F0EC', '#211923', '#A99B89', '#5a3a62'],
  },
  {
    id: 'lavanda',
    nome: 'Lavanda',
    descricao: 'Lavanda acinzentada e nude frio, suave',
    amostras: ['#ECE6EE', '#A99AAF', '#DED4D0', '#6e5579'],
  },
  {
    id: 'noite',
    nome: 'Noite',
    descricao: 'Quase preto com champanhe fosco, bem sóbrio',
    amostras: ['#121012', '#2a2529', '#A99B89', '#d6c6b0'],
  },
]

export const LOGOS = [
  { id: 'atual', nome: 'Monograma atual', descricao: 'O UN do logo original dela' },
  { id: 'laco', nome: 'Laço', descricao: 'U e N entrelaçados por uma fita' },
  { id: 'selo', nome: 'Selo', descricao: 'Monograma dentro de um anel fino' },
  { id: 'orbita', nome: 'Órbita', descricao: 'Estrela e órbita: o "universe" do nome' },
]

export const ICONES = [
  { id: 'fino', nome: 'Traço fino', descricao: 'Linha bem fina' },
  { id: 'leve', nome: 'Delicado', descricao: 'Outros desenhos, traço leve' },
  { id: 'duotone', nome: 'Duas cores', descricao: 'Traço com preenchimento suave' },
  { id: 'anel', nome: 'Em anel', descricao: 'Ícone cheio dentro de um círculo' },
]

export const PADRAO = { tema: 'ameixa', logo: 'atual', icones: 'fino' }

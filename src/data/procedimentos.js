// Tabela de procedimentos (do maior para o menor valor), adicionais e políticas.
// duracao em minutos.

const INCLUSO_PADRAO = ['Decoração simples', 'Cuidados com a cutícula']

export const PROCEDIMENTOS = [
  {
    id: 'alongamento',
    nome: 'Alongamento no molde',
    descricao: 'Aplicação do gel sobre molde para alongar a unha com formato e espessura sob medida.',
    inclui: ['Preparação e modelagem no molde', ...INCLUSO_PADRAO],
    duracao: 120,
    preco: 150,
  },
  {
    id: 'manutencao-alongamento',
    nome: 'Manutenção do alongamento',
    descricao: 'Preenchimento do crescimento, ajuste do formato e nova esmaltação.',
    inclui: ['Reposição do gel no crescimento', ...INCLUSO_PADRAO],
    duracao: 90,
    preco: 110,
  },
  {
    id: 'banho-gel',
    nome: 'Banho em gel',
    descricao: 'Camada de gel sobre a unha natural para deixá-la mais forte e resistente, sem alongar.',
    inclui: ['Fortalecimento da unha natural', ...INCLUSO_PADRAO],
    duracao: 90,
    preco: 100,
  },
  {
    id: 'manutencao-banho',
    nome: 'Manutenção do banho em gel',
    descricao: 'Reposição do gel no crescimento e nova finalização.',
    inclui: ['Reposição do gel no crescimento', ...INCLUSO_PADRAO],
    duracao: 90,
    preco: 90,
  },
  {
    id: 'esmaltacao',
    nome: 'Esmaltação em gel',
    descricao: 'Esmaltação com acabamento em gel, brilho e maior durabilidade.',
    inclui: INCLUSO_PADRAO,
    duracao: 60,
    preco: 70,
  },
]

export const ADICIONAIS = [
  { nome: 'Remoção', preco: 50 },
  { nome: 'Decoração elaborada', preco: 20 },
  { nome: 'Decoração muito elaborada', preco: 30 },
  { nome: 'Unha que cai (por unha)', preco: 10 },
  { nome: 'Atendimento a partir das 18h', preco: 10 },
]

export const AVISOS = [
  'Todos os procedimentos incluem decoração simples e cuidados com a cutícula.',
  'Decorações mais elaboradas têm valor adicional e podem precisar de mais tempo.',
  'Manutenção: até 30 dias da aplicação é cobrado o valor da manutenção. Depois de 30 dias, é considerado o valor de uma nova aplicação.',
]

// Faixa de diferenciais logo abaixo do início.
export const DIFERENCIAIS = [
  { icone: 'diamante', titulo: 'Técnica e qualidade' },
  { icone: 'flor', titulo: 'Durabilidade superior' },
  { icone: 'coracao', titulo: 'Cuidado e saúde da unha' },
  { icone: 'agenda', titulo: 'Agendamento online' },
  { icone: 'coroa', titulo: 'Atendimento personalizado' },
]

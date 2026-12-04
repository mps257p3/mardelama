export const CATEGORIAS_BIB = ['Forno', 'Técnicas de modelagem', 'Esmaltes', 'Química cerâmica', 'Tipos de argila', 'Técnicas de decoração', 'Processos de queima', 'Curvas de temperatura', 'Defeitos cerâmicos', 'Segurança no ateliê', 'Conservação e armazenamento', 'Técnicas de aplicação', 'Testes de esmalte', 'História da arte', 'Artistas', 'Raku', 'Livros', 'Artigos', 'Vídeos', 'Documentos PDF'] as const
export const FORMATOS = [
  { v: 'texto', l: 'Texto próprio' }, { v: 'link', l: 'Link' }, { v: 'arquivo', l: 'Arquivo / PDF' },
  { v: 'livro', l: 'Livro' }, { v: 'artigo', l: 'Artigo' }, { v: 'video', l: 'Vídeo' },
] as const

const commons = (arquivo: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=1400`

export interface Atalho { to: string; nome: string; desc: string }
export interface SecaoBib {
  slug: string
  nome: string
  desc: string
  /** categorias antigas da biblioteca reunidas nesta seção */
  cats: string[]
  /** capa padrão: foto real da categoria (local ou de acervo aberto); o Marcelo pode trocar pela dele */
  capa: string
  reserva?: string
  credito?: string
  /** colunas que o card ocupa no computador (grade de 6) */
  span?: number
  /** partes do ateliê que pertencem a esta seção */
  atalhos: Atalho[]
  /** nome curto de cada categoria quando ela vira tema (chip) dentro da seção */
  temas?: Record<string, string>
  /** aviso fixo no topo da seção e dos seus conteúdos */
  aviso?: string
}

/** As seções da Biblioteca, na ordem do feed. Cada categoria antiga entra em exatamente uma seção. */
export const SECOES: SecaoBib[] = [
  {
    slug: 'artistas', span: 4, nome: 'Estudos de artistas', desc: 'Estudos sobre artistas, obras e linguagens que ampliam as possibilidades da cerâmica.',
    cats: ['Artistas'], capa: 'https://iwasakiryuji.com/wp-content/uploads/2023/08/ig1601_00.jpg', reserva: '/areas/referencias.jpg', credito: 'Ryuji Iwasaki, site oficial',
    atalhos: [{ to: '/biblioteca/colecoes', nome: 'Coleções pessoais', desc: 'Artistas e obras por tema' }],
  },
  {
    // só textos: esmaltes, fórmulas e testes ficam na Esmaltaria (Home), sem atalho repetido aqui
    slug: 'esmaltes', span: 2, nome: 'Estudos de esmaltes', desc: 'Estudos práticos com testes: método, cálculos e resultados de esmaltes.',
    cats: ['Esmaltes'], capa: commons('Ceramics glaze crazing.jpg'), reserva: '/areas/esmaltes.jpg', credito: 'Wikimedia Commons',
    atalhos: [],
  },
  {
    // pasta central dos protocolos e guias, organizada por tema (cada categoria vira um tema)
    slug: 'tecnicas', span: 2, nome: 'Técnicas', desc: 'Guias e protocolos por tema: aplicação e reserva, decoração, modelagem, queima e testes de esmalte.',
    cats: ['Técnicas de aplicação', 'Técnicas de decoração', 'Técnicas de modelagem', 'Processos de queima', 'Curvas de temperatura', 'Forno', 'Defeitos cerâmicos', 'Testes de esmalte'],
    temas: {
      'Técnicas de aplicação': 'Aplicação e reserva', 'Técnicas de decoração': 'Decoração', 'Técnicas de modelagem': 'Modelagem',
      'Processos de queima': 'Queima', 'Curvas de temperatura': 'Curvas de queima', 'Forno': 'Forno', 'Defeitos cerâmicos': 'Defeitos', 'Testes de esmalte': 'Testes de esmalte',
    },
    capa: commons('Making pottery (Unsplash).jpg'), reserva: '/areas/caderno.jpg', credito: 'Unsplash · Wikimedia Commons',
    atalhos: [{ to: '/curvas', nome: 'Curvas de queima', desc: 'Programações do forno' }],
  },
  {
    slug: 'materiais', span: 2, nome: 'Materiais', desc: 'Argilas, óxidos, fundentes e suas propriedades.',
    cats: ['Tipos de argila', 'Química cerâmica', 'Segurança no ateliê', 'Conservação e armazenamento'], capa: '/areas/materiais.jpg',
    atalhos: [
      { to: '/materiais', nome: 'Matérias-primas', desc: 'Fichas de cada material' },
      { to: '/compras', nome: 'Compras', desc: 'Lista e fornecedores' },
    ],
  },
  {
    slug: 'raku', span: 2, nome: 'Raku', desc: 'Queima rápida, choque térmico, fumaça e reduções pós-queima.',
    cats: ['Raku'], capa: commons('Western-raku-vase.jpg'), reserva: '/areas/esmaltes.jpg', credito: 'Wikimedia Commons',
    aviso: 'Conteúdo de estudo, não protocolo operacional validado; faixas indicativas; operações a quente exigem treinamento e instalação adequada.',
    atalhos: [{ to: '/curvas', nome: 'Curvas de queima', desc: 'Programações do forno' }],
  },
  {
    // só textos: imagens, Descobrir e Painéis ficam em Referências (Home), sem atalho repetido aqui
    slug: 'referencias', span: 3, nome: 'História da arte', desc: 'Textos e anotações sobre movimentos, períodos e tradições.',
    cats: ['História da arte'], capa: '/areas/referencias.jpg',
    atalhos: [],
  },
  {
    slug: 'leituras', span: 3, nome: 'Leituras', desc: 'Livros, artigos, vídeos e documentos guardados para estudo.',
    cats: ['Livros', 'Artigos', 'Vídeos', 'Documentos PDF'], capa: '/areas/biblioteca.jpg', atalhos: [],
  },
  {
    slug: 'glossario', span: 3, nome: 'Glossário', desc: 'Termos de esmaltes, fornos, formas e tradições, explicados em poucas linhas.',
    cats: [], capa: '/areas/caderno.jpg', atalhos: [],
  },
  {
    slug: 'agenda', span: 3, nome: 'Agenda', desc: 'Exposições de cerâmica em cartaz e por vir na cidade de São Paulo.',
    cats: [], capa: '/areas/referencias.jpg', atalhos: [],
  },
]

/** Seções com página própria (não são listas de conteúdos). */
export const SECOES_PROPRIAS = new Set(['artistas', 'glossario', 'agenda'])

export const secaoPorSlug = (slug?: string) => SECOES.find((s) => s.slug === slug)
/** Seção de um conteúdo; categorias que não estão em nenhuma seção caem em Leituras (nada se perde). */
export function secaoDaCategoria(cat: string): SecaoBib {
  return SECOES.find((s) => s.cats.includes(cat)) ?? SECOES[SECOES.length - 1]
}

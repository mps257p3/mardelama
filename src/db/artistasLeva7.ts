import type { Artista, Obra, Processo, Fonte, FalaArtista } from './schema'

/**
 * Sétima leva (pedido de 01/12/2026, a partir de um post do @luna_zorro marcando @sunshinethackerstudio): Sunshine Thacker.
 * O print serviu só de pista: as fotos vêm do site oficial (sunshinethacker.com e groovitational.sunshinethacker.com),
 * e os dados, do site e das matérias de Dwell, Business of Home, Luxe e Sight Unseen. Fontes conferidas em 01/12/2026.
 */
const v = (tema: string, texto: string, fonte?: string): Processo => ({ tema, texto, certeza: 'verificado', fonte })
const leitura = (tema: string, texto: string): Processo => ({ tema, texto, certeza: 'interpretacao' })
const f = (titulo: string, url?: string, tipo?: string, ano?: string): Fonte => ({ titulo, url, tipo, ano })
const fala = (texto: string, original: string, fonte: string, veiculo: string): FalaArtista => ({ texto, original, fonte, veiculo })

type A = Omit<Artista, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'revisadoEm' | 'relacionados'> & { relacionados?: string[] }
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }
const vazio = { tecnicas: [], materiais: [], esmaltes: [], queimas: [], esteticas: [], tiposObra: [], tags: [], publicacoes: [], fontes: [], estudar: [], processos: [], caracteristicas: [] }

const ST = 'https://sunshinethacker.com/'
const ST_UP = 'https://sunshinethacker.com/wp-content/uploads/2026/03'
const ST_G = 'https://groovitational.sunshinethacker.com/'
const ST_GUP = 'https://groovitational.sunshinethacker.com/wp-content/uploads/2026/01'
const ST_DWELL = 'https://www.dwell.com/article/dwell-24-sunshine-thacker-gearhead-side-table-carpe-seatem-6e140399'
const ST_BOH = 'https://businessofhome.com/articles/why-this-san-antonio-artist-left-commercial-real-estate-to-make-ceramic-furniture'
const ST_LUXE = 'https://luxesource.com/architecture-design/sunshine-thacker-ceramicist/'
const ST_SU = 'https://www.sightunseen.com/designers/sunshine-thacker/'

export const ARTISTAS_LEVA7: [string, A][] = [
  ['art-sunshinethacker', {
    ...vazio,
    nome: 'Sunshine Thacker', pais: ['Estados Unidos'], atuacao: 'Hudson Valley, Nova York (antes, San Antonio, Texas)', nascimento: 'Não informado (natural da Califórnia, segundo a Luxe)',
    especialidade: 'Murais de azulejo feitos à mão, móveis e luminárias de cerâmica, lareiras e outras peças de arquitetura',
    linguagem: 'Cerâmica em escala de arquitetura: paredes inteiras de azulejos pintados e em relevo, com bichos, plantas e paisagens, e móveis e luminárias feitos de tubos e rolos de barro. Cores fortes, humor e referências que vão da Era Espacial à arte rupestre.',
    bio: 'Artista e designer autodidata, estudou arquitetura na Texas A&M e passou cerca de uma década numa incorporadora imobiliária em San Antonio antes de voltar ao barro, que era sua paixão desde o colégio (Business of Home, Sight Unseen). Abriu o próprio ateliê em 2019 e fez a primeira coleção de assentos, mesas laterais, vasos e luminárias de cerâmica (Luxe, Dwell). Entrou na lista "American Design Hot List" da Sight Unseen em 2021.\n\nEm 2022 lançou a coleção Groovitational na Love House, em Nova York: móveis estofados que ampliam as formas tubulares da cerâmica dela, ao lado de luminárias e mesas de barro com rolos e "serpentes" inspiradas na Medusa. Hoje vive no Hudson Valley, em Nova York, e o site destaca murais de azulejo, móveis de cerâmica e peças de arquitetura feitos sob encomenda, sempre peça única (site oficial).',
    caracteristicas: ['Murais de azulejo em parede inteira', 'Relevo entalhado e pintura no azulejo', 'Móveis e luminárias de tubos e rolos de barro', 'Peças únicas sob encomenda', 'Cores fortes e humor'],
    afinidade: 'A cerâmica que sai da prateleira e vira parede, móvel e casa, com a mesma liberdade de desenho de uma peça pequena.',
    analise: {
      formas: 'Painéis de azulejo que cobrem a parede do chão ao teto; nos móveis, cilindros alongados e repetidos, rolos e esferas.',
      texturas: 'Relevo entalhado no azulejo, rolos de barro sobrepostos e "serpentes" que se enroscam nas peças.',
      paleta: 'Vermelho-sangue, azul-marinho, verde-musgo e branco; cobalto fosco e xadrez preto e branco nas peças da primeira coleção.',
      composicao: 'Cenas contínuas que atravessam o painel inteiro (galhos, aves, raposas), como um papel de parede de cerâmica.',
      reconhecivel: 'Uma sala inteira revestida de azulejos pintados à mão, com bichos e plantas, ou um móvel feito de tubos de cerâmica.',
    },
    processos: [
      v('Encomenda', 'Começa ouvindo o cliente sobre o espaço, a memória e as cores; depois trabalha com esboços e testes de esmalte até fechar composição e cor, e só então começa a produção.', ST),
      v('Construção dos móveis', 'Cilindros extrudados, fechados em cúpula e montados; algumas peças saem de moldes grandes com barbotina de porcelana.', ST_BOH),
      v('Porcelana', 'Usa porcelana mesmo em peças grandes, um material que tende a desabar na queima por ter menos resistência que o grés.', ST_SU),
      v('Rolos', 'Na série com "serpentes" de Medusa, constrói com rolos, de modo mais solto e figurativo.', ST_LUXE),
      v('Fornos', 'O ateliê de San Antonio tinha dois fornos.', ST_BOH),
      leitura('Murais', 'Pelas fotos do site, os murais são feitos de azulejos entalhados em relevo e pintados, montados no chão do ateliê antes da instalação.'),
    ],
    estudar: ['Projetar um painel de azulejos como uma única imagem contínua.', 'Entalhar relevo no azulejo cru antes de pintar.', 'Construir peças grandes com módulos tubulares repetidos.', 'Testes de esmalte como parte da conversa com o cliente.'],
    falas: [
      fala('Quero levar meu material a fazer coisas que as pessoas acham que o barro não deveria fazer.', "I want to push my material to do things that people don't think clay should do,", ST_DWELL, 'Dwell'),
      fala('O barro me obriga a trabalhar mais devagar e com propósito.', 'Clay requires me to work more slowly and with purpose.', ST_LUXE, 'Luxe Interiors + Design'),
      fala('Ter formação em arquitetura me deixou avaliar o material de outro jeito e forçar limites técnicos que eu talvez não forçasse.', 'Having a background in architecture has allowed me to evaluate the material differently and push technical boundaries I may have not done otherwise', ST, 'Luxe, citada no site oficial'),
      fala('Formas repetidas e alongadas equilibram a complexidade da expressão da Era Espacial e um primitivismo elegante.', 'Repetitive and elongated forms balance the complexities of space age expression and elegant primitivism.', ST_G, 'Site oficial (Groovitational)'),
    ],
    publicacoes: [
      f('The Dwell 24: Sunshine Thacker', ST_DWELL, 'Reportagens', '2020'),
      f('Why this San Antonio artist left commercial real estate to make ceramic furniture — Business of Home', ST_BOH, 'Reportagens', '2021'),
      f('Sunshine Thacker — Sight Unseen (American Design Hot List)', ST_SU, 'Reportagens', '2021'),
      f('Sunshine Thacker, ceramicist — Luxe Interiors + Design', ST_LUXE, 'Reportagens', '2022'),
      f('Groovitational — Love House, Nova York', ST_G, 'Exposições', '2022'),
    ],
    fontes: [f('Sunshine Thacker — site oficial', ST, 'Site oficial'), f('Groovitational — site da coleção', ST_G, 'Site oficial')],
    site: ST, instagram: 'sunshinethackerstudio',
    tecnicas: ['Azulejo pintado à mão', 'Relevo entalhado', 'Rolos', 'Extrusão', 'Barbotina em molde', 'Construção manual'], materiais: ['Porcelana'], esmaltes: ['Cobalto fosco', 'Esmaltes coloridos'], queimas: [],
    tiposObra: ['Murais', 'Azulejos', 'Móveis', 'Luminárias', 'Peças de arquitetura'], esteticas: ['Maximalista', 'Figurativa', 'Era Espacial', 'Escultórica'],
    tags: ['estados unidos', 'nova york', 'azulejos', 'murais', 'mobiliário'],
    relacionados: ['art-pizarro', 'art-ropalo', 'art-brennand'],
  }],
]

const s = (n: number, titulo: string, notas?: string): [string, O] => [`obra-sunshinethacker-slide-${n}`, { artistaId: 'art-sunshinethacker', titulo, materiais: 'Azulejos de cerâmica', notas, imagem: `${ST_UP}/slide-${n}${n === 22 ? '' : '-scaled'}.jpg`, fonte: ST, credito: 'Sunshine Thacker, site oficial' }]
const g = (slug: string, arq: string, titulo: string, ano: string, materiais: string, notas?: string): [string, O] => [`obra-sunshinethacker-${slug}`, { artistaId: 'art-sunshinethacker', titulo, ano, materiais, notas, serie: 'Groovitational', imagem: `${ST_GUP}/${arq}`, fonte: ST_G, credito: 'Sunshine Thacker, site oficial (Groovitational)' }]

export const OBRAS_LEVA7: [string, O][] = [
  s(1, 'Mural de azulejos, sala azul'),
  s(4, 'Mural de azulejos, sala azul (detalhe da parede)'),
  s(5, 'Mural de azulejos, sala azul (vista lateral)'),
  s(2, 'Azulejos do mural montados no ateliê'),
  s(10, 'Mural de azulejos, sala verde'),
  s(11, 'Mural de azulejos, sala vermelha'),
  s(12, 'Mural de azulejos, sala vermelha (canto)'),
  s(13, 'Mural de azulejos, sala vermelha (detalhe)'),
  s(15, 'Mural de azulejos com galhos'),
  s(16, 'Mural de azulejos, parede de pé-direito alto'),
  s(17, 'Mural de azulejos, banheiro azul e vermelho'),
  s(18, 'Mural de azulejos, banheiro (detalhe das aves)'),
  s(19, 'Mural de azulejos, banheiro (vista da bancada)'),
  s(24, 'Azulejos em relevo entalhado'),
  s(25, 'Azulejos em relevo entalhado (detalhe)'),
  [`obra-sunshinethacker-slide-7`, { artistaId: 'art-sunshinethacker', titulo: 'Puxador de porta em cerâmica', materiais: 'Cerâmica', imagem: `${ST_UP}/slide-7-scaled.jpg`, fonte: ST, credito: 'Sunshine Thacker, site oficial' }],
  [`obra-sunshinethacker-slide-22`, { artistaId: 'art-sunshinethacker', titulo: 'Lareira em cerâmica com relevo', materiais: 'Cerâmica', imagem: `${ST_UP}/slide-22.jpg`, fonte: ST, credito: 'Sunshine Thacker, site oficial' }],
  g('chrysaor', 'sunshinetacker-photo-chryasor-table-lamp-photo-chryasor-table-lamp.jpg', 'Chryasor Table Lamp', '2022', 'Cerâmica construída à mão', 'Corpo de rolos e cúpula em balanço, com dimmer embutido.'),
  g('pox-on-perseus', 'sunshinetacker-photo-pox-on-perseus-table-photo-pox-on-perseus-table.jpg', 'Pox On Perseus Table', '2022', 'Cerâmica construída à mão', 'Mesa com "serpentes" de Medusa entre corpos de rolos de barro, extensão da luminária de chão Gorgon Rising.'),
  g('prehistoric-zombie', 'sunshinetacker-photo-lorem-ipsum-dolor-photo-lorem-ipsum-dolor.jpg', 'Prehistoric Zombie Apocalypse Lamp', '2022', 'Cerâmica', 'Mistura de desenhos paleolíticos com uma arte rupestre de inspiração digital.'),
]

export const CAPAS_LEVA7: Record<string, string> = { 'art-sunshinethacker': 'obra-sunshinethacker-slide-11' }

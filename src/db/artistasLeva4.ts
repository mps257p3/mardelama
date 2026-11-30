import type { Artista, Obra, Processo, Fonte, FalaArtista } from './schema'

/**
 * Quarta leva (pedido de 30/11/2026): Panda Ceramics, de Valência. Fontes conferidas em 30/11/2026 na loja oficial.
 * A loja não diz o nome da pessoa por trás do estúdio; nenhuma reportagem foi encontrada.
 */
const v = (tema: string, texto: string, fonte?: string): Processo => ({ tema, texto, certeza: 'verificado', fonte })
const leitura = (tema: string, texto: string): Processo => ({ tema, texto, certeza: 'interpretacao' })
const f = (titulo: string, url?: string, tipo?: string, ano?: string): Fonte => ({ titulo, url, tipo, ano })
const fala = (texto: string, original: string, fonte: string, veiculo: string): FalaArtista => ({ texto, original, fonte, veiculo })

type A = Omit<Artista, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'revisadoEm' | 'relacionados'> & { relacionados?: string[] }
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }
const vazio = { tecnicas: [], materiais: [], esmaltes: [], queimas: [], esteticas: [], tiposObra: [], tags: [], publicacoes: [], fontes: [], estudar: [], processos: [], caracteristicas: [] }

const PANDA = 'https://pandaceramics.myshopify.com'
const PANDA_SOBRE = `${PANDA}/pages/about`
const PANDA_IMG = 'https://cdn.shopify.com/s/files/1/0983/4469/8184/files'
const LUZ = 'Soquete E27, lâmpada incluída, tomada europeia, 220–240 V.'

export const ARTISTAS_LEVA4: [string, A][] = [
  ['art-pandaceramics', {
    ...vazio,
    nome: 'Panda Ceramics', pais: ['Espanha'], atuacao: 'Valência (estúdio independente)', nascimento: 'Não informado (a loja não diz o nome da ceramista)',
    especialidade: 'Luminárias de mesa e pequenos objetos modelados à mão, com bichos e meninas desenhados em relevo e pintados',
    linguagem: 'Ilustração levada para o barro: cavalos, cachorros, gatos, coelhos, meninas e alienígenas em cores vivas, com ar de livro infantil. A luminária pequena, com a lâmpada à mostra em cima, é a peça principal.',
    bio: 'Estúdio independente de cerâmica em Valência, na Espanha. A loja se apresenta como "Handmade ceramics from Valencia" e a página Sobre fala de "uma pequena ceramista independente", sem dizer o nome dela (loja oficial).\n\nFaz luminárias de mesa e objetos em pequenas tiragens: vasinhos de 4 a 6 cm (a linha "Whisker Keepers", para guardar bigodes de gato ou um raminho), porta-utensílios, porta-joias, enfeites de Natal, conjunto de sushi, incensário, marcador de livro e apoio de pincel. As luminárias custam entre 185 e 340 euros (loja oficial, novembro de 2026).\n\nNão foram encontradas entrevistas, reportagens nem o Instagram do estúdio. Vale procurar de novo pelo nome da artista se ele aparecer.',
    caracteristicas: ['Bichos e meninas em relevo, com cara de ilustração', 'Cores vivas e alegres', 'Lâmpada aparente em cima da peça', 'Tudo modelado à mão, sem torno e sem molde', 'Pequenas tiragens, com variação de peça para peça'],
    afinidade: 'Ilustração infantil traduzida para objeto de uso: a luminária vira um pequeno cenário com personagens.',
    analise: {
      formas: 'Bases de luminária baixas e arredondadas (10 a 21 cm sem a lâmpada), com figuras de bichos ou meninas grudadas na superfície ou formando o próprio corpo da peça. Objetos pequenos de 4 a 6 cm.',
      texturas: 'Superfície lisa com relevos aplicados. Pelo que se vê nas fotos, esmalte brilhante por cima da pintura.',
      paleta: 'Cores saturadas: lavanda, rosa, laranja, amarelo, verde e azul, muitas vezes com contorno escuro, como desenho.',
      composicao: 'Personagens em roda ou em pares em volta da base, como uma cena. Corações, estrelas e flores preenchem os vazios.',
      reconhecivel: 'Luminária pequena com cavalos, cachorros ou meninas coloridas em volta e uma lâmpada redonda ou em forma de estrela no topo.',
    },
    processos: [
      v('Construção manual', 'Sem torno e sem moldes de gesso: só técnicas de construção manual. Todos os detalhes são modelados, pintados e acabados à mão.', PANDA),
      v('Pintura', 'A marca diz que o diferencial é juntar ilustração e cerâmica.', PANDA_SOBRE),
      v('Variação', 'Pequenas variações de forma, cor e esmalte fazem parte do processo.', PANDA_SOBRE),
      v('Montagem elétrica', `As luminárias saem prontas para usar. ${LUZ} Não servem para 110–120 V sem adaptação.`, `${PANDA}/products/ceramic-lamp-playful-horses-1`),
      leitura('Esmaltes', 'A loja não diz qual argila, esmalte ou temperatura usa. Pelas fotos, parece pintura com engobes ou pigmentos sob esmalte transparente brilhante.'),
    ],
    estudar: ['Personagens modelados à mão e aplicados na base, como numa ilustração em relevo.', 'Paleta saturada com contorno escuro, para o desenho ler de longe.', 'Luminária pequena como produto principal: furo, passagem do fio e soquete.', 'Objetos pequenos e baratos (vasinhos, marcadores) ao lado das peças maiores.'],
    falas: [
      fala('Faço luminárias de cerâmica e objetos em pequenas tiragens para os espaços do dia a dia.', 'I create small-batch ceramic lamps and objects for everyday spaces', PANDA_SOBRE, 'Loja oficial, página Sobre'),
      fala('Um dos traços que distinguem meu trabalho é a combinação de ilustração e cerâmica.', 'One of the distinctive aspects of my work is the combination of illustration and ceramics.', PANDA_SOBRE, 'Loja oficial, página Sobre'),
      fala('Para mim, a cerâmica é uma forma de arte que me deixa conectar com minha criatividade e mostrar um lado mais pessoal.', 'For me, ceramics is an art form that allows me to connect with my creativity and express a more personal side.', PANDA_SOBRE, 'Loja oficial, página Sobre'),
      fala('Meu estilo é marcado por desenhos vibrantes e alegres, cheios de ternura, com o objetivo de passar emoções positivas e dar um toque especial ao lugar onde ficam.', 'My ceramic style is characterized by vibrant, joyful designs filled with tenderness, with the aim of conveying positive emotions and adding a special touch to their surroundings.', PANDA_SOBRE, 'Loja oficial, página Sobre'),
    ],
    series: [
      { nome: 'Luminárias', original: 'Lamps', url: `${PANDA}/collections/all`, desc: 'A linha principal: cavalos, cachorros, meninas, alienígenas.' },
      { nome: 'Whisker Keepers', url: `${PANDA}/products/tiny-vase-10`, desc: 'Vasinhos de 4 a 6 cm para bigodes de gato ou um raminho.' },
      { nome: 'Enfeites de Natal', original: 'Christmas decorations', url: PANDA },
    ],
    fontes: [f('Panda Ceramics — loja oficial', PANDA, 'Site oficial'), f('Panda Ceramics — Sobre', PANDA_SOBRE, 'Site oficial')],
    site: PANDA,
    tecnicas: ['Construção manual', 'Modelagem', 'Pintura à mão'], materiais: ['Cerâmica', 'Componentes elétricos'], esmaltes: ['Esmalte brilhante'],
    tiposObra: ['Luminárias', 'Vasos', 'Porta-utensílios', 'Porta-joias', 'Enfeites'], esteticas: ['Infantil', 'Ilustrada', 'Colorida', 'Bem-humorada'],
    tags: ['espanha', 'luminária', 'bichos', 'ilustração', 'infantil'],
    relacionados: ['art-hannahsimpson', 'art-lottastudio', 'art-ilsungna', 'art-dapollonio', 'art-calaca'],
  }],
]

const obra = (id: string, titulo: string, slug: string, img: string, dim: string, preco: string): [string, O] =>
  [id, { artistaId: 'art-pandaceramics', titulo, serie: 'Luminárias', dimensoes: dim, tecnica: 'Construção manual, pintura à mão', notas: `${preco} na loja oficial (novembro de 2026). ${LUZ}`, imagem: `${PANDA_IMG}/${img}`, fonte: `${PANDA}/products/${slug}`, credito: 'Panda Ceramics (loja oficial)' }]

export const OBRAS_LEVA4: [string, O][] = [
  obra('obra-panda-magic-horses', 'Luminária "Magic Horses"', 'ceramic-lamp-playful-horses', 'Lavandovaya_lampa_s_raduzhnym_siyaniem.png?v=1795714647', '11 cm de altura sem lâmpada (17 cm com); 11,5 cm de diâmetro', '€188'),
  obra('obra-panda-playful-horses', 'Luminária "Playful Horses"', 'ceramic-lamp-playful-horses-1', 'Glyantsevaya_lampa_s_yantarnoy_sferoy.png?v=1795715418', '10 cm de altura sem lâmpada (22 cm com); 13 cm de diâmetro', '€200'),
  obra('obra-panda-lovely-dogs', 'Luminária "Lovely Dogs"', 'ceramic-lamp-lovely-dogs', 'Zvyozdnayalampaskrasnymshnurom.png?v=1795792318', '11 cm de altura sem lâmpada (18 cm com); 11,5 cm de diâmetro', '€188'),
  obra('obra-panda-girl-earrings', 'Luminária "Girl with earrings"', 'ceramic-lamp-girl-with-earrings', 'Keramicheskaya_lampa_s_yantarnoy_lampochkoy_i_tsvetami.png?v=1795792834', '21 cm de altura sem lâmpada (30 cm com)', '€210'),
  obra('obra-panda-flower-girl', 'Luminária "Flower Girl"', 'ceramic-lamp-flower-girl-1', 'Keramische_lamp_met_stervormige_gloeilamp.png?v=1795794997', '21 cm de altura sem lâmpada (30 cm com)', '€210'),
  obra('obra-panda-cosmic-alien', 'Luminária "Cosmic Alien"', 'ceramic-lamp-cosmic-alien', 'Cer_mico_alien_gena_con_esfera_arco_ris_siyayuschaya.png?v=1795963701', '12,5 cm de altura sem lâmpada (22 cm com)', '€200'),
]

export const CAPAS_LEVA4: Record<string, string> = {
  'art-pandaceramics': 'obra-panda-playful-horses',
}

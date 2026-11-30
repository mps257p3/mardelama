import type { Artista, Obra, Processo, Fonte, FalaArtista } from './schema'

/**
 * Quinta leva (pedido de 30/11/2026, linha infantil e ilustrada, a partir da Panda Ceramics): Helen Burgess (Nosey Mungo),
 * Nastia Calaca, Carmen D'Apollonio, Il Sung Na (Clay and Wish) e Studio Wild Orange. Fontes conferidas em 30/11/2026.
 */
const v = (tema: string, texto: string, fonte?: string): Processo => ({ tema, texto, certeza: 'verificado', fonte })
const leitura = (tema: string, texto: string): Processo => ({ tema, texto, certeza: 'interpretacao' })
const f = (titulo: string, url?: string, tipo?: string, ano?: string): Fonte => ({ titulo, url, tipo, ano })
const fala = (texto: string, original: string, fonte: string, veiculo: string): FalaArtista => ({ texto, original, fonte, veiculo })

type A = Omit<Artista, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'revisadoEm' | 'relacionados'> & { relacionados?: string[] }
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }
const vazio = { tecnicas: [], materiais: [], esmaltes: [], queimas: [], esteticas: [], tiposObra: [], tags: [], publicacoes: [], fontes: [], estudar: [], processos: [], caracteristicas: [] }

const BUR_SWT = 'https://sussexwildlifetrust.org.uk/news/staff-with-hidden-talents-meet-helen-burgess'
const BUR_MMM = 'https://mymodernmet.com/ceramic-animals-helen-burgess/'
const BUR_C20 = 'https://www.thisiscolossal.com/2020/08/nosey-mungo-ceramics/'
const BUR_C22 = 'https://www.thisiscolossal.com/2022/07/nosey-mungo-ceramic-animals/'
const CAL_CB = 'https://www.creativeboom.com/inspiration/nastia-calaca/'
const CAL_UT = 'https://usesthis.com/interviews/nastia.calaca/'
const CAL_PC = 'https://thepotterscast.com/1133'
const DAP_FB = 'https://www.friedmanbenda.com/artists/carmen-dapollonio/'
const DAP_CU = 'https://www.culturedmag.com/carmen-dapollonio/'
const DAP_SF = 'https://www.surfacemag.com/articles/carmen-dapollonio-designer-day/'
const DAP_DB = 'https://www.designboom.com/design/carmen-dapollonio-friedman-benda-drooping-glass-ceramic-salut-ca-va-cest-moi-09-11-2025/'
const NA_FR = 'https://www.frankie.com.au/article/clay-and-wish-ceramics-543450'
const NA_LOJA = 'https://www.ilsungna.com/shop/d-lamp'
const SWO = 'https://www.1stdibs.com/creators/studio-wild-orange'

export const ARTISTAS_LEVA5: [string, A][] = [
  ['art-helenburgess', {
    ...vazio,
    nome: 'Helen Burgess (Nosey Mungo)', pais: ['Reino Unido'], atuacao: 'Sussex, Inglaterra (mora em Hove; ateliê na casa dos pais em Cuckfield)', nascimento: 'Cuckfield, Sussex (ano não informado)',
    especialidade: 'Bichos de cerâmica com cara de desenho animado, muitas vezes de espécies ameaçadas ou pouco conhecidas',
    linguagem: 'Animais reais exagerados como personagens: olhos de lado, traços do rosto meio cubistas, bocas emburradas ou sorridentes. Sapos, baleias, peixes-bolha, galinhas, morsas, texugos.',
    bio: 'Nasceu e cresceu em Cuckfield, em Sussex, e hoje mora em Hove. Estudou geografia e depois fez mestrado em levantamento de biodiversidade. Trabalha meio período como responsável por dados de biodiversidade no Sussex Biodiversity Record Centre e meio período como ceramista (Sussex Wildlife Trust; a My Modern Met fala em Sussex Wildlife Trust).\n\nChegou ao barro por volta de 2010, quando a fibromialgia reduziu suas horas de escritório: começou com aulas noturnas, e o hobby virou um pequeno negócio (My Modern Met). Cresceu vendo documentários de David Attenborough e os filmes da Aardman, e chegou a entregar um sapo-de-Darwin de cerâmica ao próprio Attenborough numa sessão de autógrafos (Sussex Wildlife Trust).\n\nProcura em enciclopédias bichos pouco conhecidos para modelar e muitas vezes escolhe espécies ameaçadas, para chamar atenção para elas (Colossal). Vende em pequenas levas pelo site, Etsy e Instagram.',
    caracteristicas: ['Bichos reais com expressão de desenho animado', 'Olhar de lado e rosto "cubista"', 'Espécies ameaçadas ou pouco conhecidas', 'Algumas peças são vasos ou cachepôs', 'Fio de metal para pernas de insetos'],
    afinidade: 'O olhar de quem trabalha com biodiversidade, contado com humor: cada bicho vira personagem, mas continua sendo uma espécie de verdade.',
    analise: {
      formas: 'Figuras pequenas e cheias, de corpo arredondado; algumas ocas, para receber planta ou flor.',
      texturas: 'Superfície lisa com detalhes modelados (espinhos de baiacu, penugem de pintinho, chifres de cervo).',
      paleta: 'Cores próximas das do bicho real, com olhos e bocas marcados em contraste.',
      composicao: 'Peças sozinhas ou em grupos (galinhas, baleias, pintinhos), como uma pequena cena.',
      reconhecivel: 'Bichos gordinhos de olhar desconfiado ou emburrado, com os traços do rosto fora do lugar de propósito.',
    },
    processos: [
      v('Argila e queima', 'Usa argila cerâmica queimada em temperatura de grés.', BUR_SWT),
      v('Materiais mistos', 'Tem experimentado materiais mistos, como pernas de arame para insetos.', BUR_SWT),
      v('Produção', 'Cada bicho leva muitas horas para desenhar, modelar, queimar e esmaltar, por isso faz pequenas levas.', BUR_MMM),
      v('Pesquisa', 'Folheia enciclopédias para achar bichos pouco conhecidos e muitas vezes escolhe espécies ameaçadas.', BUR_C20),
      leitura('Esmaltes', 'As fontes não detalham esmaltes. Pelas fotos, cor aplicada por áreas com acabamento acetinado.'),
    ],
    estudar: ['Exagerar um traço do bicho real (olho, boca, barriga) sem perder a espécie.', 'Bichos ocos que funcionam como cachepô.', 'Pernas e antenas de arame junto com a cerâmica.'],
    falas: [
      fala('Percebi que fazer bichos de barro é algo de que eu preciso.', "I've realised that making clay animals is something I need to do.", BUR_SWT, 'Sussex Wildlife Trust'),
      fala('O quanto fico abstrata depende do dia e do humor em que estou!', "The level of how abstract I go depends on the day and the mood I'm in!", BUR_SWT, 'Sussex Wildlife Trust'),
      fala('Os bichos sempre foram meu assunto, e não vejo isso mudando!', "Animals have always been my subject matter and I can't see that changing!", BUR_SWT, 'Sussex Wildlife Trust'),
      fala('Eu precisava de outro foco, e o barro foi a resposta.', 'I needed an alternative focus and clay was the answer,', BUR_MMM, 'My Modern Met (2021)'),
      fala('Eu tinha certeza de que ia ser o próximo Nick Park.', 'I was convinced I was going to be the next Nick Park.', BUR_MMM, 'My Modern Met (2021)'),
    ],
    publicacoes: [f('Staff with hidden talents: meet Helen Burgess — Sussex Wildlife Trust', BUR_SWT, 'Entrevistas'), f('Kooky clay creatures — My Modern Met', BUR_MMM, 'Reportagens', '2021'), f('Nosey Mungo — Colossal', BUR_C20, 'Reportagens', '2020'), f('Nosey Mungo — Colossal', BUR_C22, 'Reportagens', '2022')],
    site: 'https://www.noseymungo.com/', instagram: 'noseymungo',
    tecnicas: ['Modelagem', 'Construção manual'], materiais: ['Argila de grés', 'Arame'], queimas: ['Alta temperatura (grés)'],
    tiposObra: ['Esculturas de bichos', 'Vasos e cachepôs'], esteticas: ['Bem-humorada', 'Infantil', 'Naturalista'],
    tags: ['reino unido', 'bichos', 'espécies ameaçadas', 'humor'],
    relacionados: ['art-calaca', 'art-pandaceramics'],
  }],
  ['art-calaca', {
    ...vazio,
    nome: 'Nastia Calaca', pais: ['Ucrânia', 'Países Baixos'], atuacao: 'Haarlem, Países Baixos (Calaca Ceramic Art); a Wecandoo lista oficinas dela em Paris', nascimento: 'Ucrânia (cidade e ano não informados)',
    especialidade: 'Esculturas de bichos antropomórficos, vestidos e cheios de personalidade, modeladas com placas e rolos',
    linguagem: 'Bichos de pé, como gente: touro de calça rosa e sapato amarelo, coelho de casaco e colete, porco com asas, dragão azul. Pintura de cor chapada sobre o barro cru, com humor e um pouco de história em cada figura.',
    bio: 'Ucraniana, sonhava em ser ilustradora desde criança (Uses This, Creative Boom). Estudou artes decorativas e cerâmica na Academia Estatal de Artes Decorativas de Kyiv; a Creative Boom fala em mestrado e a Uses This em bacharelado. Descobriu a cerâmica por acaso numa escola de arte de verão na República Tcheca (Uses This).\n\nEm 2013 abriu em Kyiv um ateliê-escola com oficinas para crianças e adultos (Creative Boom, Uses This). Hoje vive em Haarlem, nos Países Baixos, onde tem um ateliê aberto na Cultuur Huis (Creative Boom). Dá oficinas de modelagem de personagens, listadas também em Paris pela Wecandoo. Diz que está "unida" à cerâmica há mais de 12 anos (The Potters Cast, 2025).',
    caracteristicas: ['Bichos de pé, com roupa', 'Construção só com placas e rolos', 'Cor aplicada no barro cru', 'Humor e narrativa', 'Figuras de 12 a 15 horas de modelagem'],
    afinidade: 'A ilustração infantil virada escultura: cada bicho é um personagem com roupa, pose e expressão.',
    analise: {
      formas: 'Figuras de pé, de corpo cilíndrico construído com placas, com braços, orelhas e chifres aplicados.',
      texturas: 'Superfície lisa e pintada; detalhes como escamas, espinhos e babados modelados à parte.',
      paleta: 'Cores fortes e chapadas: rosa, amarelo, azul, verde, sobre fundo branco ou cinza.',
      composicao: 'Figura frontal, quase sempre sozinha ou em pequenos grupos (como o trio de gatos).',
      reconhecivel: 'Bichos vestidos como gente, de cara séria ou irônica, em cores de livro infantil.',
    },
    processos: [
      v('Construção manual', 'Trabalha só com construção manual: placas e rolos. Usa uma laminadora Rodeveld e rolo de massa.', CAL_UT),
      v('Engobes e esmaltes', 'Usa principalmente engobes (underglazes), corantes e esmaltes sem chumbo, sobretudo da Amaco Brent.', CAL_UT),
      v('Pintura', 'Prefere aplicar a cor no barro ainda cru (greenware).', CAL_PC),
      v('Argila e queima', 'Diz que usa faiança (earthenware) e acha que queima em cone 06. Forno Nabertherm de 60 litros, até 1250 °C.', CAL_PC),
      v('Tempo', 'Uma figura leva cerca de dois dias, de 6 a 7 horas de modelagem por dia.', CAL_PC),
    ],
    estudar: ['Figuras de pé construídas com placas.', 'Engobe aplicado no barro cru, antes do biscoito.', 'Roupa e pose como jeito de dar personalidade ao bicho.', 'Oficina de personagens como fonte de renda e comunidade.'],
    falas: [
      fala('Trabalho só com técnicas de construção manual: modelo com placas e rolos.', 'I work exclusively in hand-building techniques - sculpting with slabs and coils', CAL_UT, 'Uses This (2021)'),
      fala('Pela minha natureza meio misantropa, costumo preferir retratar bichos a pessoas.', 'Given my somewhat misanthropic nature, I usually prefer portraying animals to people.', CAL_CB, 'Creative Boom (2020)'),
      fala('A cerâmica é um meio único, que deixa cada um tirar algo deste mundo.', 'Ceramics is a unique medium that allows everyone to get something out of this world', CAL_CB, 'Creative Boom (2020)'),
      fala('É uma alegria descobrir e cultivar os talentos escondidos das pessoas.', 'It is a joy to discover and foster people’s hidden skills and talents.', CAL_CB, 'Creative Boom (2020)'),
      fala('Prefiro fazer isso no barro cru.', 'I prefer to do it on greenware.', CAL_PC, 'The Potters Cast, ep. 1133 (2025)'),
    ],
    publicacoes: [f('Nastia Calaca on her charming animal sculptures — Creative Boom', CAL_CB, 'Entrevistas', '2020'), f('Nastia Calaca — Uses This', CAL_UT, 'Entrevistas', '2021'), f('She Thinks I’m A Walrus — The Potters Cast 1133', CAL_PC, 'Entrevistas', '2025')],
    site: 'http://calaca.me', instagram: 'calacaceramicart',
    tecnicas: ['Placas', 'Rolos', 'Pintura com engobe no barro cru'], materiais: ['Faiança'], esmaltes: ['Engobes Amaco', 'Esmaltes sem chumbo'], queimas: ['Baixa temperatura (cone 06, segundo ela)'],
    tiposObra: ['Esculturas de bichos', 'Bules', 'Estatuetas'], esteticas: ['Infantil', 'Ilustrada', 'Bem-humorada', 'Narrativa'],
    tags: ['ucrânia', 'países baixos', 'bichos', 'personagens', 'oficinas'],
    relacionados: ['art-helenburgess', 'art-hannahsimpson'],
  }],
  ['art-dapollonio', {
    ...vazio,
    nome: "Carmen D'Apollonio", pais: ['Suíça', 'Estados Unidos'], atuacao: 'Los Angeles (ateliê próprio desde 2014)', nascimento: 'Suíça, 1973 (cidade de origem: Zurique)',
    especialidade: 'Luminárias escultóricas que parecem pessoas: figuras de cerâmica de pé, sentadas ou caídas, com cúpula de papel, tecido, porcelana ou vidro',
    linguagem: 'A luminária como personagem: corpos de barro que se inclinam, descansam ou desabam, entre a figura e a abstração, com títulos cheios de humor ("Stop Loving Me", "Asparagus Man").',
    bio: 'Nasceu na Suíça em 1973 e vive e trabalha em Los Angeles (Friedman Benda). Foi vitrinista e, nos anos 1990, diretora de arte de curtas e comerciais. Em 2006 fundou a marca de moda Ikou Tschüss (Friedman Benda, Cultured). Segundo a Surface, passou uma década como assistente de Urs Fischer em Berlim.\n\nAprendeu cerâmica sozinha, em oficinas locais, e começou a fazer luminárias depois da mudança para Los Angeles. Em 2014 começou a postar as luminárias no Instagram e, dois anos depois, expunha na galeria Linn Lühn, na Alemanha (Cultured).\n\nÉ representada pela Friedman Benda: "Don\'t Wake the Snake" (Nova York, 2021), "Hallo It\'s Me Again" (Los Angeles, 2024) e "Salut, Ça va, c\'est moi" (Nova York, 2025), além de Design Miami e TEFAF (Friedman Benda, Designboom).',
    caracteristicas: ['Luminária com corpo de gente', 'Gestos: inclinar, sentar, desabar', 'Marca da mão aparente', 'Esmalte sem teste prévio', 'Títulos bem-humorados'],
    afinidade: 'Objeto de uso com personalidade de personagem: a luminária "conversa" com quem está na sala.',
    analise: {
      formas: 'Figuras alongadas e moles, de pé ou caídas, que sustentam a cúpula como se fosse cabeça ou chapéu. Escala de 38 cm a quase 2 m.',
      texturas: 'Irregularidades da construção manual, superfícies que parecem amassadas ou escorridas.',
      paleta: 'Esmaltes variados e às vezes inesperados; cúpulas brancas ou de vidro colorido.',
      composicao: 'Uma figura só, com gesto forte, pensada para ser vista de todos os lados.',
      reconhecivel: 'Luminárias que parecem pessoinhas cansadas ou apaixonadas, com nomes de música ou desabafo.',
    },
    processos: [
      v('Desenho e modelagem', 'Começa com um desenho e passa para o barro, deixando a forma evoluir enquanto modela.', DAP_FB),
      v('Construção manual', 'As bases de cerâmica guardam as pequenas irregularidades da construção manual.', DAP_DB),
      v('Esmaltes', 'Não faz testes de esmalte: compra várias cores e experimenta direto nas peças.', DAP_CU),
      v('Vidro e bronze', 'As cúpulas de vidro de 2025 exigiram moldes próprios e semanas de resfriamento lento. Algumas figuras saem em bronze, em edição de 8.', DAP_DB),
      v('Escala', 'Diz que, ao aumentar a escala, tudo na cerâmica fica mais difícil.', DAP_SF),
    ],
    estudar: ['Pensar a luminária como figura: onde fica a "cabeça", qual é o gesto.', 'Esmaltar sem teste, aceitando o acaso.', 'Títulos como parte da obra.'],
    falas: [
      fala('Cada luminária vira um personagem e parece uma pessoinha.', 'Each lamp becomes its own character and seems like a little human.', DAP_FB, 'Friedman Benda'),
      fala('Meu trabalho é simples; muitas vezes abre espaço para o humor. Como se o barro tivesse seu jeito de ser, sua própria personalidade.', 'My work is simple; it often gives way to humor. As if clay had its way of being, its own personality,', DAP_FB, 'Friedman Benda'),
      fala('Nunca faço teste de esmalte. Compro um monte de cores e experimento nas peças; o que sair, saiu.', "I never do glaze testing, I buy a bunch of different colors and do experiments on the pieces—whatever comes out comes out.", DAP_CU, 'Cultured (2021)'),
      fala('Vejo algo de que gosto, sento e penso em como posso fazer uma luminária disso.', 'I see something I like and I sit down and think about how I can make a lamp out of it.', DAP_CU, 'Cultured (2021)'),
      fala('Gosto quando uma luminária parece estar falando com você.', 'I like when a lamp feels like it’s talking to you,', DAP_DB, 'Designboom (2025)'),
    ],
    series: [
      { nome: "Salut, Ça va, c'est moi", url: DAP_DB, desc: 'Individual na Friedman Benda, Nova York, 2025' },
      { nome: "Hallo It's Me Again", url: DAP_SF, desc: 'Individual na Friedman Benda, Los Angeles, 2024' },
      { nome: "Don't Wake the Snake", url: DAP_CU, desc: 'Primeira individual nos EUA, Friedman Benda, 2021' },
    ],
    publicacoes: [f('Carmen D’Apollonio Makes Lamps That Feel Like Friends — Cultured', DAP_CU, 'Reportagens', '2021'), f('Designer Day — Surface', DAP_SF, 'Entrevistas', '2024'), f('Salut, Ça va, c’est moi — Designboom', DAP_DB, 'Reportagens', '2025')],
    fontes: [f('Friedman Benda — Carmen D’Apollonio', DAP_FB, 'Galerias')],
    site: 'https://carmendapollonio.com/', instagram: 'carmendapollonio',
    tecnicas: ['Construção manual', 'Modelagem'], materiais: ['Cerâmica', 'Porcelana', 'Vidro', 'Bronze', 'Algodão'], esmaltes: ['Esmaltes comerciais aplicados sem teste'],
    tiposObra: ['Luminárias', 'Cachepôs', 'Esculturas'], esteticas: ['Figurativa', 'Bem-humorada', 'Design de autor'],
    tags: ['suíça', 'los angeles', 'luminária', 'personagens'],
    relacionados: ['art-pandaceramics', 'art-ilsungna'],
  }],
  ['art-ilsungna', {
    ...vazio,
    nome: 'Il Sung Na (Clay and Wish)', pais: ['Coreia do Sul', 'Estados Unidos'], atuacao: 'Nova Jersey, Estados Unidos (dá aulas de ilustração)', nascimento: 'Seul (ano não informado)',
    especialidade: 'Ilustrador de livros infantis que faz bichinhos de cerâmica, potinhos e luminárias com a lâmpada saindo da cabeça',
    linguagem: 'Personagens de livro infantil feitos em barro: cachorros, leões e gorilas pequenos, pintados à mão, alguns com a lâmpada saindo da cabeça.',
    bio: 'Nasceu em Seul, escreve e ilustra livros infantis e dá cursos de ilustração em Nova Jersey (frankie, 2016). A linha de cerâmica se chama Clay and Wish na loja dele; a revista frankie a chama de "Wish and Clay".\n\nFaz bichinhos de cerâmica, potinhos que servem de porta-velas e luminárias. Tudo é feito à mão, sem molde nem fôrma (frankie; loja oficial).',
    caracteristicas: ['Personagens de livro infantil em barro', 'Lâmpada saindo da cabeça do bicho', 'Grés branco pintado à mão', 'Sem molde: rolos e beliscão', 'Peças pequenas, de uns 10 cm'],
    afinidade: 'O mesmo traço dos livros infantis dele levado para o objeto, como a Panda Ceramics faz com as luminárias.',
    analise: {
      formas: 'Bichinhos pequenos e compactos (a D-Lamp tem 10 cm de altura), potes baixos.',
      texturas: 'Superfície lisa, marcas leves da modelagem.',
      paleta: 'Fundo branco do grés com pintura de traço solto.',
      composicao: 'Um bicho sozinho, de frente, com a lâmpada ou o pote como cabeça ou corpo.',
      reconhecivel: 'Cachorrinho branco com uma lâmpada saindo da cabeça.',
    },
    processos: [
      v('Construção manual', 'Cada peça é construída à mão, com rolos e beliscão, e pintada à mão; não usa molde nem fôrma.', NA_LOJA),
      v('Argila', 'Grés branco e esmalte.', NA_LOJA),
      v('Montagem elétrica', 'A luminária foi pensada para lâmpada LED, com interruptor, e originalmente para 110 V.', NA_LOJA),
      leitura('Pintura', 'Pelas fotos, desenho feito com pincel fino sobre o grés branco, como num livro ilustrado.'),
    ],
    estudar: ['Luminária pequena feita com rolos e beliscão.', 'Personagem do desenho para o barro.', 'Pintura de traço solto sobre grés branco.'],
    publicacoes: [f('Clay and Wish ceramics — frankie', NA_FR, 'Reportagens', '2016')],
    fontes: [f('Il Sung Na — loja (D-Lamp)', NA_LOJA, 'Site oficial')],
    site: 'https://www.ilsungna.com/',
    tecnicas: ['Rolos', 'Beliscão', 'Pintura à mão'], materiais: ['Grés branco'], esmaltes: ['Esmalte'],
    tiposObra: ['Luminárias', 'Bichinhos', 'Porta-velas'], esteticas: ['Infantil', 'Ilustrada'],
    tags: ['coreia do sul', 'livro infantil', 'luminária', 'bichos'],
    relacionados: ['art-pandaceramics', 'art-dapollonio'],
  }],
  ['art-wildorange', {
    ...vazio,
    nome: 'Studio Wild Orange', pais: ['Espanha'], atuacao: 'Polopos, Espanha (segundo os anúncios da 1stdibs)', nascimento: 'Não informado (os anúncios não dizem o nome da designer)',
    especialidade: 'Luminárias, totens e mesas de grés construídos à mão, de formas orgânicas e brutalistas',
    linguagem: 'Formas empilhadas (esferas, cilindros, discos e luas crescentes) e superfícies brutas. Não é uma linha infantil: entrou aqui como referência de luminária de cerâmica feita à mão.',
    bio: 'Estúdio na Espanha que faz luminárias e peças de interior em cerâmica. Os anúncios da 1stdibs indicam Polopos como local. As páginas consultadas não dão o nome da pessoa, o ano de fundação nem o Instagram.\n\nO estúdio diz que toda luminária é feita à mão e que aceita as irregularidades naturais como alternativa à uniformidade da produção em massa (1stdibs). Vende totens, pendentes, luminárias de mesa, mesas laterais com detalhe em kintsugi e conjuntos de esferas.',
    caracteristicas: ['Totens de formas empilhadas', 'Grés escuro ou branco', 'Superfície bruta ou sem esmalte', 'Detalhe em ouro (kintsugi)', 'Luminárias de mesa e pendentes'],
    afinidade: 'Luminária de cerâmica construída à mão, com a forma inteira resolvida na base.',
    analise: {
      formas: 'Esferas, cilindros, discos e luas crescentes empilhados em ritmo vertical; bases orgânicas de luminária.',
      texturas: 'Superfícies brutas, cerâmica sem esmalte de alta temperatura, ou esmalte branco fosco.',
      paleta: 'Preto, marrom, branco e creme, com ouro pontual.',
      composicao: 'Equilíbrio entre geometria e fluxo orgânico.',
      reconhecivel: 'Totem de formas geométricas empilhadas em grés escuro.',
    },
    processos: [
      v('Construção manual', 'Peças construídas e esculpidas à mão em grés escuro ou branco.', SWO),
      v('Queima', 'Uma das luminárias é de cerâmica sem esmalte, queimada em alta temperatura.', SWO),
      v('Kintsugi', 'Uma mesa lateral de argila escura tem detalhe em ouro no estilo kintsugi.', SWO),
    ],
    estudar: ['Totens com formas simples empilhadas.', 'Superfície sem esmalte em alta temperatura.'],
    falas: [
      fala('Meu trabalho equilibra precisão e desequilíbrio intencional, dando a cada peça uma identidade escultórica própria.', 'My work balances precision with intentional imbalance, giving each piece a distinct, sculptural identity.', SWO, '1stdibs (texto do estúdio)'),
      fala('Tentamos contar histórias pelo barro.', 'We try to tell stories through clay.', SWO, '1stdibs (texto do estúdio)'),
      fala('Cada objeto é um pouco diferente, um reflexo das mãos que o fizeram e do barro de onde veio.', 'Every object is slightly different, a reflection of the hands that made it and the clay it came from.', SWO, '1stdibs (texto do estúdio)'),
    ],
    fontes: [f('Studio Wild Orange — 1stdibs', SWO, 'Lojas'), f('Studio Wild Orange — Maison&Objet', 'https://mom.maison-objet.com/en/brand/23821/studio-wild-orange', 'Lojas')],
    tecnicas: ['Construção manual', 'Kintsugi'], materiais: ['Grés escuro', 'Grés branco'], esmaltes: ['Sem esmalte', 'Branco fosco'], queimas: ['Alta temperatura'],
    tiposObra: ['Luminárias', 'Totens', 'Mesas'], esteticas: ['Brutalista', 'Orgânica'],
    tags: ['espanha', 'luminária', 'totem'],
    relacionados: ['art-dapollonio'],
  }],
]

const D1 = 'https://a.1stdibscdn.com'
export const OBRAS_LEVA5: [string, O][] = [
  ['obra-helenburgess-caracois', { artistaId: 'art-helenburgess', titulo: 'Caracóis', imagem: 'https://sussexwildlifetrust.org.uk/wp-content/uploads/2026/05/snails.jpg', fonte: BUR_SWT, credito: 'Helen Burgess, via Sussex Wildlife Trust' }],
  ['obra-helenburgess-pombos', { artistaId: 'art-helenburgess', titulo: 'Pombos', imagem: 'https://sussexwildlifetrust.org.uk/wp-content/uploads/2026/05/pigeons.jpg', fonte: BUR_SWT, credito: 'Helen Burgess, via Sussex Wildlife Trust' }],
  ['obra-helenburgess-cervo', { artistaId: 'art-helenburgess', titulo: 'Cervo-vermelho', imagem: 'https://sussexwildlifetrust.org.uk/wp-content/uploads/2026/05/reddeer.jpg', fonte: BUR_SWT, credito: 'Helen Burgess, via Sussex Wildlife Trust' }],
  ['obra-helenburgess-texugos', { artistaId: 'art-helenburgess', titulo: 'Texugos', notas: 'Na foto, com o apresentador Chris Packham.', imagem: 'https://sussexwildlifetrust.org.uk/wp-content/uploads/2026/05/chrispackhambadgers.jpg', fonte: BUR_SWT, credito: 'Helen Burgess, via Sussex Wildlife Trust' }],
  ['obra-helenburgess-sapo', { artistaId: 'art-helenburgess', titulo: 'Sapo-da-chuva (black rain frog)', imagem: 'https://www.thisiscolossal.com/wp-content/uploads/2020/08/noseymungo_blackrainfrog.jpg', fonte: BUR_C20, credito: 'Helen Burgess, via Colossal' }],
  ['obra-helenburgess-baleias', { artistaId: 'art-helenburgess', titulo: 'Baleias', imagem: 'https://www.thisiscolossal.com/wp-content/uploads/2020/08/noseymungo_whales.jpg', fonte: BUR_C20, credito: 'Helen Burgess, via Colossal' }],

  ['obra-calaca-touro', { artistaId: 'art-calaca', titulo: 'Touro de calça rosa', notas: 'Touro branco de gola azul, calça rosa e sapato amarelo, segurando uma esfera dourada.', imagem: 'https://media.creativeboom.com/ea306e5c-c425-4162-8543-7bb5eb4af0c6/conversions/e96e0cb1ef3a554ce439510fee7c900b86cbb31f-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],
  ['obra-calaca-dragao', { artistaId: 'art-calaca', titulo: 'Dragão azul', imagem: 'https://media.creativeboom.com/14524ea2-4a57-43ff-81b2-010683b1d1cb/conversions/e9d6b9826e8dad67d4151ce6715a3c0ea10b33df-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],
  ['obra-calaca-sapo', { artistaId: 'art-calaca', titulo: 'Sapo', imagem: 'https://media.creativeboom.com/5b46775e-bdc0-4a33-8ed0-7165bf3f5912/conversions/4a68ba1e6a246423f11079b781d0f8421c566c91-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],
  ['obra-calaca-coelho', { artistaId: 'art-calaca', titulo: 'Coelho de casaco verde', imagem: 'https://media.creativeboom.com/077f4e5e-5e73-4622-86d7-7257299e0436/conversions/b26e3c5f7198d235626c9015495c9c5c8ca0da35-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],
  ['obra-calaca-porco', { artistaId: 'art-calaca', titulo: 'Porco com asas', imagem: 'https://media.creativeboom.com/5de4b3c8-3dc8-4b68-964e-0002ce2b61c1/conversions/968f0e00371f0e6599259745ed9383ec029780dc-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],
  ['obra-calaca-gatos', { artistaId: 'art-calaca', titulo: 'Três gatos', imagem: 'https://media.creativeboom.com/bde2f98c-58bf-4a4a-accf-112bc2cec8c7/conversions/1d3059d9114a96c000c65b05036a11fde0c6cf1a-medium.webp', fonte: CAL_CB, credito: 'Nastia Calaca, via Creative Boom' }],

  ['obra-dapollonio-asparagus', { artistaId: 'art-dapollonio', titulo: 'Asparagus Man', ano: '2025', dimensoes: '63,5 × 25,5 × 22 cm', materiais: 'Cerâmica, cúpula de porcelana', imagem: 'https://www.friedmanbenda.com/wp-content/uploads/2025/09/DApollonio-asparagus-man.jpg', fonte: 'https://www.friedmanbenda.com/artist_work/asparagus-man-2025/', credito: "© Carmen D'Apollonio, cortesia Friedman Benda" }],
  ['obra-dapollonio-stoploving', { artistaId: 'art-dapollonio', titulo: 'Stop Loving Me', ano: '2025', dimensoes: '38 × 18 × 23 cm', materiais: 'Cerâmica, vidro', imagem: 'https://www.friedmanbenda.com/wp-content/uploads/2026/06/DApollonio_Stop_Loving_Me.jpg', fonte: 'https://www.friedmanbenda.com/artist_work/stop-loving-me-2025/', credito: "© Carmen D'Apollonio, cortesia Friedman Benda" }],
  ['obra-dapollonio-savetears', { artistaId: 'art-dapollonio', titulo: 'Save Your Tears for Another Day', ano: '2025', dimensoes: '43 × 18 × 40,5 cm', materiais: 'Bronze, vidro', imagem: 'https://www.friedmanbenda.com/wp-content/uploads/2026/06/DApollonio_Save_Your_Tears_for_Another_Day.jpg', fonte: 'https://www.friedmanbenda.com/artist_work/save-your-tears-for-another-day-2025/', credito: "© Carmen D'Apollonio, cortesia Friedman Benda" }],
  ['obra-dapollonio-magic', { artistaId: 'art-dapollonio', titulo: 'I Still Believe in Magic', ano: '2025', dimensoes: '51 × 25 × 25 cm', materiais: 'Cerâmica, vidro', imagem: 'https://www.friedmanbenda.com/wp-content/uploads/2025/06/DApollonio_I_Still_Believe_in_Magic.jpg', fonte: 'https://www.friedmanbenda.com/artist_work/i-still-believe-in-magic-2025/', credito: "© Carmen D'Apollonio, cortesia Friedman Benda" }],

  ['obra-ilsungna-dlamp', { artistaId: 'art-ilsungna', titulo: 'D-Lamp', dimensoes: '10 cm de altura; corpo 7,5 × 10 cm', materiais: 'Grés branco, esmalte, lâmpada LED', tecnica: 'Rolos e beliscão, pintura à mão', imagem: 'http://static1.squarespace.com/static/549b34bde4b03939a855f2ba/549b7d26e4b0d2d550a170f3/57b1ea3ebebafb58ff026734/1592417776948/D-Lamp-w-04.jpg?format=1500w', fonte: NA_LOJA, credito: 'Il Sung Na (loja oficial)' }],
  ['obra-ilsungna-frankie', { artistaId: 'art-ilsungna', titulo: 'Bichinhos e potes Clay and Wish', imagem: 'https://i.nextmedia.com.au/Utils/ImageResizer.ashx?n=https%3a%2f%2fi.nextmedia.com.au%2ffrankie%2f6067_clay-and-wish-1.jpg&q=80&w=1120&c=0&s=1', fonte: NA_FR, credito: 'Il Sung Na, via frankie' }],
  ['obra-ilsungna-frankie2', { artistaId: 'art-ilsungna', titulo: 'Clay and Wish (frankie)', imagem: 'https://i.nextmedia.com.au/Utils/ImageResizer.ashx?n=https%3a%2f%2fi.nextmedia.com.au%2ffrankie%2f6067_clay-and-wish-2.jpg&q=80&h=473&w=680&c=1&s=1', fonte: NA_FR, credito: 'Il Sung Na, via frankie' }],

  ['obra-wildorange-totem', { artistaId: 'art-wildorange', titulo: 'Totem de cerâmica preto', materiais: 'Grés', imagem: `${D1}/handmade-ceramic-totem-sculpture-black-studio-wild-orange-for-sale/f_108212/f_499866721778067583433/f_49986672_1778067583580_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/decorative-objects/sculptures/abstract-sculptures/handmade-ceramic-totem-sculpture-black-studio-wild-orange/id-f_49986672/', credito: 'Studio Wild Orange, via 1stdibs' }],
  ['obra-wildorange-pendente', { artistaId: 'art-wildorange', titulo: 'Pendente orgânico em grés branco', materiais: 'Grés branco', imagem: `${D1}/ceramic-pendant-light-organic-form-handbuilt-in-white-stoneware-made-to-order-for-sale/f_108212/f_504745221780853250140/f_50474522_1780853250550_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/chandeliers-pendant-lights/ceramic-pendant-light-organic-form-handbuilt-white-stoneware-made-to-order/id-f_50474522/', credito: 'Studio Wild Orange, via 1stdibs' }],
  ['obra-wildorange-par', { artistaId: 'art-wildorange', titulo: 'Par de luminárias brutalistas', materiais: 'Cerâmica', imagem: `${D1}/sculptural-handmade-ceramic-table-lamps-set-of-two-brutalist-design-1970s-sty-for-sale/f_108212/f_489864021772092240262/f_48986402_1772092240728_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/table-lamps/sculptural-handmade-ceramic-table-lamps-set-of-two-brutalist-design-1970s-sty/id-f_48986402/', credito: 'Studio Wild Orange, via 1stdibs' }],
  ['obra-wildorange-kintsugi', { artistaId: 'art-wildorange', titulo: 'Mesa lateral com kintsugi', materiais: 'Grés escuro, ouro', imagem: `${D1}/handsculptured-ceramic-table-organic-kintsugi-style-by-studio-wild-orange-for-sale/f_108212/f_504744121780851818048/f_50474412_1780851818606_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/dining-entertaining/ceramics/handsculptured-ceramic-table-organic-kintsugi-style-studio-wild-orange/id-f_50474412/', credito: 'Studio Wild Orange, via 1stdibs' }],
  ['obra-wildorange-branca', { artistaId: 'art-wildorange', titulo: 'Luminária orgânica branca, sem esmalte', materiais: 'Cerâmica de alta temperatura', imagem: `${D1}/unique-handcrafted-table-lamp-organic-with-white-basic-lampshade-for-sale/f_108212/f_488098021771016323916/f_48809802_1771016324396_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/table-lamps/unique-handcrafted-table-lamp-white-organic-art/id-f_48809802/', credito: 'Studio Wild Orange, via 1stdibs' }],
]

export const CAPAS_LEVA5: Record<string, string> = {
  'art-helenburgess': 'obra-helenburgess-sapo', 'art-calaca': 'obra-calaca-touro', 'art-dapollonio': 'obra-dapollonio-asparagus',
  'art-ilsungna': 'obra-ilsungna-dlamp', 'art-wildorange': 'obra-wildorange-totem',
}

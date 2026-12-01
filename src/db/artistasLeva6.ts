import type { Artista, Obra, Processo, Fonte, FalaArtista } from './schema'

/**
 * Sexta leva (pedido de 01/12/2026, a partir de um carrossel do @barrocca_): Emme Zhou, COSA (Karina Black),
 * Verti Ceramics, Jossolini (Johanne Birkeland), NG autorska ceramika e Rikke Laursen; depois, Olee Maatee (post da Alaya Artistry). Fontes conferidas em 01/12/2026.
 * Os prints do carrossel serviram só de pista: as fotos aqui vêm de sites, lojas e matérias.
 */
const v = (tema: string, texto: string, fonte?: string): Processo => ({ tema, texto, certeza: 'verificado', fonte })
const leitura = (tema: string, texto: string): Processo => ({ tema, texto, certeza: 'interpretacao' })
const f = (titulo: string, url?: string, tipo?: string, ano?: string): Fonte => ({ titulo, url, tipo, ano })
const fala = (texto: string, original: string, fonte: string, veiculo: string): FalaArtista => ({ texto, original, fonte, veiculo })

type A = Omit<Artista, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'revisadoEm' | 'relacionados'> & { relacionados?: string[] }
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }
const vazio = { tecnicas: [], materiais: [], esmaltes: [], queimas: [], esteticas: [], tiposObra: [], tags: [], publicacoes: [], fontes: [], estudar: [], processos: [], caracteristicas: [] }

const EZ_TT = 'https://www.tiktok.com/@emmezhou'
const EZ_BERRY = 'https://www.tiktok.com/@emmezhou/video/7662850863811022094'
const EZ_FONDUE = 'https://www.tiktok.com/@emmezhou/video/7621676619437985038'
const EZ_MIU = 'https://www.tiktok.com/@emmezhou/video/7594215606451309838'
const EZ_JELLY = 'https://www.tiktok.com/@emmezhou/video/7459593974710390062'
const EZ_NUT = 'https://www.nutcake.com/creators/emmezhou'

const CO_MJ = 'https://mejuri.substack.com/p/makers-in-residence-karina-black'
const CO_WEL = 'https://karinaablackk.substack.com/p/welcome-to-the-world-of-cosa'
const CO_EST = 'https://karinaablackk.substack.com/p/my-pottery-stenciling-technique'
const CO_NEWS = 'https://karinaablackk.substack.com/p/big-news'
const CO_CC = 'https://concretecollectivenyc.com/blogs/consider-with-concrete-collective/consider-with-karina-black'
const SUB = 'https://substack-post-media.s3.amazonaws.com/public/images'

const VE = 'https://www.verti-ceramics.sk/'
const VE_HEAVEN = 'https://www.verti-ceramics.sk/heaven/'
const VE_INNO = 'https://www.verti-ceramics.sk/innocence/'
const VE_SHOP = 'https://cdn.myshoptet.com/usr/www.verti-ceramics.sk/user/shop/detail'

const JO_M35 = 'https://m35.no/en/collections/jossolini'
const JO_1 = 'https://www.1stdibs.com/furniture/lighting/table-lamps/handmade-ceramic-table-lamp-norwegian-artist-jossolini/id-f_36062132/'
const JO_2 = 'https://www.1stdibs.com/furniture/lighting/table-lamps/handmade-ceramic-table-lamp-norwegian-artist-jossolini/id-f_36517172/'
const JO_LUZ = 'https://www.1stdibs.com/creators/jossolini/furniture/lighting/'
const D1 = 'https://a.1stdibscdn.com'

const NG = 'https://www.pakamera.pl/ng-autorska-ceramika-0_s12145966.htm'
const NG_KRAB = 'https://www.pakamera.pl/talerz-z-krabem-nr3004714.htm'
const NG_KON = 'https://www.pakamera.pl/kuchnia-czajniki-dzbanki-imbryk-recznie-malowany-kon-nr2944755.htm'
const NG_DEL = 'https://www.pakamera.pl/mlecznik-sosjerka-ceramiczna-z-motywem-dylfina-nr4118261.htm'

const RL = 'https://www.rikkelaursenceramics.com/'
const RL_ABOUT = 'https://www.rikkelaursenceramics.com/about'
const RL_CV = 'https://www.rikkelaursenceramics.com/cv'
const RL_HF = 'https://www.homofaber.com/en/artisans/rikke_laursen-ceramics-copenhagen'
const HF = 'https://api.homofaber.com/uploads'

const OM_SOBRE = 'https://oleemaatee.com/pages/about-us'
const OM_AURA = 'https://oleemaatee.com/products/totem-pole-aura-42'
const OM_ALAYA = 'https://alayaartistry.com/partner/olee-maatee/'
const OM_LAGAVI = 'https://www.lagavi.com/collections/olee-maatee'

export const ARTISTAS_LEVA6: [string, A][] = [
  ['art-emmezhou', {
    ...vazio,
    nome: 'Emme Zhou', pais: ['Estados Unidos'], atuacao: 'Estados Unidos (cidade não informada); ateliê montado em casa', nascimento: 'Não informado',
    especialidade: 'Cerâmica funcional que imita objetos do cotidiano e da cultura pop: bolsa de grife, pelúcia, casinha do Snoopy, tigela de lavar frutas',
    linguagem: 'Brincadeira com objetos conhecidos: pega uma bolsa Miu Miu, um morango de pelúcia da Jellycat ou um conjunto de fondue e refaz em barro, quase sempre com uso. Mostra o processo inteiro em vídeo, da modelagem ao esmalte.',
    bio: 'Faz cerâmica como hobby e ficou conhecida pelos vídeos do processo no TikTok e no Instagram, onde tem mais de 800 mil seguidores (Nutcake, set. 2026). Segundo o mesmo perfil, montou um ateliê de cerâmica em casa depois de se mudar.\n\nTem uma série chamada "functional pottery" (cerâmica funcional), numerada por dias: o dia 11 foi um conjunto de fondue e o dia 13 uma tigela de lavar frutas vermelhas. Também refez em cerâmica a bolsa Wander da Miu Miu, o morango e a baguete de pelúcia da Jellycat. Não achamos site, loja, matéria ou entrevista; as informações vêm das legendas dela.',
    caracteristicas: ['Objetos famosos refeitos em barro', 'Quase sempre com uso (tigela, vaso, fondue)', 'Processo mostrado em vídeo', 'Pergunta ao público a próxima peça e a cor do esmalte', 'Cores doces e brilhantes'],
    afinidade: 'Humor de cultura pop aplicado a peça útil: o objeto engraçado continua servindo para alguma coisa.',
    analise: {
      formas: 'Cópias fiéis de objetos conhecidos (a bolsa com o matelassê, a casinha com telhado e enfeites), em escala de uso.',
      texturas: 'Relevos modelados que imitam outro material: tecido acolchoado, pelúcia, madeira.',
      paleta: 'Rosa, vermelho, azul-claro e amarelo, em esmaltes brilhantes.',
      reconhecivel: 'Um objeto que você reconhece na hora, mas feito de cerâmica.',
    },
    processos: [
      v('Série funcional', 'Faz uma série numerada de "functional pottery": o dia 11 foi um conjunto de fondue e o dia 13 uma tigela de lavar frutas vermelhas.', EZ_BERRY),
      v('Esmalte', 'Pergunta aos seguidores a cor do esmalte antes de esmaltar (caso da bolsa Miu Miu) e publica vídeos de esmaltação.', EZ_MIU),
      leitura('Construção', 'As legendas não dizem a técnica. Pelos vídeos, mistura torno e construção manual, com detalhes modelados à parte.'),
    ],
    estudar: ['Escolher um objeto famoso e decidir que uso ele ganha em cerâmica.', 'Imitar a textura de outro material (tecido, pelúcia) no barro.', 'Série numerada como disciplina de produção.'],
    falas: [
      fala('Dia 13 de cerâmica funcional: a TIGELA DE LAVAR FRUTAS que viralizou!', 'Day 13 of functional pottery: the VIRAL BERRY WASHING BOWL!!', EZ_BERRY, 'TikTok (legenda)'),
      fala('De que cor eu esmalto minha bolsa Miu Miu de cerâmica?!', 'What color should I glaze my ceramic Miu Miu bag?!!', EZ_MIU, 'TikTok (legenda)'),
      fala('Fiz um MORANGO JELLYCAT de cerâmica!', 'I made a ceramic JELLYCAT STRAWBERRY!!', EZ_JELLY, 'TikTok (legenda)'),
    ],
    fontes: [f('emme zhou — TikTok', EZ_TT, 'Redes'), f('Day 11 of functional pottery: a fondue set — TikTok', EZ_FONDUE, 'Vídeos'), f('@emmezhou — Nutcake', EZ_NUT, 'Perfis')],
    instagram: 'emmezhou',
    tecnicas: ['Modelagem', 'Torno'], esmaltes: ['Esmaltes brilhantes coloridos'],
    tiposObra: ['Utilitários', 'Vasos', 'Objetos de cultura pop'], esteticas: ['Lúdica', 'Pop', 'Bem-humorada'],
    tags: ['estados unidos', 'cultura pop', 'funcional', 'redes sociais', 'sem fotos'],
    relacionados: ['art-cosa', 'art-verti'],
  }],
  ['art-cosa', {
    ...vazio,
    nome: 'COSA (Karina Black)', pais: ['Estados Unidos'], atuacao: 'Los Angeles (Silver Lake; loja-ateliê em Virgil Village desde 2025)', nascimento: 'Não informado',
    especialidade: 'Bandejas e xícaras de grés com letras escritas à mão: cartas, receitas e recados guardados em cerâmica',
    linguagem: 'A cerâmica como arquivo afetivo: bandejas onduladas que parecem folhas de papel, com caligrafia de verdade (um bilhete, uma receita de família), e xícaras com letreiro de café parisiense. Branco quente, preto e um pouco de azul.',
    bio: 'Trabalhou cerca de sete anos com redes sociais e marketing digital (moda, beleza, estilo de vida) e abriu a própria agência em 2020. Precisava de objetos para fotos, e a irmã sugeriu que ela mesma fizesse em barro: ganhou um torno e argila e fez aulas num ateliê do bairro (Studio Notes by COSA, 2025).\n\nPassou a se dedicar só à cerâmica em novembro de 2024 (Mejuri). Antes da loja, alugava espaço de forno no Still Life, no Arts District. Em julho de 2025 anunciou a loja da COSA em Virgil Village, entre Silver Lake e East Hollywood (Studio Notes by COSA).\n\nEm 2026 fez a segunda residência "Makers in Residence" da Mejuri, em Century City, com a instalação "48 Eternal Notes": caligrafias guardadas, impressas em bandejas de joias moldadas como cartas (Mejuri).',
    caracteristicas: ['Bandeja ondulada que parece carta', 'Caligrafia real de quem encomenda', 'Letras aplicadas com estêncil', 'Xícaras com letreiro de café', 'Grés de tom creme'],
    afinidade: 'O objeto como lembrança: a peça guarda a letra de alguém, como um bilhete que não se perde.',
    analise: {
      formas: 'Placas finas de borda ondulada, como papel amassado; xícaras e pires de torno.',
      texturas: 'Superfície lisa e brilhante; o relevo é só a ondulação da borda.',
      paleta: 'Creme e branco com escrita preta ou azul-marinho.',
      composicao: 'Texto centralizado ou em diagonal, como numa carta de verdade.',
      reconhecivel: 'Bandeja creme ondulada com um recado escrito à mão.',
    },
    processos: [
      v('Argila', 'Trabalha com grés (stoneware).', CO_MJ),
      v('Escrita com estêncil', 'Em 2023 queria letras delicadas nas xícaras, "como tiradas de um café parisiense". Testou papel transfer, decalque a lápis e estêncil adesivo sem conseguir linhas limpas, e depois de quase um ano achou um método "emprestado de outro meio". O passo a passo está no texto pago da newsletter dela.', CO_EST),
      v('Caligrafia guardada', 'Na instalação "48 Eternal Notes", caligrafias arquivadas foram impressas em bandejas de joias moldadas como cartas.', CO_MJ),
      v('Forno', 'Antes da loja própria, queimava em forno alugado no Still Life, no Arts District de Los Angeles.', CO_NEWS),
      leitura('Esmalte', 'As fontes não citam esmaltes. Pelas fotos, transparente brilhante sobre o grés claro, com a escrita por baixo.'),
    ],
    estudar: ['Estêncil para letras finas: o que ela testou e por que não funcionou.', 'Placa ondulada que lembra papel.', 'Peça de encomenda com a letra do cliente.'],
    falas: [
      fala('Quando minhas mãos tocaram o barro, pareceu tão intuitivo e natural, quase uma segunda natureza.', 'Once my hands touched the clay, it felt so intuitive and natural, like second nature.', CO_MJ, 'Mejuri (2026)'),
      fala('Ser arquivista da própria vida e manter por perto as coisas que mais importam.', 'To be an archivist of your own life and keep the things that mean the most to you close.', CO_MJ, 'Mejuri (2026)'),
      fala('Ele nos convida a deixar nossa marca em objetos que vão durar mais do que nós.', 'It invites us to leave our mark through objects that will outlive us.', CO_WEL, 'Studio Notes by COSA (2025)'),
      fala('Nada me dava as linhas limpas que eu sonhava.', 'Nothing gave me the clean lines I was dreaming of.', CO_EST, 'Studio Notes by COSA (2025)'),
      fala('Trabalhar com barro tem sido minha forma preferida de me expressar.', 'Working with clay has been my favorite form of expressing myself.', CO_CC, 'Concrete Collective (2024)'),
    ],
    publicacoes: [f('Makers in Residence: Karina Black — Mejuri', CO_MJ, 'Reportagens', '2026'), f('Welcome to the world of COSA — Studio Notes by COSA', CO_WEL, 'Textos da artista', '2025'), f('My Pottery Stenciling Technique — Studio Notes by COSA', CO_EST, 'Textos da artista', '2025'), f('Big News — Studio Notes by COSA', CO_NEWS, 'Textos da artista', '2025'), f('Consider with Karina Black — Concrete Collective', CO_CC, 'Entrevistas', '2024')],
    instagram: 'cosa__ceramica',
    tecnicas: ['Torno', 'Placas', 'Estêncil'], materiais: ['Grés'],
    tiposObra: ['Bandejas', 'Xícaras', 'Objetos de lembrança'], esteticas: ['Afetiva', 'Delicada', 'Tipográfica'],
    tags: ['estados unidos', 'los angeles', 'caligrafia', 'estêncil', 'encomendas'],
    relacionados: ['art-verti', 'art-emmezhou'],
  }],
  ['art-verti', {
    ...vazio,
    nome: 'Verti Ceramics', pais: ['Eslováquia'], atuacao: 'Košice, Eslováquia (pequeno ateliê)', nascimento: 'Não informado (o site dá como contato Ing. Martina Helcmanovská)',
    especialidade: 'Copinhos e canecas de argila pontilhada com flores, frutas e bichinhos em relevo',
    linguagem: 'Copos pequenos em argila clara com pintinhas, com motivos aplicados em relevo e pintados: limões, morangos, flores e abelhas; no Natal, guirlandas e bonecos de gengibre. Coleções com nomes de clima (Heaven, Cotton, Sakura, Pink Waves).',
    bio: 'Ateliê pequeno em Košice, na Eslováquia, que faz cerâmica decorativa e utilitária em pequenas quantidades (site da Verti). O site indica como responsável Ing. Martina Helcmanovská.\n\nVende canecas (com e sem alça), tigelas, castiçais, pratos, vasos e enfeites de pendurar, organizados em coleções: Alchemist, Cookie, Cotton, Frozen, Heaven, Innocence, Magic, Pink Sands, Pink Waves, Pumpkins, Sakura e Watercolor Serotonin. Em dezembro de 2026 as canecas da coleção Cookie (Natal) estavam esgotadas, com preços de 34 a 66 euros (site da Verti).',
    caracteristicas: ['Copinhos sem alça, de 200 ml', 'Motivos em relevo aplicados e pintados', 'Argila clara com pintinhas', 'Coleções temáticas por estação', 'Peças únicas, em pequena quantidade'],
    afinidade: 'O relevo aplicado como ilustração: cada copo vira um pequeno jardim.',
    analise: {
      formas: 'Copos baixos e arredondados, de parede reta ou bojuda, que empilham.',
      texturas: 'Fundo liso com pintinhas escuras; flores, frutas e folhas em relevo.',
      paleta: 'Bege claro com amarelo-limão, vermelho-morango, verde-folha e branco; nas coleções brancas, esmalte branco com pontos de cor.',
      composicao: 'Um motivo principal de um lado do copo, às vezes um ramo que dá a volta.',
      reconhecivel: 'Copinho bege pontilhado com limões ou morangos em relevo e uma abelhinha.',
    },
    processos: [
      v('Produção', 'Peças feitas à mão, em pequenas quantidades, num ateliê pequeno em Košice.', VE),
      v('Esmalte branco', 'A coleção Heaven usa "nuvenzinhas" de esmalte branco com acentos de cor; a Innocence, um acabamento especial de esmalte branco.', VE_HEAVEN),
      leitura('Relevo', 'O site não explica a técnica. Pelas fotos, os motivos são modelados à parte, colados no copo ainda cru e pintados com engobe ou esmalte colorido.'),
      leitura('Argila', 'O site não diz a massa. As pintinhas sugerem argila com manganês ou esmalte pontilhado (speckled).'),
    ],
    estudar: ['Aplicar motivos em relevo no copo cru sem trincar na secagem.', 'Argila ou esmalte pontilhado como fundo neutro.', 'Coleção sazonal com o mesmo formato de copo.'],
    falas: [
      fala('A cerâmica única, decorativa e utilitária da verti ceramics nasce num pequeno ateliê em Košice.', 'Unikátna dekoračná a úžitková keramika verti ceramics vzniká v malom ateliéri v Košiciach.', VE, 'Site da Verti'),
      fala('Cada peça é diferente, um original único, assim como você.', 'Každý kúsok je iný a jedinečný originál — rovnako ako vy', VE, 'Site da Verti'),
      fala('Cerâmica envolta em nuvenzinhas de esmalte branco com delicados acentos de cor.', 'Keramika zahalená do obláčikov bielej glazúry s jemnými farebnými akcentmi.', VE_HEAVEN, 'Site da Verti (coleção Heaven)'),
      fala('Pura inocência escondida num acabamento especial de esmalte branco.', 'Čistá nevinnosť ukrytá v špeciálnom prevedení bielej glazúry', VE_INNO, 'Site da Verti (coleção Innocence)'),
    ],
    series: [
      { nome: 'Cookie', desc: 'Natal: guirlandas, bonecos e guirlandas de gengibre em relevo' },
      { nome: 'Heaven', url: VE_HEAVEN, desc: 'Esmalte branco em "nuvens", com acentos de cor' },
      { nome: 'Innocence', url: VE_INNO, desc: 'Acabamento especial de esmalte branco' },
    ],
    fontes: [f('verti ceramics — loja oficial', VE, 'Site oficial')],
    site: VE, instagram: 'verti_ceramics',
    tecnicas: ['Relevo aplicado', 'Pintura'], esmaltes: ['Esmalte branco', 'Cores pintadas nos relevos'],
    tiposObra: ['Copos e canecas', 'Tigelas', 'Castiçais', 'Enfeites'], esteticas: ['Delicada', 'Afetiva', 'Ilustrada'],
    tags: ['eslováquia', 'relevo', 'frutas', 'flores', 'abelhas'],
    relacionados: ['art-cosa', 'art-ngceramika'],
  }],
  ['art-jossolini', {
    ...vazio,
    nome: 'Jossolini (Johanne Birkeland)', pais: ['Noruega'], atuacao: 'Oslo (ateliê na Kroloftet) e Hvasser, município de Færder, Noruega', nascimento: 'Não informado',
    especialidade: 'Luminárias de grés com "duas pernas", de formas sinuosas, decoradas com listras e bolinhas pretas',
    linguagem: 'A base da luminária como um corpo que se equilibra: formas que entram e saem do prumo, com movimentos de gente ou de bicho. A decoração gráfica (listras, bolinhas, preto sobre branco) funciona como uma pele que dá movimento à forma.',
    bio: 'Ceramista e artista norueguesa que assina como Jossolini. Tem certificado de ofício em cerâmica, formação acadêmica e experiência na indústria privada. Faz tudo nos próprios ateliês, em Hvasser e na Kroloftet, em Oslo: desenho, modelagem e queima de cada peça (galeria M35).\n\nVende luminárias, castiçais, mesas laterais e tigelas pela 1stdibs, como peças únicas feitas sob encomenda em 5 a 6 semanas (1stdibs).',
    caracteristicas: ['Luminárias de "duas pernas"', 'Formas fora do prumo, como corpos', 'Listras e bolinhas pretas', 'Grés branco com esmalte preto fosco', 'Construção com rolos'],
    afinidade: 'Luminária como escultura com personalidade, na linha de Carmen D\'Apollonio, mas com decoração gráfica em preto e branco.',
    analise: {
      formas: 'Bases altas (até 56 cm) e estreitas, de duas pernas, que se inclinam e se retorcem.',
      texturas: 'Superfície lisa, fosca; marcas leves da construção com rolos.',
      paleta: 'Branco do grés com preto fosco; algumas peças em vermelho fosco.',
      composicao: 'Listras que seguem a curva da forma ou bolinhas espalhadas.',
      reconhecivel: 'Luminária sinuosa de duas pernas com listras pretas.',
    },
    processos: [
      v('Técnicas', 'Trabalha com torno, beliscão e rolos, em porcelana e grés.', JO_M35),
      v('Construção', 'A base da luminária é construída com rolos de barro feitos à mão, em grés branco.', JO_1),
      v('Decoração', 'Decorada à mão com esmalte preto fosco; há peças com esmalte vermelho fosco.', JO_1),
      v('Queima', 'Queima em forno elétrico a 1240 °C.', JO_1),
    ],
    estudar: ['Forma de duas pernas que se sustenta na queima.', 'Listra que acompanha a curva e reforça o movimento.', 'Esmalte preto fosco sobre grés branco a 1240 °C.'],
    falas: [
      fala('Tento trazer algo de brincalhão para os objetos funcionais.', 'I try to bring something playful into functional objects.', JO_1, '1stdibs (texto da artista)'),
      fala('É ao mesmo tempo uma escultura e um objeto funcional.', 'It is both a sculptural art piece and a functional object.', JO_1, '1stdibs (texto da artista)'),
      fala('Penso a decoração como uma pele, que ajuda a animar a forma e capturar seu movimento.', 'The decoration I think of as a skin, that adds to animating the form, capturing its motion.', JO_1, '1stdibs (texto da artista)'),
    ],
    fontes: [f('Johanne Birkeland — Jossolini — M35', JO_M35, 'Galerias'), f('Jossolini — luminárias na 1stdibs', JO_LUZ, 'Lojas')],
    instagram: 'jossolini',
    tecnicas: ['Rolos', 'Torno', 'Beliscão'], materiais: ['Grés branco', 'Porcelana'], esmaltes: ['Preto fosco', 'Vermelho fosco'], queimas: ['Alta temperatura (1240 °C, forno elétrico)'],
    tiposObra: ['Luminárias', 'Castiçais', 'Mesas', 'Tigelas'], esteticas: ['Gráfica', 'Escultórica', 'Design de autor'],
    tags: ['noruega', 'luminária', 'preto e branco', 'listras', 'bolinhas'],
    relacionados: ['art-dapollonio', 'art-wildorange'],
  }],
  ['art-ngceramika', {
    ...vazio,
    nome: 'NG autorska ceramika', pais: ['Polônia'], atuacao: 'Polônia (cidade não informada)', nascimento: 'Não informado (a loja não diz o nome da ceramista)',
    especialidade: 'Peças utilitárias com bichos do mar modelados em relevo: polvos, baleias, golfinhos, caranguejos',
    linguagem: 'O bicho modelado inteiro, abraçado à peça: um caranguejo sobre o prato, um golfinho na leiteira. Esmaltes em tons de mar (turquesa, azul, azul-marinho) contra o bicho em cor quente.',
    bio: 'Ceramista polonesa formada em Educação Artística em Artes Visuais pela Escola Superior Estatal Profissional de Głogów. Diz que faz sobretudo bijuteria de cerâmica e que todas as peças, do projeto ao produto final, são de autoria dela (loja na Pakamera).\n\nNa loja aparecem leiteira e caneca com golfinho, prato com caranguejo e um bule de 1 litro pintado com um cavalo. As peças são feitas à mão, sem molde nem modelo. Não achamos o nome completo da autora nem site próprio.',
    caracteristicas: ['Bichos do mar modelados sobre a peça', 'Feito à mão, sem molde', 'Esmaltes turquesa e azul', 'Peças utilitárias (prato, bule, leiteira, caneca)', 'Também faz bijuteria de cerâmica'],
    afinidade: 'O bicho como alça e como decoração ao mesmo tempo: a peça vira cena do fundo do mar.',
    analise: {
      formas: 'Pratos, bules e leiteiras de forma simples, com o bicho modelado por cima.',
      texturas: 'Relevo forte do bicho (patas, tentáculos) sobre fundo liso.',
      paleta: 'Turquesa, azul e azul-marinho no fundo; o bicho em verde, marrom ou vermelho.',
      reconhecivel: 'Peça azul do mar com um bicho marinho agarrado nela.',
    },
    processos: [
      v('Construção', 'O prato com caranguejo foi feito à mão, sem forma nem modelo, por isso é único.', NG_KRAB),
      v('Esmaltes', 'A leiteira tem esmalte em tons de turquesa, "inspirado no oceano e no amor por seus habitantes".', NG_DEL),
      v('Pintura', 'O bule de 1 litro foi esmaltado em azul-marinho e azul, com um cavalo pintado à mão.', NG_KON),
    ],
    estudar: ['Bicho modelado que serve de alça ou de borda.', 'Esmalte de fundo "de mar" contra o bicho em cor quente.'],
    falas: [
      fala('O prato foi feito à mão, sem usar forma nem modelo, por isso é irrepetível e único.', 'Talerz został wykonany ręcznie bez użycia formy czy wzoru przez co jest niepowtarzalny i unikatowy.', NG_KRAB, 'Pakamera (texto da ceramista)'),
      fala('Faço as peças com as próprias mãos, do começo até o produto pronto.', 'Prace wykonuje własnoręcznie od początku aż po gotowy produkt.', NG_KON, 'Pakamera (texto da ceramista)'),
      fala('A leiteira foi coberta com esmalte em tons de turquesa, inspirado no oceano e no amor por seus habitantes.', 'Mlecznik został pokryty szkliwem odcieniach turkusu inspirowany oceanem i miłością do jego mieszkańców.', NG_DEL, 'Pakamera (texto da ceramista)'),
    ],
    fontes: [f('NG autorska ceramika — loja na Pakamera', NG, 'Lojas')],
    instagram: 'ng_autorska_ceramika',
    tecnicas: ['Modelagem', 'Pintura à mão'], esmaltes: ['Turquesa', 'Azul', 'Azul-marinho'],
    tiposObra: ['Pratos', 'Bules', 'Leiteiras', 'Canecas', 'Bijuteria'], esteticas: ['Naturalista', 'Marinha'],
    tags: ['polônia', 'bichos do mar', 'polvo', 'golfinho', 'caranguejo'],
    relacionados: ['art-verti', 'art-helenburgess'],
  }],
  ['art-rikkelaursen', {
    ...vazio,
    nome: 'Rikke Laursen', pais: ['Dinamarca'], atuacao: 'Copenhague', nascimento: 'Não informado',
    especialidade: 'Esculturas de grés construídas com rolos, de formas botânicas e orgânicas, com folhas finíssimas',
    linguagem: 'Formas de planta, flor e folha que crescem por camadas, com bordas finas como papel. Peças brancas, pretas e esmaltadas a pincel.',
    bio: 'Trabalhou no setor financeiro e pintou quadros abstratos por cerca de 20 anos. Fez uma oficina de cerâmica para iniciantes em setembro de 2019 e, a partir de 2020, passou a se dedicar ao barro e a dar aulas; a primeira exposição de cerâmica foi em novembro de 2020 (Homo Faber; site da artista).\n\nExpôs na Kunstnernes Efterårsudstilling (2022), na Galleri KBH Kunst (2023 e 2024), na ARTVILNIUS (Lituânia, 2025), na Art Herning (2026), em individual na GalleriNB (janeiro de 2026) e no Homo Faber, em Veneza (setembro de 2026) (CV no site da artista).',
    caracteristicas: ['Construção com rolos', 'Folhas abertas até ficarem finas como papel', 'Formas botânicas', 'Esmalte aplicado a pincel', 'Grés branco ou preto'],
    afinidade: 'A forma que cresce como planta, folha por folha, a partir de um gesto repetido.',
    analise: {
      formas: 'Volumes de flor e folhagem, com muitas lâminas que se abrem para fora.',
      texturas: 'Bordas finas e onduladas; a repetição das folhas cria a textura.',
      paleta: 'Branco, preto ("black diamond") e esmaltes coloridos a pincel.',
      reconhecivel: 'Escultura que parece uma flor ou um repolho aberto, com folhas finíssimas.',
    },
    processos: [
      v('Construção', 'Constrói à mão pelo método tradicional de rolos; as folhas em forma de dedo são abertas até ficarem finas como papel.', RL_HF),
      v('Esmalte', 'Todas as esculturas são esmaltadas à mão, com pincel.', RL_ABOUT),
      v('Argila', 'Usa grés, escolhido pela facilidade de construir e pela cor.', RL_HF),
      v('Queima', 'Queima em alta temperatura (sem temperatura informada).', RL_HF),
    ],
    estudar: ['Abrir folhas finas sem que desabem na secagem.', 'Repetição de um módulo (a folha) para fazer a forma crescer.', 'Esmaltar escultura a pincel.'],
    falas: [
      fala('Eu fico totalmente absorvida pelo barro.', 'I get totally consumed by clay.', RL_HF, 'Homo Faber'),
      fala('Deixo cada peça evoluir num diálogo intuitivo com o próprio material.', 'I allow each piece to evolve through an intuitive dialogue with the material itself,', RL_HF, 'Homo Faber'),
      fala('O que mais me importa é se o barro é bom para construir, e a cor dele.', 'I mostly care about the buildable quality of the clay, as well as its colour.', RL_HF, 'Homo Faber'),
      fala('Trabalhei no setor financeiro, fazendo o que eu achava ser o emprego dos meus sonhos.', 'I worked in the financial sector, doing what I thought was my dream job', RL_HF, 'Homo Faber'),
      fala('Todas as esculturas são esmaltadas à mão, com pincel.', 'All sculptures are hand-glazed with a brush.', RL_ABOUT, 'Site da artista'),
    ],
    publicacoes: [f('Rikke Laursen — Homo Faber', RL_HF, 'Entrevistas', '2026')],
    fontes: [f('Rikke Laursen — site oficial', RL, 'Site oficial'), f('Rikke Laursen — CV', RL_CV, 'Site oficial')],
    site: RL, instagram: 'rikkelaursenceramics',
    tecnicas: ['Rolos', 'Construção manual'], materiais: ['Grés', 'Grés preto'], esmaltes: ['Esmalte a pincel', 'Black diamond'], queimas: ['Alta temperatura'],
    tiposObra: ['Esculturas', 'Vasos'], esteticas: ['Orgânica', 'Botânica', 'Escultórica'],
    tags: ['dinamarca', 'copenhague', 'rolos', 'botânica'],
    relacionados: ['art-jossolini', 'art-oleemaatee'],
  }],
  ['art-oleemaatee', {
    ...vazio,
    nome: 'Olee Maatee (Bharati Pitre)', pais: ['Índia'], atuacao: 'Devrukh, Ratnagiri, Konkan (ateliê de produção) e Pune (espaço de visitas), Maharashtra, Índia', nascimento: 'Não informado',
    especialidade: 'Peças de parede, vasos, tigelas e totens de grés com texturas de crescimento: pontos, espinhos, grades e camadas',
    linguagem: 'Natureza que cresce sem linha reta: esferas e conchas de parede cobertas de pontinhos, espinhos ou franjas, com uma abertura no meio; totens de esferas empilhadas. Fundo neutro com uma cor forte (azul, vermelho, verde).',
    bio: 'Estúdio de produção cerâmica fundado pela artista e escultora Bharati Pitre, de Pune; o filho, Varun Pitre, colabora (Lagavi). Fica em Devrukh, na região de Konkan, e trabalha com artesãos formados na DeCAD, a faculdade de arte e design de Devrukh. O projeto é uma iniciativa do CREDAR (Centro de Empreendedorismo Rural), apoiado pela Pitre Foundation (Alaya Artistry, Lagavi).\n\nFaz obras de arte (vasos, colecionáveis, totens, esculturas, peças de parede) e louça de mesa. As séries têm nomes como Growth (formas numeradas), Abundance, Aura, Bounty, Rhythm e Indigo (site do estúdio, Alaya Artistry). As texturas, esmaltes e acabamentos são desenvolvidos no próprio ateliê.',
    caracteristicas: ['Peças de parede com abertura central', 'Superfície coberta de pontos, espinhos ou franjas', 'Totens de esferas empilhadas', 'Torno e construção manual juntos', 'Texturas e esmaltes desenvolvidos no ateliê'],
    afinidade: 'A repetição de um gesto pequeno (o ponto, o espinho) até virar uma forma que parece viva, como em Rikke Laursen.',
    analise: {
      formas: 'Meias-esferas e conchas para parede, tigelas e esferas empilhadas em totens de até 2 m.',
      texturas: 'Pontos em relevo, espinhos, grades e franjas aplicados em toda a superfície.',
      paleta: 'Bege, terracota e verde-acinzentado, com acentos de azul-cobalto e vermelho.',
      composicao: 'Peças em conjunto na parede, como uma coleção de sementes ou ouriços.',
      reconhecivel: 'Esfera de parede coberta de pontinhos ou espinhos, com um "olho" aberto no meio.',
    },
    processos: [
      v('Construção', 'Une torno e construção manual, equilibrando estrutura e espontaneidade.', OM_SOBRE),
      v('Superfície', 'Pesquisa de superfície própria: texturas, esmaltes e acabamentos desenvolvidos no ateliê.', OM_SOBRE),
      v('Argila e queima', 'Grés de alta temperatura; os totens são montados com seções empilhadas num eixo de metal sobre base de aço.', OM_AURA),
      v('Padronagem', 'Na série Aura, cada esfera é padronizada à mão com grades que mudam e pontos agrupados.', OM_AURA),
    ],
    estudar: ['Textura de pontos ou espinhos aplicada em toda a peça.', 'Peça de parede com abertura central.', 'Totem de módulos empilhados num eixo de metal.'],
    falas: [
      fala('Fundada pela artista Bharati Pitre, nossa prática nasce de uma relação próxima com o barro.', 'Founded by artist Bharati Pitre, our practice is shaped through a close engagement with clay', OM_SOBRE, 'Site do estúdio'),
      fala('Unindo torno e construção manual, equilibra estrutura e espontaneidade.', 'Drawing from wheel throwing and hand-building, it balances structure and spontaneity.', OM_SOBRE, 'Site do estúdio'),
      fala('Cada esfera é padronizada à mão com grades que mudam e pontos agrupados, precisa mas humana.', 'Each sphere is hand-patterned with shifting grids and gathered dots, precise yet human.', OM_AURA, 'Site do estúdio (Aura)'),
    ],
    series: [
      { nome: 'Growth', desc: 'Formas numeradas (Form 35 a 46 e seguintes)' },
      { nome: 'Aura', url: OM_AURA, desc: 'Totens de esferas com grades e pontos' },
      { nome: 'Abundance' }, { nome: 'Bounty' }, { nome: 'Rhythm' }, { nome: 'Indigo' },
    ],
    fontes: [f('Olee Maatee — Our Story', OM_SOBRE, 'Site oficial'), f('Olee Maatee — Alaya Artistry', OM_ALAYA, 'Galerias'), f('Olee Maatee — Lagavi', OM_LAGAVI, 'Lojas')],
    site: 'https://oleemaatee.com/', instagram: 'oleemaatee',
    tecnicas: ['Torno', 'Construção manual', 'Textura aplicada'], materiais: ['Grés'], esmaltes: ['Esmaltes desenvolvidos no ateliê'], queimas: ['Alta temperatura'],
    tiposObra: ['Peças de parede', 'Vasos', 'Tigelas', 'Totens', 'Louça de mesa'], esteticas: ['Orgânica', 'Texturizada', 'Escultórica'],
    tags: ['índia', 'textura', 'parede', 'totem'],
    relacionados: ['art-rikkelaursen'],
  }],
]

export const OBRAS_LEVA6: [string, O][] = [
  ['obra-cosa-carta', { artistaId: 'art-cosa', titulo: 'Bandeja-carta "You & I Forever"', materiais: 'Grés', imagem: `${SUB}/51b5aab7-ad84-4955-aa42-d381557e22e2_2676x3567.jpeg`, fonte: CO_WEL, credito: 'Karina Black / COSA, via Studio Notes by COSA' }],
  ['obra-cosa-receita', { artistaId: 'art-cosa', titulo: 'Receita escrita à mão em bandeja', materiais: 'Grés', imagem: `${SUB}/74a51694-398e-4774-9bab-fac22653d4ce_1205x1756.jpeg`, fonte: CO_MJ, credito: 'Karina Black / COSA, via Mejuri' }],
  ['obra-cosa-48notes', { artistaId: 'art-cosa', titulo: '48 Eternal Notes', ano: '2026', notas: 'Instalação na Mejuri de Century City: caligrafias guardadas em bandejas de joias moldadas como cartas.', imagem: `${SUB}/a4aabb24-d261-49b3-83cf-0ef5d461cecb_1206x1429.jpeg`, fonte: CO_MJ, credito: 'Karina Black / COSA, via Mejuri' }],
  ['obra-cosa-xicaras', { artistaId: 'art-cosa', titulo: 'Xícaras com letreiro', materiais: 'Grés', imagem: `${SUB}/b03cb3a0-33fc-4dae-a424-b2f9d9d26670_1535x2279.jpeg`, fonte: CO_WEL, credito: 'Karina Black / COSA, via Studio Notes by COSA' }],
  ['obra-cosa-joias', { artistaId: 'art-cosa', titulo: 'Bandeja de joias "You & I Forever"', materiais: 'Grés', imagem: `${SUB}/8e689c71-22aa-4198-b75b-60b7cb19fae8_854x1206.png`, fonte: CO_MJ, credito: 'Karina Black / COSA, via Mejuri' }],
  ['obra-cosa-estencil', { artistaId: 'art-cosa', titulo: 'Estêncil sendo retirado da bandeja', tecnica: 'Estêncil', imagem: `${SUB}/d65c0504-dc8f-4327-ab5c-d2ee05d6cdf8_2966x2373.jpeg`, fonte: CO_EST, credito: 'Karina Black / COSA, via Studio Notes by COSA' }],

  ['obra-verti-cookie-girlanda', { artistaId: 'art-verti', titulo: 'Caneca Cookie, guirlanda de Natal', serie: 'Cookie', dimensoes: '200 ml', imagem: `${VE_SHOP}/273_hrncek-s-uskom-cookie-vianocna-girlanda-200-ml.jpg`, fonte: 'https://www.verti-ceramics.sk/hrncek-s-uskom-cookie-vianocna-girlanda-200-ml-m/', credito: 'verti ceramics (loja oficial)' }],
  ['obra-verti-cookie-arvore', { artistaId: 'art-verti', titulo: 'Caneca Cookie, guirlanda com árvore enfeitada', serie: 'Cookie', dimensoes: '200 ml', imagem: `${VE_SHOP}/1291_hrncek-s-uskom-cookie-vianocna-girlanda-so-zdobenym-stromcekom-200-ml.jpg`, fonte: 'https://www.verti-ceramics.sk/hrncek-s-uskom-cookie-vianocna-girlanda-so-zdobenym-stromcekom-200-ml-m/', credito: 'verti ceramics (loja oficial)' }],
  ['obra-verti-cookie-gengibre', { artistaId: 'art-verti', titulo: 'Copinho Cookie, boneco de gengibre', serie: 'Cookie', dimensoes: '200 ml', imagem: `${VE_SHOP}/1522_hrncek-bez-uska-cookie-pernicek-200-ml.jpg`, fonte: 'https://www.verti-ceramics.sk/hrncek-bez-uska-cookie-pernicek-200-ml-m/', credito: 'verti ceramics (loja oficial)' }],
  ['obra-verti-cookie-lacos', { artistaId: 'art-verti', titulo: 'Copinho Cookie, guirlanda de laços', serie: 'Cookie', dimensoes: '200 ml', imagem: `${VE_SHOP}/207_hrncek-bez-uska-cookie-vianocna-maslickova-girlanda-200-ml.jpg`, fonte: 'https://www.verti-ceramics.sk/hrnceky/', credito: 'verti ceramics (loja oficial)' }],

  ['obra-jossolini-luminaria1', { artistaId: 'art-jossolini', titulo: 'Luminária de mesa', ano: '2023', dimensoes: '55,5 × 29 × 12 cm', materiais: 'Grés branco, esmalte preto fosco', tecnica: 'Rolos', queima: '1240 °C', imagem: `${D1}/handmade-ceramic-table-lamp-by-norwegian-artist-jossolini-for-sale/1121189/f_360621321695819563639/36062132_datamatics.jpeg`, fonte: JO_1, credito: 'Jossolini, via 1stdibs' }],
  ['obra-jossolini-luminaria2', { artistaId: 'art-jossolini', titulo: 'Luminária de mesa', ano: '2023', dimensoes: '56 × 33 × 16 cm', materiais: 'Grés branco, esmalte preto fosco', tecnica: 'Rolos', queima: '1240 °C', imagem: `${D1}/handmade-ceramic-table-lamp-by-norwegian-artist-jossolini-for-sale/f_89612/f_365171721696952480453/f_36517172_1696952481371_bg_processed.jpg`, fonte: JO_2, credito: 'Jossolini, via 1stdibs' }],
  ['obra-jossolini-bolinhas', { artistaId: 'art-jossolini', titulo: 'Luminária de bolinhas', materiais: 'Grés branco, esmalte preto', imagem: `${D1}/archivesE/upload/f_89612/f_520745521789715942051/f7517bd7-0968-4130-8a00-fd9de632066a/IMG_4572_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/table-lamps/polka-dot-desk-lamp-jossolini/id-f_52074552/', credito: 'Jossolini, via 1stdibs' }],
  ['obra-jossolini-listras', { artistaId: 'art-jossolini', titulo: 'Luminária listrada', materiais: 'Grés branco', imagem: `${D1}/archivesE/upload/f_89612/f_520743621789714059847/728a930d-1d6e-4210-b12c-6d326eae868d/IMG_3787_3_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/table-lamps/unique-striped-desk-lamp-jossolini/id-f_52074362/', credito: 'Jossolini, via 1stdibs' }],
  ['obra-jossolini-vermelha', { artistaId: 'art-jossolini', titulo: 'Luminária vermelha', materiais: 'Grés branco, esmalte vermelho fosco', imagem: `${D1}/archivesE/upload/f_89612/f_520682221789663466822/930dfcfa-824a-4fb7-bf65-feea0abfc816/IMG_4741_2_bg_processed.jpg`, fonte: 'https://www.1stdibs.com/furniture/lighting/table-lamps/handcrafted-ceramic-desk-lamp-jossolini/id-f_52068222/', credito: 'Jossolini, via 1stdibs' }],

  ['obra-ng-leiteira-golfinho', { artistaId: 'art-ngceramika', titulo: 'Leiteira com golfinho', dimensoes: '200 ml', esmaltacao: 'Turquesa', imagem: 'https://img.pakamera.net/i1/7/933/kuchnia-czajniki-dzbanki-mlecznik-sosjerka-ceramiczna-z-motywem-dylfina-12145966_59441933.jpg', fonte: NG_DEL, credito: 'NG autorska ceramika, via Pakamera' }],
  ['obra-ng-prato-caranguejo', { artistaId: 'art-ngceramika', titulo: 'Prato com caranguejo', esmaltacao: 'Azul e bege; caranguejo verde e marrom', imagem: 'https://img.pakamera.net/i1/7/032/patery-i-talerze-12145966_14801032.jpg', fonte: NG_KRAB, credito: 'NG autorska ceramika, via Pakamera' }],
  ['obra-ng-bule-cavalo', { artistaId: 'art-ngceramika', titulo: 'Bule pintado com cavalo', dimensoes: '1 litro', esmaltacao: 'Azul-marinho e azul', imagem: 'https://img.pakamera.net/i1/7/167/czajniki-dzbanki-12145966_93044167.jpg', fonte: NG_KON, credito: 'NG autorska ceramika, via Pakamera' }],
  ['obra-ng-caneca-golfinho', { artistaId: 'art-ngceramika', titulo: 'Caneca com golfinho', imagem: 'https://img.pakamera.net/i1/6/178/kuchnia-kubki-kubek-z-motywem-delfina-12145966_71373178.jpg', fonte: NG, credito: 'NG autorska ceramika, via Pakamera' }],

  ['obra-rikkelaursen-lily', { artistaId: 'art-rikkelaursen', titulo: 'Lily Sculpture', ano: '2025', dimensoes: '41 × 37 × 25 cm', materiais: 'Grés preto', esmaltacao: 'Black diamond', imagem: `${HF}/Galleri_NB_9_cc1ed5cdb0.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000003zIxZ2AU', credito: 'Rikke Laursen, via Homo Faber' }],
  ['obra-rikkelaursen-simplicity', { artistaId: 'art-rikkelaursen', titulo: 'White Simplicity Sculpture 259', materiais: 'Grés', imagem: `${HF}/obj_2_DSF_9461_af4c054d0a.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000003YbTG2A0', credito: 'Rikke Laursen, via Homo Faber' }],
  ['obra-rikkelaursen-leaf', { artistaId: 'art-rikkelaursen', titulo: 'White Leaf Sculpture 267', materiais: 'Grés', imagem: `${HF}/obj_1_DSF_9448_dda90f683a.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000003YbTF2A0', credito: 'Rikke Laursen, via Homo Faber' }],
  ['obra-rikkelaursen-various', { artistaId: 'art-rikkelaursen', titulo: 'White Various Sculpture 263', materiais: 'Grés', imagem: `${HF}/obj_3_DSF_9469_27c21b8e34.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000003YbTH2A0', credito: 'Rikke Laursen, via Homo Faber' }],
  ['obra-oleemaatee-aura', { artistaId: 'art-oleemaatee', titulo: 'Totem Aura 42"', serie: 'Aura', dimensoes: '107 cm de altura; base de 40 cm', materiais: 'Grés de alta temperatura, base de aço', imagem: 'https://oleemaatee.com/cdn/shop/files/aura42.jpg?v=1776937628', fonte: OM_AURA, credito: 'Olee Maatee (site oficial)' }],
  ['obra-oleemaatee-aura-detalhe', { artistaId: 'art-oleemaatee', titulo: 'Totem Aura (detalhe)', serie: 'Aura', imagem: 'https://oleemaatee.com/cdn/shop/files/aura42a.jpg?v=1776937626', fonte: OM_AURA, credito: 'Olee Maatee (site oficial)' }],
  ['obra-oleemaatee-lagavi1', { artistaId: 'art-oleemaatee', titulo: 'Peças Olee Maatee (Lagavi, 1)', imagem: 'https://www.lagavi.com/cdn/shop/files/Olee_Maatee_1_1024x1024.jpg?v=1711105842', fonte: OM_LAGAVI, credito: 'Olee Maatee, via Lagavi' }],
  ['obra-oleemaatee-lagavi2', { artistaId: 'art-oleemaatee', titulo: 'Peças Olee Maatee (Lagavi, 2)', imagem: 'https://www.lagavi.com/cdn/shop/files/Olee_Maatee_2_1024x1024.jpg?v=1711105842', fonte: OM_LAGAVI, credito: 'Olee Maatee, via Lagavi' }],
]

export const CAPAS_LEVA6: Record<string, string> = {
  'art-cosa': 'obra-cosa-carta', 'art-verti': 'obra-verti-cookie-gengibre', 'art-jossolini': 'obra-jossolini-listras',
  'art-ngceramika': 'obra-ng-leiteira-golfinho', 'art-rikkelaursen': 'obra-rikkelaursen-lily', 'art-oleemaatee': 'obra-oleemaatee-aura',
}

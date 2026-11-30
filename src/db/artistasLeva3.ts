import type { Artista, Obra, Processo, Fonte, FalaArtista } from './schema'

/**
 * Terceira leva (pedido de 29/11/2026, a partir de um reel com retratos de ateliê): Emily Mullin, Fernanda Pompermayer,
 * Anastasia Gorbunova e Tamara "Solem" Al-Issa. Fontes conferidas em 29/11/2026. O reel serviu só para achar os nomes.
 */
const v = (tema: string, texto: string, fonte?: string): Processo => ({ tema, texto, certeza: 'verificado', fonte })
const leitura = (tema: string, texto: string): Processo => ({ tema, texto, certeza: 'interpretacao' })
const f = (titulo: string, url?: string, tipo?: string, ano?: string): Fonte => ({ titulo, url, tipo, ano })
const fala = (texto: string, original: string, fonte: string, veiculo: string): FalaArtista => ({ texto, original, fonte, veiculo })

type A = Omit<Artista, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'revisadoEm' | 'relacionados'> & { relacionados?: string[] }
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }
const vazio = { tecnicas: [], materiais: [], esmaltes: [], queimas: [], esteticas: [], tiposObra: [], tags: [], publicacoes: [], fontes: [], estudar: [], processos: [], caracteristicas: [] }

const MUL_W = 'https://www.wallpaper.com/art/emily-mullin-get-a-room-ceramic-art'
const MUL_SU = 'https://www.sightunseen.com/2021/04/emily-mullin-flower-sculptures-jack-hanley/'
const MUL_M = 'https://www.maakemagazine.com/emily-mullin'
const POM_HF = 'https://www.homofaber.com/en/artisans/fernanda-pompermayer-ohsm6c'
const POM_S = 'https://www.surfacemag.com/articles/fernanda-pompermayer-studio-rocha-designer-day/'
const GOR_S13 = 'https://space13.gallery/artists/nastya-gorbunova/'
const GOR_TU = 'https://tirageunique.art/artists/1102/'
const GOR_CUBE = 'https://cube.market/artists/anastasiia-gorbunova'
const GOR_BZ = 'https://bizar.art/author/anastasiya-gorbunova-fmpm'
const SOL_SITE = 'https://www.solemceramics.com/'
const SOL_N = 'https://nuvomagazine.com/art/tamara-solem-al-issa-dives-below-the-surface-with-her-ceramics'
const SOL_V = 'https://vogue.ph/lifestyle/art/tamara-solem-al-issa-pottery/'
const SOL_D = 'https://www.dazed.me/dazed-mena-100/tamara-solem-al-issa-the-catharsis-of-ceramic-making'
const SOL_MJ = 'https://mejuri.com/edit/ceramicist-tamara-solem-al-issa-interview-jewelry'
const SOL_SU = 'https://sundays-company.ca/blogs/in-good-company/solem-ceramics'

export const ARTISTAS_LEVA3: [string, A][] = [
  ['art-mullin', {
    ...vazio,
    nome: 'Emily Mullin', pais: ['Estados Unidos'], atuacao: 'Brooklyn, Nova York (ateliê no Brooklyn Navy Yard, dividido com o marido)', nascimento: 'Santa Monica, Califórnia (ano não informado)',
    especialidade: 'Vasos-escultura com "asas" e ornamentos, montados com flores e plantas vivas',
    linguagem: 'Vasos construídos com placas recortadas: um corpo central e "asas" ou alças dos dois lados, inspirados em figurino e ornamento. A superfície traz marcas, linhas e grades da pintura abstrata, e cada peça recebe um arranjo de flores ou galhos.',
    bio: 'Nasceu em Santa Monica, na Califórnia, e cresceu em Los Angeles. Estudou pintura e escultura no Mount Holyoke College, em Massachusetts, e na Goldsmiths, em Londres (Maake). Em 2014 fez um curso livre de cerâmica na LIU Brooklyn (Maake).\n\nVive e trabalha no Brooklyn, em um ateliê que divide com o marido. É representada pela Jack Hanley Gallery, em Nova York, onde fez as individuais "Woman on Top" e "Get a Room" (2021). Expôs também na Tennis Elbow / The Journal Gallery, na Lucien Terras e na Sunday Takeout, e em coletivas na Mrs., na Kate Werble e na Casey Kaplan (Maake).\n\nAs referências vêm do figurino: o guarda-roupa de Grace Jones, vestidos da corte de Mântua, quimonos do período Edo, Erté, Sonia Delaunay, o carnaval caribenho e joias pré-colombianas (Maake, Wallpaper).',
    caracteristicas: ['Asas e alças recortadas dos dois lados', 'Arranjo de flores vivo em cada peça', 'Grades e listras da pintura abstrata', 'Esmalte carregado, com escorridos', 'Prateleiras de aço pintado como suporte'],
    afinidade: 'O vaso tratado como figurino: silhueta, ornamento e cor resolvidos com placas recortadas, e a planta como parte da obra.',
    analise: {
      formas: 'Vasos com corpo central e "asas" ou alças laterais, às vezes em conjuntos de três sobre prateleiras de aço pintado. Peças de 60 a 90 cm de altura.',
      texturas: 'Esmalte espesso que escorre e cede, "como tinta molhada". Reserva de cera que deixa a argila crua aparecer em padrões.',
      paleta: 'Argilas do marrom escuro ao branco. Esmalte branco sobre padrões em reserva, além de azul, pêssego e cores de arlequim nas peças pintadas.',
      composicao: 'Simetria frontal, como uma roupa vista de frente, com padrões de grade, listras, mosaico e losangos.',
      reconhecivel: 'Vasos com asas recortadas, flores e galhos vivos saindo da boca e superfície de padrões gráficos.',
    },
    processos: [
      v('Construção manual', 'Constrói com placas: recorta formas planas de argila e junta as partes (Wallpaper). As asas e apêndices forçam o limite do barro, e rachaduras são comuns.', MUL_W),
      v('Argila', 'As argilas vão do marrom escuro ao branco.', MUL_M),
      v('Acabamentos', 'Sobre a peça biscoitada, aplica um padrão em cera e mergulha no esmalte branco. Na queima, a cera some e revela a argila crua.', MUL_M),
      v('Esmaltes', 'Carrega muito esmalte nos vasos para que escorra e ceda, como tinta molhada.', MUL_SU),
      v('Queima', 'Ao menos duas queimas. Algumas peças não sobrevivem, e há casos de peça grudada na placa do forno.', MUL_M),
      leitura('Esmaltes', 'Nas fotos do ateliê aparecem peças com brilho metálico (lustre ou raku). As fontes consultadas falam de "esmalte de raku" (Wallpaper), mas não descrevem o lustre.'),
    ],
    estudar: ['Construção com placas recortadas para formas com asas.', 'Reserva de cera sobre biscoito e mergulho em esmalte branco.', 'Esmalte carregado de propósito, para escorrer.', 'O vaso pensado junto com o arranjo de plantas e o suporte.'],
    falas: [
      fala('Adoro colagem, Matisse e coisas que são menos que perfeitas.', 'I love collage, Matisse and things that are less than perfect.', MUL_W, 'Wallpaper (2021)'),
      fala('Gosto de manter a superfície dos vasos ligada a motivos da pintura abstrata.', "I like to keep the surface of the vessels connected to motifs from abstract painting", MUL_W, 'Wallpaper (2021)'),
      fala('Adoro carregar muito esmalte nos vasos, para que fiquem escorridos e cedidos, parecendo tinta molhada.', 'I love to heavily load the glaze on the vases so there are drips and sags so it looks like wet paint.', MUL_SU, 'Sight Unseen (2021)'),
      fala('Gosto daquela sensação firme de permanência e de história que vem com um vaso de barro.', 'I like that sturdy sense of permanence and history that comes with a clay vessel.', MUL_M, 'Maake Magazine'),
      fala('Dividimos o ateliê e estamos sempre nos metendo na vida um do outro.', "We share a studio and are always in each other's business.", MUL_SU, 'Sight Unseen (2021)'),
    ],
    series: [{ nome: 'Get a Room', desc: 'Individual na Jack Hanley Gallery, 2021' }, { nome: 'Woman on Top', desc: 'Individual na Jack Hanley Gallery' }],
    publicacoes: [f('Emily Mullin on creating ceramic sculptures with her husband — Wallpaper', MUL_W, 'Reportagens', '2021'), f('Emily Mullin, Get a Room at Jack Hanley — Sight Unseen', MUL_SU, 'Reportagens', '2021'), f('Emily Mullin — Maake Magazine (entrevista)', MUL_M, 'Entrevistas')],
    fontes: [f('Jack Hanley Gallery', 'https://www.jackhanley.com/', 'Galerias')],
    instagram: 'emulli',
    tecnicas: ['Placas', 'Reserva de cera', 'Construção manual'], materiais: ['Argila marrom', 'Argila branca', 'Aço pintado'], esmaltes: ['Esmalte branco', 'Esmalte carregado com escorrido'],
    tiposObra: ['Vasos', 'Esculturas', 'Instalações com plantas'], esteticas: ['Ornamental', 'Figurino', 'Gráfica'],
    tags: ['estados unidos', 'vasos com asas', 'flores'],
  }],
  ['art-pompermayer', {
    ...vazio,
    nome: 'Fernanda Pompermayer', pais: ['Brasil'], atuacao: 'São Paulo (ateliê Studio Rocha)', nascimento: 'Curitiba (ano não informado)',
    especialidade: 'Vasos e objetos escultóricos em nerikomi, com colagem de argilas pigmentadas, vidro, ouro e madrepérola',
    linguagem: 'Escultura em vaso feita como colagem: argilas e pigmentos misturados em nerikomi formam camadas que lembram rochas, minerais, corais e conchas.',
    bio: 'Nasceu em Curitiba e se mudou para São Paulo durante a pandemia, quando abriu o ateliê (Surface, Homo Faber). Formou-se em design gráfico e trabalhou como fotógrafa de moda antes da cerâmica, que aprendeu sozinha; começou em 2019 (Homo Faber).\n\nEm 2023 mostrou a série "Vulnerable Shelter" no Salon Design, em Nova York. Nessa série ampliou a escala e juntou pela primeira vez vidro, barro, ouro e madrepérola, com várias queimas em temperaturas diferentes (Surface).',
    caracteristicas: ['Nerikomi como colagem', 'Formas de rocha, mineral, coral e concha', 'Tons pastel com toques de ouro', 'Muitas texturas e esmaltes numa peça', 'Várias queimas'],
    afinidade: 'Nerikomi usado sem rigor geométrico: a argila colorida vira colagem e geologia, e o forno entra como parte da surpresa.',
    analise: {
      formas: 'Vasos, jarra, luminária e bandeja escultóricos, com bordas irregulares e alças.',
      texturas: 'Superfícies em camadas, ásperas e lisas na mesma peça, que lembram formações rochosas.',
      paleta: 'Tons pastel (azul suave dominante na luminária) com toques de ouro. Também peças escuras com laranjas e rosas quentes.',
      composicao: 'Colagem de fragmentos de argila colorida, sem padrão repetido.',
      reconhecivel: 'Vasos que parecem pedra estratificada, em pastel com pontos de ouro.',
    },
    processos: [
      v('Construção manual', 'Nerikomi: mistura pigmentos e argila de forma experimental e cria uma escultura que funciona como colagem.', 'https://www.homofaber.com/en/objects/a1VTG000000f1qw2AA'),
      v('Acabamentos', 'Muitas texturas e esmaltes na mesma peça. A série mais recente junta vidro, barro, ouro e madrepérola.', POM_S),
      v('Queima', 'Várias queimas em temperaturas diferentes para chegar ao resultado.', POM_S),
      leitura('Argila', 'As fontes não dizem qual massa usa nem as temperaturas.'),
    ],
    estudar: ['Nerikomi livre, como colagem, em vez de padrão geométrico.', 'Formações de rocha e mineral como referência de superfície.', 'Ouro e madrepérola em pequenas doses sobre pastel.', 'Vidro fundido junto com o barro em queimas sucessivas.'],
    falas: [
      fala('Adoro o fato de o material se transformar no forno.', 'I love the fact that the material transforms in the kiln.', POM_HF, 'Homo Faber'),
      fala('Sempre há o elemento de surpresa e uma entrega do controle.', 'There is always the element of surprise and a surrender to control,', POM_HF, 'Homo Faber'),
      fala('O meu processo criativo é sempre baseado em colagem.', 'My creative process is always based on collage.', POM_HF, 'Homo Faber'),
      fala('O barro é algo extremamente tradicional, mas há possibilidades infinitas de experimentar com o material.', 'clay is something extremely traditional, though there are infinite possibilities for experimenting with the material.', POM_HF, 'Homo Faber'),
      fala('Ampliei a escala do meu trabalho e fiz várias queimas em temperaturas diferentes para chegar ao resultado que eu queria.', 'I expanded the scale of my work and conducted multiple firings at varying temperatures to achieve the desired outcomes.', POM_S, 'Surface (2023)'),
    ],
    series: [{ nome: 'Vulnerable Shelter', desc: 'Salon Design, Nova York, 2023' }],
    publicacoes: [f('Designer of the Day: Fernanda Pompermayer — Surface', POM_S, 'Reportagens', '2023')],
    fontes: [f('Homo Faber', POM_HF, 'Guias')],
    instagram: 'fernanda_pompermayer',
    tecnicas: ['Nerikomi', 'Argila pigmentada', 'Colagem'], materiais: ['Argila pigmentada', 'Vidro', 'Ouro', 'Madrepérola'], queimas: ['Várias queimas em temperaturas diferentes'],
    tiposObra: ['Vasos', 'Luminárias', 'Bandejas', 'Jarras'], esteticas: ['Geológica', 'Colagem', 'Pastel'],
    tags: ['brasil', 'são paulo', 'nerikomi'],
    relacionados: ['art-matsui-kosei', 'art-hoadley', 'art-tenkortenaar'],
  }],
  ['art-gorbunova', {
    ...vazio,
    nome: 'Anastasia Gorbunova', nomeOriginal: 'Анастасия Горбунова', pais: ['Rússia'], atuacao: 'Moscou', nascimento: '2003',
    especialidade: 'Vasos e esculturas de cerâmica inspirados em fungos e plantas de esporos, com esmaltes cristalinos e metálicos',
    linguagem: 'Formas da vida da floresta: vasos e esculturas que crescem em camadas, escamas e babados, como fungos, corais e plantas de esporos.',
    bio: 'Artista ceramista de Moscou, nascida em 2003 (Tirage Unique, Bizar). Estudou design de interiores no colégio Karl Fabergé e fez o curso "Novíssima arte" das Oficinas Livres do MMOMA, no ateliê de escultura, instalação e objeto de Alexei Korsi (Space13, Bizar).\n\nTrabalha com vários tipos de cerâmica e com vidro (Space13). Pela cerâmica, encarna formas de vida da floresta, usando na modelagem recursos próprios de plantas de esporos e fungos, com a ideia de simbiose (Space13, Cube.Market).\n\nParticipou das coletivas "чтотомежду" (Espaço Iskra), "Выпуск24" (Zaryadye), "Грибница" (galeria Set Projects) e da feira PAF: Todas as flores (Tirage Unique). É vendida pela Space13, Tirage Unique, Cube.Market (JOY Gallery) e Bizar.',
    caracteristicas: ['Formas de fungo e planta de esporos', 'Superfície em escamas, camadas e babados', 'Esmalte cristalino', 'Esmalte prateado sobre argila vermelha', 'Série Fluctuation em cobalto'],
    afinidade: 'Textura construída à mão como assunto da peça: o vaso cresce como organismo, e o esmalte cristalino ou metálico acentua o relevo.',
    analise: {
      formas: 'Vasos e esculturas orgânicos de 30 a 45 cm, além de espelhos com moldura de cerâmica.',
      texturas: 'Relevo denso de escamas, gomos e babados, modelado peça a peça.',
      paleta: 'Cobalto, verdes, cinzas metálicos e prateados, pérola e preto.',
      reconhecivel: 'Vasos que parecem corais ou fungos, cobertos de pequenas escamas com esmalte cristalino ou metálico.',
    },
    processos: [
      v('Construção manual', 'Modela com recursos próprios das plantas de esporos e dos fungos.', GOR_S13),
      v('Esmaltes', '"Fluctuation" (2026): argila e esmalte cristalino. "Confabulation" (2023): argila vermelha e esmalte prateado.', 'https://cube.market/artwork/anastasiia-gorbunova/fluctuation'),
      v('Materiais', 'Trabalha com vários tipos de cerâmica e com vidro.', GOR_S13),
      leitura('Queima', 'As galerias não informam massa nem temperatura de queima.'),
    ],
    estudar: ['Relevo de escamas aplicado peça a peça.', 'Esmalte cristalino sobre superfície muito texturizada.', 'Esmalte prateado sobre argila vermelha.', 'Fungos e corais como gramática de forma.'],
    series: [{ nome: 'Fluctuation', original: 'Неустойчивость / Колебание', url: 'https://cube.market/artwork/anastasiia-gorbunova/fluctuation', desc: 'Vasos e espelhos; versão em cobalto (Cobalt Fluctuation)' }],
    publicacoes: [f('Грибница — Set Projects (coletiva)', undefined, 'Exposições'), f('Выпуск24 — Zaryadye (coletiva)', undefined, 'Exposições'), f('чтотомежду — Espaço Iskra (coletiva)', undefined, 'Exposições')],
    fontes: [f('Space13 gallery', GOR_S13, 'Galerias'), f('Tirage Unique', GOR_TU, 'Galerias'), f('Cube.Market', GOR_CUBE, 'Galerias'), f('Bizar', GOR_BZ, 'Galerias')],
    instagram: 'gorbuno8a',
    tecnicas: ['Modelagem manual', 'Relevo aplicado'], materiais: ['Argila vermelha', 'Vidro'], esmaltes: ['Esmalte cristalino', 'Esmalte prateado', 'Cobalto'],
    tiposObra: ['Vasos', 'Esculturas', 'Espelhos'], esteticas: ['Orgânica', 'Biomórfica', 'Texturizada'],
    tags: ['rússia', 'moscou', 'textura', 'fungos'],
  }],
  ['art-solem', {
    ...vazio,
    nome: 'Tamara "Solem" Al-Issa', pais: ['Canadá', 'Arábia Saudita'], atuacao: 'Toronto (Solem Ceramics)', nascimento: 'Jeddah, Arábia Saudita (ano não informado)',
    especialidade: 'Vasos grandes em azul cobalto, acordelados e de placa, com formas de ânforas do Oriente Médio',
    linguagem: 'Vasos altos, de ânfora e jarro, num azul cobalto intenso de receita própria, com superfície aveludada. As formas vêm de fotos de arquivo de vasos da região do Oriente Médio e Norte da África.',
    bio: 'Nasceu em Jeddah e cresceu na Arábia Saudita, filha de pai sírio e mãe filipina (NUVO, Dazed, Vogue). Vive em Toronto há mais de quinze anos (Vogue). Estudou ciências biomédicas e anatomia na Universidade de Toronto (NUVO, Vogue) e não tem formação em arte (Sundays).\n\nComeçou com aulas de introdução à cerâmica no Gardiner Museum, em Toronto, e depois praticava nos fins de semana no ateliê de um mentor (NUVO). Começou no torno e passou à construção manual quando aumentou a escala (NUVO). Abriu o primeiro ateliê por volta de 2020–2021; hoje trabalha num ateliê em casa (NUVO, Dazed, Mejuri).\n\nA série mais conhecida é Deep Blue: vasos de 50 a 58 cm, queimados várias vezes num processo de quatro semanas; a segunda edição foi vendida com exclusividade pela Claude Home (site oficial).',
    caracteristicas: ['Azul cobalto de receita própria', 'Superfície aveludada', 'Ânforas e jarros altos', 'Acordelado e placas', 'Várias queimas'],
    afinidade: 'Uma cor só como assinatura: o azul ocupa a peça inteira e deixa a forma falar.',
    analise: {
      formas: 'Vasos altos, ânforas e jarros com alças. Também luminárias e, em desenvolvimento, arandelas e vasos quase humanos.',
      texturas: 'Aveludada e fosca por fora, com o interior esmaltado.',
      paleta: 'Azul cobalto ultramarino (Deep Blue). Também vermelho, amarelo (Character) e argila crua ou cinza (Raw Clay).',
      reconhecivel: 'Ânforas grandes em azul cobalto intenso e aveludado, agrupadas em prateleiras.',
    },
    processos: [
      v('Construção manual', 'Acordela e constrói com placas. Um vaso leva alguns dias para ser construído e mais duas a três semanas para pintar, queimar, esmaltar e queimar de novo.', SOL_N),
      v('Acabamentos', 'Azul de receita própria em engobe/subesmalte (underglaze) de cobalto, aplicado por fora.', SOL_N),
      v('Queima', 'Biscoito, esmalte só por dentro e segunda queima um pouco abaixo da temperatura da argila, o que deixa a superfície aveludada.', SOL_N),
      v('Queima', 'As peças Deep Blue são queimadas várias vezes num processo de quatro semanas.', SOL_SITE),
      leitura('Argila', 'As fontes não dizem qual massa usa.'),
    ],
    estudar: ['Cobalto em subesmalte como cor única da peça.', 'Segunda queima abaixo da temperatura da argila para superfície aveludada.', 'Esmaltar só o interior.', 'Formas de arquivo (ânforas do Oriente Médio) redesenhadas em escala grande.'],
    falas: [
      fala('Faço os meus vasos com cordel e com placas.', 'I coil and slab build my vases,', SOL_N, 'NUVO (2024)'),
      fala('Fazer cerâmica sempre foi uma ferramenta de meditação para mim.', 'Making ceramics has always been a meditative tool for me.', SOL_N, 'NUVO (2024)'),
      fala('Tocar no barro virou uma descarga de energia essencial. Se fico uns dias sem, fico muito agitada.', 'Touching clay has become an essential energy output. If I go a couple of days without it, I get very antsy.', SOL_D, 'Dazed MENA (2024)'),
      fala('Ele se lembra de como você o move. Cada passo é uma dança.', 'It remembers how you move it. Every step of the way is a dance.', SOL_V, 'Vogue Philippines'),
      fala('O barro é um meio intuitivo. As características mudam conforme o ambiente, e cada lote é diferente.', 'Clay is an intuitive medium. Its characteristics change based on its environment, and every batch is different.', SOL_SU, 'Sundays'),
      fala('Logo me apaixonei pela possibilidade de criar objetos pelo tato, e não pela visão.', 'I immediately fell in love with the ability to rely on creating objects through feeling rather than seeing.', SOL_MJ, 'Mejuri'),
    ],
    series: [
      { nome: 'Deep Blue', url: 'https://www.solemceramics.com/shop/deepblue', desc: 'Vasos de 50 a 58 cm em cobalto; 2ª edição exclusiva da Claude Home' },
      { nome: 'Blue Circus', url: 'https://www.solemceramics.com/shop/blue-circus', desc: 'Três vasos com o pintor Papou, da Flórida' },
      { nome: 'Character', desc: 'Vasos e luminárias em vermelho e amarelo' },
      { nome: 'Raw Clay', desc: 'Série inicial em argila crua' },
    ],
    publicacoes: [f('Tamara "Solem" Al-Issa dives below the surface — NUVO', SOL_N, 'Reportagens', '2024'), f('The catharsis of ceramic making — Dazed MENA 100', SOL_D, 'Reportagens', '2024'), f('Tamara Solem Al-Issa — Vogue Philippines', SOL_V, 'Reportagens'), f('Mastering meditative play — Mejuri', SOL_MJ, 'Entrevistas'), f('Solem Ceramics — Sundays', SOL_SU, 'Entrevistas'), f("An artist in Toronto — The Potter's Cast, ep. 1077", 'https://thepotterscast.com/1077/', 'Podcasts')],
    fontes: [f('Site oficial', SOL_SITE, 'Site oficial')],
    site: SOL_SITE, instagram: '___solem',
    tecnicas: ['Acordelado', 'Placas', 'Torno'], esmaltes: ['Subesmalte de cobalto (receita própria)'], queimas: ['Várias queimas', 'Segunda queima abaixo da temperatura da argila'],
    tiposObra: ['Vasos', 'Ânforas', 'Luminárias'], esteticas: ['Monocromática', 'Arcaica', 'Mediterrânea'],
    tags: ['canadá', 'azul cobalto', 'ânforas'],
  }],
]

const SQ_MAAKE = 'https://images.squarespace-cdn.com/content/v1/5549572be4b0e5e3121cf063'
const HF = 'https://hfgnext.s3.eu-west-3.amazonaws.com/img'
const TU = 'https://www.tirageunique.art/upload/resize_cache/iblock'
const SQ_SOLEM = 'https://images.squarespace-cdn.com/content/v1/6539599483a04e2c2e694761'

export const OBRAS_LEVA3: [string, O][] = [
  ['obra-mullin-harlequin', { artistaId: 'art-mullin', titulo: 'Untitled (blue harlequin)', ano: '2018', dimensoes: '91 × 46 × 20 cm', materiais: 'Vaso de cerâmica, aço pintado, folhagem', imagem: `${SQ_MAAKE}/1557501445065-A7WPBNKIVY3EIZU4FM1J/2018-0519-emily-mullin-journal-0044.jpg`, fonte: MUL_M, credito: 'Emily Mullin, via Maake Magazine' }],
  ['obra-mullin-mosaic', { artistaId: 'art-mullin', titulo: 'Untitled (mosaic)', ano: '2018', dimensoes: '76 × 91 × 20 cm', materiais: '3 vasos de cerâmica, aço pintado, folhagem', imagem: `${SQ_MAAKE}/1557501445038-XNC527ENOLPT1IO5UIAJ/2018-0519-emily-mullin-journal-0069.jpg`, fonte: MUL_M, credito: 'Emily Mullin, via Maake Magazine' }],
  ['obra-mullin-peach', { artistaId: 'art-mullin', titulo: 'Untitled (peach stripes)', ano: '2018', dimensoes: '91 × 91 × 20 cm', materiais: '3 vasos de cerâmica, aço pintado, folhagem', imagem: `${SQ_MAAKE}/1557501446466-DFA6XQCX5YV6CK5C1X4O/2018-0519-emily-mullin-journal-0082.jpg`, fonte: MUL_M, credito: 'Emily Mullin, via Maake Magazine' }],
  ['obra-mullin-grid', { artistaId: 'art-mullin', titulo: 'Untitled (grid)', ano: '2016', dimensoes: '76 × 91 × 20 cm', materiais: '3 vasos de cerâmica, aço pintado, folhagem', imagem: `${SQ_MAAKE}/1557501446391-LDTNEIJK839114UFT818/LTerras_EMullin_Dec16_024.jpg`, fonte: MUL_M, credito: 'Emily Mullin, via Maake Magazine' }],
  ['obra-mullin-predator', { artistaId: 'art-mullin', titulo: 'Untitled (predator)', ano: '2017', dimensoes: '76 × 61 × 20 cm', materiais: 'Vaso de cerâmica, aço pintado, folhagem', imagem: `${SQ_MAAKE}/1557501447051-TO4YYTEBVXU257DGPJHG/Pred+001.jpg`, fonte: MUL_M, credito: 'Emily Mullin, via Maake Magazine' }],
  ['obra-mullin-curtain', { artistaId: 'art-mullin', titulo: 'Curtain Call I', ano: '2021', serie: 'Get a Room', imagem: 'https://cdn.mos.cms.futurecdn.net/hVhe8FyNca5u2XSXbi3t7Q.jpg', fonte: MUL_W, credito: '© Emily Mullin, cortesia da artista e da Jack Hanley Gallery' }],
  ['obra-mullin-dripping', { artistaId: 'art-mullin', titulo: 'Dripping', ano: '2021', serie: 'Get a Room', imagem: 'https://cdn.mos.cms.futurecdn.net/z6oMNcBh8i2XB7wFPA9Rck.jpg', fonte: MUL_W, credito: '© Emily Mullin, cortesia da artista e da Jack Hanley Gallery' }],
  ['obra-mullin-lace', { artistaId: 'art-mullin', titulo: 'Lace Revivalism (detalhe)', ano: '2021', serie: 'Get a Room', imagem: 'https://cdn.mos.cms.futurecdn.net/RkNRQ83zewBdTveT9Xp6hN.jpg', fonte: MUL_W, credito: '© Emily Mullin, cortesia da artista e da Jack Hanley Gallery' }],

  ['obra-pompermayer-vaso', { artistaId: 'art-pompermayer', titulo: 'Vaso', tecnica: 'Nerikomi', notas: 'Vaso escultórico em tons pastel com um toque de ouro.', imagem: `${HF}/4YLTG0000002NF34AM-null.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000000f1qw2AA', credito: '© Fernanda Pompermayer, via Homo Faber' }],
  ['obra-pompermayer-luminaria', { artistaId: 'art-pompermayer', titulo: 'Luminária', tecnica: 'Nerikomi', notas: 'Luminária escultórica em tons pastel, com azul suave dominante.', imagem: `${HF}/4YLTG0000002NGf4AM-null.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000000f1qx2AA', credito: '© Fernanda Pompermayer, via Homo Faber' }],
  ['obra-pompermayer-paleta', { artistaId: 'art-pompermayer', titulo: 'Paleta (bandeja)', tecnica: 'Nerikomi', notas: 'Bandeja escultórica em tons pastel com um toque de ouro.', imagem: `${HF}/4YLTG0000002NIH4A2-null.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000000f1qy2AA', credito: '© Fernanda Pompermayer, via Homo Faber' }],
  ['obra-pompermayer-alca', { artistaId: 'art-pompermayer', titulo: 'Alça', tecnica: 'Nerikomi', notas: 'Vaso escultórico com quatro alças de cores diferentes.', imagem: `${HF}/4YLTG0000002NLV4A2-null.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000000f1r02AA', credito: '© Fernanda Pompermayer, via Homo Faber' }],
  ['obra-pompermayer-jarra', { artistaId: 'art-pompermayer', titulo: 'Jarra', tecnica: 'Nerikomi', notas: 'Jarra escultórica em tons escuros com laranjas e rosas quentes.', imagem: `${HF}/4YLTG0000002NJt4AM-null.jpg`, fonte: 'https://www.homofaber.com/en/objects/a1VTG000000f1qz2AA', credito: '© Fernanda Pompermayer, via Homo Faber' }],

  ['obra-gorbunova-fluctuation', { artistaId: 'art-gorbunova', titulo: 'Fluctuation (Колебание)', ano: '2026', dimensoes: '40 × 45 × 40 cm', materiais: 'Argila', esmaltacao: 'Esmalte cristalino', serie: 'Fluctuation', imagem: 'https://cdn.cube.market/images/items/hOJeF7QaNRjOMVXulfhU.webp', fonte: 'https://cube.market/artwork/anastasiia-gorbunova/fluctuation', credito: 'Anastasia Gorbunova, via Cube.Market (JOY Gallery)' }],
  ['obra-gorbunova-confabulation', { artistaId: 'art-gorbunova', titulo: 'Confabulation', ano: '2023', dimensoes: '45 × 20 cm', materiais: 'Argila vermelha', esmaltacao: 'Esmalte prateado', imagem: 'https://bizar.art/api/media/imgproxy/insecure/fit/1920/0/ce/0/Tbnp56lc88MM37v8iQTc3?3', fonte: 'https://bizar.art/artwork/sonfabulation-en40', credito: 'Anastasia Gorbunova, via Bizar' }],
  ['obra-gorbunova-vase15', { artistaId: 'art-gorbunova', titulo: 'Vase 15', ano: '2026', imagem: `${TU}/244/310_650_1/seism9lotommukd6v1h6yjk5kuyb03j9.jpg`, fonte: 'https://www.tirageunique.art/works/w_vase-15/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],
  ['obra-gorbunova-vase14', { artistaId: 'art-gorbunova', titulo: 'Vase 14', ano: '2026', imagem: `${TU}/203/310_650_1/7fnonw54psusjh0j5f8bts3qvcsjmll7.jpg`, fonte: 'https://www.tirageunique.art/works/w_vase-14/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],
  ['obra-gorbunova-vase13', { artistaId: 'art-gorbunova', titulo: 'Vase 13', ano: '2026', imagem: `${TU}/2a0/310_650_1/cdn5tgf17eeuksmgjr0l3l9391uo059a.jpg`, fonte: 'https://www.tirageunique.art/works/w_vase-13/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],
  ['obra-gorbunova-vase12', { artistaId: 'art-gorbunova', titulo: 'Vase 12', ano: '2026', imagem: `${TU}/009/310_650_1/ebv63zx4zf7eozz9durpil3g8zvouuml.jpg`, fonte: 'https://www.tirageunique.art/works/w_vase-12/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],
  ['obra-gorbunova-vase7', { artistaId: 'art-gorbunova', titulo: 'Vase 7', ano: '2025', imagem: `${TU}/f70/310_650_1/famms221zgcqvr443t847o1f1uslf1zv.PNG`, fonte: 'https://www.tirageunique.art/works/w_vase-7/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],
  ['obra-gorbunova-vase6', { artistaId: 'art-gorbunova', titulo: 'Vase 6', ano: '2025', imagem: `${TU}/6f4/310_650_1/36xa8kiley7f9wn8kdcthuril5j1hzv1.PNG`, fonte: 'https://www.tirageunique.art/works/w_vase-6/', credito: 'Anastasia Gorbunova, via Tirage Unique' }],

  ['obra-solem-deepblue', { artistaId: 'art-solem', titulo: 'Original Deep Blue Series', serie: 'Deep Blue', dimensoes: '50 a 58 cm de altura', esmaltacao: 'Cobalto de receita própria', queima: 'Várias queimas ao longo de quatro semanas', imagem: `${SQ_SOLEM}/14068ee2-2d93-4a6f-8ccd-083298278a5b/DSC01642.jpg`, fonte: 'https://www.solemceramics.com/shop/deepblue', credito: 'Solem Ceramics (site oficial)' }],
  ['obra-solem-bluecircus', { artistaId: 'art-solem', titulo: 'Blue Circus (Solem × Papou)', serie: 'Blue Circus', notas: 'Vaso formado à mão por Solem e pintado por Papou.', imagem: `${SQ_SOLEM}/71a05fc7-c366-49b6-8c5b-4b0e55e67643/250118000088250006+copy.jpeg`, fonte: 'https://www.solemceramics.com/shop/blue-circus', credito: 'Solem Ceramics (site oficial)' }],
  ['obra-solem-jarro-vermelho', { artistaId: 'art-solem', titulo: 'Jarro grande em vermelho', serie: 'Character', imagem: `${SQ_SOLEM}/39f37044-edb9-42ec-b432-58b7796b6eca/Large+Jug+in+Red..jpg`, fonte: SOL_SITE, credito: 'Solem Ceramics (site oficial)' }],
  ['obra-solem-jarro-cinza', { artistaId: 'art-solem', titulo: 'Jarro grande em cinza', imagem: `${SQ_SOLEM}/52aac103-33c3-4f32-9d28-ff8d5d5d401c/Large+jug+in+ash..jpg`, fonte: SOL_SITE, credito: 'Solem Ceramics (site oficial)' }],
  ['obra-solem-atelie', { artistaId: 'art-solem', titulo: 'Vasos no ateliê', imagem: 'https://nuvomagazine.com/wp-content/uploads/2024/10/Copy-of-06_6H5A9682_KAYLAROCCAPHOTO.jpg', fonte: SOL_N, credito: 'Foto: Kayla Rocca, via NUVO' }],
]

export const CAPAS_LEVA3: Record<string, string> = {
  'art-mullin': 'obra-mullin-harlequin', 'art-pompermayer': 'obra-pompermayer-vaso', 'art-gorbunova': 'obra-gorbunova-fluctuation', 'art-solem': 'obra-solem-deepblue',
}

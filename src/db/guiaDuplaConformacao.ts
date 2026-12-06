import { db } from './schema'

/**
 * Guia "Modelagem por dupla conformação (técnica Bolha)", transcrito do PDF que o Marcelo mandou em 06/12/2026.
 * Quadros do vídeo de @quaseceramista e @malga.atelie (fornecidos pelo usuário) e os esquemas em corte do próprio PDF.
 */
export const GUIA_DUPLA_CONFORMACAO = 'bib-guia-dupla-conformacao'

const P = '/seed/tecnicas/dupla-conformacao-'
const p = (t: string) => `<p>${t}</p>`
const foto = (arq: string, legenda: string) =>
  `<figure><img src="${P}${arq}" alt="${legenda.replace(/"/g, '&quot;')}" loading="lazy"><figcaption>${legenda}</figcaption></figure>`
const esquema = (arq: string) => foto(arq, 'Esquema em corte, sem escala. Terracota: argila; bege: molde.')
const passo = (n: number, t: string) => `<p><strong>${n}.</strong> ${t}</p>`

export const duplaConformacao = [
  foto('capa.jpg', 'Referência visual: quadro do vídeo de @quaseceramista e @malga.atelie, enviado pelo usuário.'),
  p('Uma placa, dois moldes e uma inversão de curvatura: a superfície ganha uma concavidade central cercada por uma borda de aparência inflada.'),
  '<blockquote>Este guia reconstrói o processo a partir dos quadros fornecidos. A nomenclatura é descritiva, não padronizada. Medidas, materiais dos moldes e tempos não foram confirmados no vídeo; as sugestões a seguir são pontos de partida para testes.</blockquote>',

  '<h3>1. Preparação: materiais e geometria</h3>',
  p('Separe argila plástica adequada à queima desejada, rolo, réguas de espessura, esteca, régua de corte ou marcador de altura, torneleta, duas pranchas rígidas, papel limpo e dois moldes convexos de superfície lisa. Moldes de gesso seco são uma opção; evite contaminar a argila com fragmentos de gesso.'),
  '<h4>Dimensões para um primeiro ensaio</h4>',
  '<ul>',
  '<li><strong>Molde maior:</strong> 26–30 cm de diâmetro, com cúpula suave de 5–7 cm de altura.</li>',
  '<li><strong>Molde menor:</strong> 16–20 cm, com fundo arredondado, sem quinas.</li>',
  '<li><strong>Placa:</strong> 6–8 mm de espessura uniforme, com sobra suficiente para cobrir o molde maior.</li>',
  '</ul>',
  p('São valores experimentais antes da retração. Quanto menor o segundo molde em relação ao primeiro, maior tende a ser a faixa disponível para a borda. A profundidade da pressão também altera o perfil e a estabilidade.'),
  esquema('esquema-1-cupula.png'),
  '<h4>Prepare a placa</h4>',
  p('Abra a argila em várias direções, comprima as duas faces com uma espátula flexível e deixe a placa repousar brevemente se estiver muito mole. Ela precisa dobrar sem rachar nem escorrer sob o próprio peso.'),

  '<h3>2. Primeira conformação: formar a cúpula</h3>',
  foto('cupula.jpg', 'Quadros de referência: acomodação da placa e regularização da borda com marcador de altura.'),
  passo(1, 'Centralize a placa sobre o molde maior, apoiado na torneleta. Abaixe as laterais aos poucos, distribuindo o excesso sem criar pregas.'),
  passo(2, 'Alise do centro para as extremidades com a mão ou uma espátula macia. Evite puxar a placa para baixo, pois isso afina a parede.'),
  passo(3, 'Gire a torneleta e marque uma altura constante. Corte a sobra e suavize a borda sem retirar material em excesso.'),
  '<blockquote>Aguarde apenas até a cúpula sustentar a própria forma. A argila ainda precisa estar suficientemente plástica para a segunda deformação.</blockquote>',

  '<h3>3. Desmoldagem: transferir sem deformar</h3>',
  foto('desmoldagem.jpg', 'Quadros de referência: uso de prancha e papel, e cúpula conformada. A sequência exata da transferência não é totalmente visível.'),
  passo(4, 'Solte a peça do molde maior sem puxar pela borda. Se necessário, espere um pouco mais para que a argila se desprenda naturalmente.'),
  passo(5, 'Use pranchas rígidas e papel como auxílio para inverter o conjunto e retirar o molde. Apoie a cúpula com a abertura voltada para baixo, sem esmagar as laterais.'),
  esquema('esquema-2-prancha.png'),
  '<blockquote>Teste de consistência: a cúpula deve manter a altura quando apoiada, mas ceder sob pressão suave. Se aparecerem fissuras ao flexionar uma sobra da placa, ela provavelmente está seca demais.</blockquote>',

  '<h3>4. Segunda conformação: criar a concavidade</h3>',
  foto('concavidade.jpg', 'Quadros de referência: posicionamento e pressão do segundo molde sobre a cúpula.'),
  passo(6, 'Centralize o molde menor com sua face convexa voltada para a argila. Confira a distância até a borda em todo o perímetro.'),
  passo(7, 'Pressione lentamente com as duas mãos, distribuindo a força. Faça pequenas pausas para observar a curvatura. Não force o molde até o fundo de uma só vez.'),
  esquema('esquema-3-molde-menor.png'),
  passo(8, 'Pare quando a concavidade atingir a profundidade desejada. Retire o molde verticalmente, sem torcer. Se a argila aderir, espere o desprendimento em vez de arrancá-la.'),
  '<blockquote>A borda ganha volume pela mudança de curvatura da placa, não pela adição de uma massa espessa.</blockquote>',

  '<h3>5. Acabamento: secagem, queima e variações</h3>',
  foto('acabamento.jpg', 'Quadros de referência: resultado ainda cru e controle manual da conformação.'),
  foto('esquema-4-perfil.png', 'Perfil final, com o vazio sob a borda. Esquema em corte, sem escala.'),
  passo(9, 'No ponto de couro, regularize a base e suavize marcas com ferramenta adequada. Verifique se a peça apoia sem balançar. Não feche a cavidade inferior sem prever ventilação e secagem completa.'),
  passo(10, 'Seque lentamente, sob plástico frouxo, em superfície plana. Permita que a face inferior também perca umidade quando a peça estiver firme o bastante para ser manuseada.'),
  passo(11, 'Faça a queima de biscoito e a esmaltação conforme a massa e o esmalte escolhidos. Para uso alimentar, utilize acabamento apropriado e validado para esse uso. Não esmalte as áreas de apoio no forno.'),
  p('Experimente variar o diâmetro do molde menor, a profundidade da pressão ou o deslocamento do centro para criar formas assimétricas.'),

  '<h3>6. Caderno de ensaios: diagnóstico e registro</h3>',
  '<ul>',
  '<li><strong>A cúpula desaba.</strong> Argila muito mole ou placa fina. Aguarde um pouco mais antes de desmoldar.</li>',
  '<li><strong>Rachaduras durante a pressão.</strong> Argila rígida demais, pressão rápida ou molde com quinas. Teste um ponto mais plástico e uma curva mais suave.</li>',
  '<li><strong>Borda irregular.</strong> Centralização imprecisa ou espessura desigual. Marque o centro e confira a placa antes de conformar.</li>',
  '<li><strong>Empenamento na secagem.</strong> Secagem desigual, apoio irregular ou tensões da modelagem. Comprima a placa e reduza a velocidade de secagem.</li>',
  '<li><strong>Deformação na queima.</strong> Perfil muito esbelto ou massa com baixa estabilidade na temperatura escolhida. Teste peças menores e ajuste a curva de queima à massa.</li>',
  '</ul>',
  p('<strong>Registre em cada ensaio:</strong> massa, espessura da placa, diâmetro e altura dos moldes, profundidade da concavidade, consistência da argila, retração, temperatura e resultado após a queima.'),
  '<blockquote>Fonte visual: capturas do vídeo de @quaseceramista e @malga.atelie fornecidas pelo usuário. Desenhos esquemáticos originais; orientações de execução e diagnóstico são recomendações gerais, não transcrição do vídeo.</blockquote>',
].join('\n')

export async function semearGuiaDuplaConformacao() {
  const chave = 'seed-guia-dupla-conformacao-v1'
  if (await db.ajustes.get(chave)) return
  if (!(await db.conteudos.get(GUIA_DUPLA_CONFORMACAO))) {
    const t = Date.UTC(2026, 11, 6, 22, 20)
    await db.conteudos.add({
      id: GUIA_DUPLA_CONFORMACAO, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
      titulo: 'Modelagem por dupla conformação (técnica Bolha)', categoria: 'Técnicas de modelagem', formato: 'texto', corpo: duplaConformacao, arquivos: [],
      autor: 'Mar de Lama · Biblioteca de técnicas · referência: @quaseceramista e @malga.atelie',
      tags: ['dupla conformação', 'técnica bolha', 'placa', 'molde', 'hump mold', 'cúpula', 'concavidade', 'modelagem'],
    })
  }
  await db.ajustes.put({ chave, valor: true })
}

import { db } from './schema'

/**
 * Guia "Esmaltação por sobreposição e fluidez controlada", transcrito do PDF que o Marcelo mandou em 07/12/2026.
 * Imagens tiradas do próprio PDF (fotos ilustrativas e esquemas). A pedido dele, saíram só as menções em texto à referência de origem.
 */
export const GUIA_SOBREPOSICAO = 'bib-guia-sobreposicao-fluidez'

const P = '/seed/tecnicas/sobreposicao-'
const p = (t: string) => `<p>${t}</p>`
const h = (t: string) => `<h4>${t}</h4>`
const fig = (arq: string, legenda: string) =>
  `<figure><img src="${P}${arq}" alt="${legenda.replace(/"/g, '&quot;')}" loading="lazy"><figcaption>${legenda}</figcaption></figure>`
const tabela = (cab: string[], linhas: string[][]) =>
  `<table><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${linhas.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`

export const sobreposicaoFluidez = [
  p('Guia ilustrado para criar transições, acúmulos de cor e escorrimentos intencionais. A proposta organiza os esmaltes pela função que desempenham em uma combinação, não por uma classificação química universal.'),
  fig('funcoes.jpg', 'Âncora, movimento e combinação com flux. Efeitos ilustrativos.'),
  h('1. Âncora'),
  p('Base relativamente estável na condição de queima escolhida. Define a cor de fundo e pode limitar o movimento, mas não garante que a combinação permaneça imóvel.'),
  h('2. Movimento'),
  p('Esmalte escolhido pela mobilidade ou interação visual: quebra de cor em relevos, acúmulo em cavidades e mistura com a base. Nem todo esmalte reativo é necessariamente fluido.'),
  h('3. Promotor de fluidez (flux)'),
  p('Produto formulado para intensificar a fusão ou a interação entre esmaltes. Não confundir com a adição direta de matérias-primas fundentes. A resposta depende da composição, espessura e trabalho térmico.'),

  '<h3>Sequência de aplicação</h3>',
  fig('seq-esquema.png', 'Esquema: base, sobreposição, flux e queima.'),
  fig('sequencia.jpg', 'Sequência de aplicação. Efeitos ilustrativos.'),
  h('01 | Preparar'),
  p('Use biscoito limpo e seco, compatível com os esmaltes. Homogeneíze os produtos e siga as instruções de aplicação do fabricante.'),
  h('02 | Aplicar a base'),
  p('Cubra a área desejada, mantendo o pé e uma faixa inferior sem esmalte. Use a espessura recomendada para o produto; três demãos são apenas um exemplo, não uma medida universal.'),
  h('03 | Sobrepor'),
  p('Aplique o esmalte de movimento na região superior, inicialmente em uma faixa estreita. Deixe as camadas secarem conforme a orientação do fabricante.'),
  h('04 | Acrescentar o flux'),
  p('Comece com uma aplicação fina e localizada na região de sobreposição. Teste também a ordem de aplicação indicada pelo fabricante: alguns produtos funcionam de modo diferente por baixo ou por cima.'),
  h('05 | Queimar'),
  p('Use a faixa de maturação comum aos produtos e à massa. O desenho final é apenas ilustrativo; não prevê a distância real do escorrimento.'),

  '<h3>Seis maneiras de aplicar o flux</h3>',
  fig('maneiras-flux.jpg', 'Faixa superior, traços verticais, pontos, respingos, pinceladas e esponjado. Efeitos ilustrativos.'),
  p('Azul indica a área de aplicação, não a cor real do produto. Faixas favorecem transições contínuas; traços e pontos concentram a interação; respingos e esponjado distribuem pequenas zonas reativas. O resultado depende da gravidade, da tensão superficial e da viscosidade do esmalte fundido.'),
  h('Texturas e relevos'),
  p('Sulcos podem acumular esmalte; saliências podem apresentar camadas mais finas e mudança de cor. Teste em superfícies verticais e texturizadas semelhantes à obra final.'),

  '<h3>Testes, temperatura e segurança</h3>',
  h('Matriz experimental'),
  p('Prepare seis amostras verticais com a mesma massa e biscoito. Mantenha a base constante e varie apenas a quantidade de esmalte de movimento e de flux. Inclua controles com cada esmalte isolado, além de uma combinação sem flux.'),
  tabela(['Movimento / flux', 'Sem flux', 'Fino', 'Mais espesso'], [['Faixa fina', 'A1', 'A2', 'A3'], ['Faixa mais espessa', 'B1', 'B2', 'B3']]),
  h('Temperatura e trabalho térmico'),
  p('Este guia parte de produtos de cone 5–6. Não extrapole para 1250–1280 °C sem confirmar a faixa de cada produto. Cones medem trabalho térmico, que depende também da velocidade de aquecimento e dos patamares. Use cones testemunha.'),
  h('Proteção do forno'),
  p('Não existe margem inferior universal. Comece com uma faixa ampla sem esmalte, por exemplo 20–30 mm em testes verticais, e use uma placa coletora refratária compatível com a queima. Mesmo essa margem pode ser insuficiente. Não deixe esmalte no pé.'),
  h('Uso alimentar'),
  p('A adequação individual de dois esmaltes não comprova a segurança da combinação. Evite superfícies de contato alimentar com defeitos, craquelamento ou composição desconhecida; para validar a combinação, recorra a ensaios apropriados de migração e durabilidade.'),

  '<h3>Registro na Esmaltaria</h3>',
  p('Registre as características como resultados condicionais, e não como atributos fixos do esmalte.'),
  '<ul>',
  '<li><strong>Identificação:</strong> produto, lote, massa, biscoito e ordem das camadas.</li>',
  '<li><strong>Aplicação:</strong> demãos, método, densidade quando pertinente, área de sobreposição e espessura ou massa aplicada.</li>',
  '<li><strong>Queima:</strong> programa, cone testemunha, atmosfera e posição no forno.</li>',
  '<li><strong>Resultado:</strong> distância de escorrimento em mm, cor, brilho, textura, bolhas, retração do esmalte e aderência.</li>',
  '<li><strong>Classificação:</strong> mobilidade baixa, média ou alta; função de âncora, movimento ou promoção de fluidez na combinação testada.</li>',
  '</ul>',
  h('Sobre os produtos comerciais'),
  p('Esmaltes comerciais de âncora, movimento e flux são pontos de partida, não combinações validadas neste guia. Consulte as fichas e tabelas de combinações dos respectivos fabricantes antes de usar. Não reproduzimos a receita de diluição para esmaltes de imersão, pois depende do produto específico.'),
  h('Limites'),
  p('Ilustrações esquemáticas. Revisão técnica geral, sem ensaios de laboratório nem verificação individual das fichas comerciais.'),

  '<h3>06 | Química da fusão</h3>',
  p('A mobilidade é uma propriedade da fusão, não da suspensão líquida no pote. Um esmalte fácil de pincelar pode ser pouco móvel no forno. A composição, o trabalho térmico e a espessura determinam juntos o comportamento.'),
  '<ul>',
  '<li><strong>Sílica:</strong> principal formadora da rede vítrea; em geral, uma rede mais polimerizada dificulta o fluxo.</li>',
  '<li><strong>Alumina:</strong> em muitas formulações aumenta a viscosidade da fusão e ajuda a controlar o escorrimento. Seu efeito depende da composição.</li>',
  '<li><strong>Fundentes:</strong> óxidos como Na<sub>2</sub>O, K<sub>2</sub>O, CaO e MgO modificam a rede e favorecem a fusão em condições específicas. Não são intercambiáveis.</li>',
  '<li><strong>Boro:</strong> pode favorecer a fusão em temperaturas menores; seu efeito sobre a viscosidade varia com a composição.</li>',
  '<li><strong>Tensão superficial:</strong> influencia molhamento, arredondamento de gotas e retração; não é sinônimo de viscosidade.</li>',
  '<li><strong>Interação:</strong> a difusão entre camadas pode criar uma composição local mais fusível que qualquer camada isolada. Cristais, opacidade e cor também podem mudar.</li>',
  '</ul>',

  '<h3>07 | Ordem das camadas</h3>',
  fig('camadas.png', 'Cortes esquemáticos na região de sobreposição, antes da queima. A sequência 1 é o ponto de partida do guia; as demais são hipóteses de teste, não instruções universais.'),
  h('Como comparar'),
  p('Use três amostras idênticas e a mesma massa seca de cada produto por área. Mantenha a largura da sobreposição, o biscoito e o programa de queima constantes. Inclua uma quarta amostra sem flux. Só teste ordens permitidas pelo fabricante. Compare a cor, a distância percorrida e os defeitos.'),
  h('Por que a ordem importa?'),
  p('O contato com a argila, a absorção entre demãos e o contato entre fusões mudam. A camada superior pode dissolver parcialmente a inferior; uma camada opaca também pode ocultar efeitos visuais. Aguarde a secagem recomendada antes de sobrepor.'),

  '<h3>08 | Geometria e textura</h3>',
  fig('geometria.png', 'Superfícies vertical, inclinada e côncava. Esquema sem escala.'),
  h('Paredes verticais'),
  p('A gravidade favorece o deslocamento para baixo. Teste na altura e inclinação reais da obra; um teste horizontal não prevê o escorrimento de um vaso.'),
  h('Superfícies inclinadas e convexas'),
  p('A inclinação altera a componente da gravidade ao longo da superfície. A espessura pode diminuir nas saliências e variar nas mudanças de direção.'),
  h('Cavidades e relevos'),
  p('Cavidades podem acumular esmalte, aumentando a espessura e o risco de bolhas. Sulcos podem canalizar a fusão. Em esculturas, reproduza a textura em uma amostra antes de esmaltar a obra.'),

  '<h3>09 | Teste de fluidez</h3>',
  fig('rampa.png', 'Modelo experimental de rampa: amostra no topo, medida ao longo da rampa e coletor embaixo.'),
  p('Modelo experimental de rampa, não norma laboratorial. Faça rampas iguais com massa refratária adequada à temperatura, por exemplo com inclinação de 45°, percurso útil de 80 mm e coletor inferior. Pré-queime conforme a massa e verifique a estabilidade.'),
  h('Procedimento'),
  '<ol>',
  '<li>Prepare porções com a mesma massa seca de esmalte, por exemplo 1,0 g, em formato semelhante. Use proteção contra poeira e evite manipular pós secos desnecessariamente.</li>',
  '<li>Posicione cada porção no mesmo ponto inicial. Identifique as amostras e use uma placa coletora adicional.</li>',
  '<li>Queime juntas com cones testemunha, dentro da faixa dos produtos.</li>',
  '<li>Após esfriar, meça a distância do ponto inicial até a extremidade da fusão, ao longo da rampa. Registre largura, bolhas e se atingiu o coletor.</li>',
  '</ol>',
  p('O teste compara mobilidade aparente sob condições definidas; não mede diretamente viscosidade. Repita em duplicata e confirme em placas verticais com a aplicação real.'),

  '<h3>10 | Escala de mobilidade</h3>',
  fig('escala.png', 'Escala visual proposta para a Esmaltaria. As barras representam deslocamentos esquemáticos, não resultados medidos.'),
  tabela(['Classe', 'Faixa inicial sugerida'], [
    ['1 · Muito baixa', '0 a 5 mm'],
    ['2 · Baixa', 'Acima de 5 a 15 mm'],
    ['3 · Moderada', 'Acima de 15 a 30 mm'],
    ['4 · Alta', 'Acima de 30 a 50 mm'],
    ['5 · Muito alta', 'Acima de 50 mm ou chegada ao coletor'],
  ]),
  p('Limites arbitrários para um percurso de 80 mm; calibre com seus próprios testes. Se o esmalte atingir o coletor, registre o resultado como censurado (pelo menos a distância disponível). Não compare escalas obtidas com massas, rampas ou cones diferentes.'),

  '<h3>11 | Atlas de defeitos</h3>',
  '<ul>',
  '<li><strong>Escorrimento excessivo.</strong> Reduza espessura ou flux; aumente a margem inferior e use coletor. Confirme o cone.</li>',
  '<li><strong>Ausência de movimento.</strong> Verifique maturação e compatibilidade. Compare com controle sem flux antes de aumentar a aplicação.</li>',
  '<li><strong>Bolhas e crateras.</strong> Gases, espessura e tempo de cicatrização podem contribuir. Teste camada mais fina e ajuste de curva dentro da faixa recomendada.</li>',
  '<li><strong>Retração / crawling.</strong> Ilhas de esmalte deixam argila exposta. Verifique poeira, aderência, secagem e espessura.</li>',
  '<li><strong>Cor turva ou perda de fosco.</strong> Pode resultar da mistura química, cristalização ou opacidade. Teste a ordem e a curva de resfriamento.</li>',
  '<li><strong>Craquelamento e lascamento.</strong> Podem indicar incompatibilidade de expansão entre esmalte e massa. Não use peças com lascamento ou defeitos em contato alimentar.</li>',
  '</ul>',

  '<h3>12 | Curva de queima</h3>',
  fig('curva.png', 'Curva conceitual: aquecimento, patamar e resfriamento ao longo do tempo.'),
  p('Curva conceitual, não programa de forno. A temperatura máxima não descreve sozinha o trabalho térmico. Velocidade de aquecimento, patamar e distribuição de calor influenciam a maturação.'),
  h('Patamar e resfriamento'),
  p('Um patamar pode favorecer a fusão e a cicatrização, mas também aumentar o escorrimento. Resfriamento lento pode alterar cristalização, brilho e cor. Não altere vários parâmetros de uma vez.'),
  h('Gás versus elétrico'),
  p('Atmosfera, circulação e distribuição térmica podem mudar a cor e a fusão mesmo com temperatura nominal igual. Use cones testemunha próximos às amostras. Não extrapole produtos de cone 5–6 para 1250–1280 °C sem confirmação de compatibilidade.'),

  '<h3>13 | Técnicas complementares</h3>',
  '<ul>',
  '<li><strong>Sobreposição sem flux:</strong> compare dois esmaltes diretamente para descobrir interações próprias.</li>',
  '<li><strong>Degradê:</strong> varie gradualmente a largura ou a massa aplicada, sem pressupor mistura linear das cores.</li>',
  '<li><strong>Escorrimento localizado:</strong> aplique pequenas zonas de promotor na parte superior; preserve margem e coletor.</li>',
  '<li><strong>Sobre engobes:</strong> teste aderência, maturação e compatibilidade entre engobe, massa e esmalte.</li>',
  '<li><strong>Fosco e brilhante:</strong> a sobreposição pode alterar ambos os acabamentos; preserve áreas isoladas para comparação.</li>',
  '<li><strong>Opaco e translúcido:</strong> explore profundidade visual e quebra de cor, observando espessura e textura.</li>',
  '<li><strong>Relevos:</strong> use a geometria para distribuir acúmulos e áreas de camada fina.</li>',
  '</ul>',
  fig('cores.jpg', 'Variações de cor: azul, verde, rosa, escuro e turquesa. Efeitos ilustrativos.'),

  '<h3>14 | Promotores próprios</h3>',
  p('Desenvolver um promotor de fluidez é formular um esmalte de interação, não simplesmente acrescentar um fundente ao acaso. Fritas de composição conhecida podem ser pontos de partida, mas não garantem estabilidade nem segurança alimentar.'),
  h('Plano experimental'),
  p('Escolha uma base conhecida e uma frita com ficha técnica. Use uma série de substituições em massa seca, por exemplo 0, 5, 10 e 15% da base por frita, apenas como triagem inicial. Calcule a composição em óxidos quando possível. Mantenha constantes massa, espessura e queima. Teste isoladamente e sobre a base pretendida.'),
  h('Critérios de avaliação'),
  p('Compare fusão, mobilidade, aderência, defeitos, expansão e resistência química. Uma fusão mais móvel não é necessariamente mais durável. Não utilize em contato alimentar sem validação adequada. Consulte fichas de segurança, controle poeira e use ventilação apropriada.'),
  h('Registro e próximos passos'),
  p('Fotografe cada amostra com escala, anote composição e lote, massa seca aplicada, cone, posição no forno e resultado. Repita os resultados promissores antes de transferir para obras. As propostas deste suplemento são orientações experimentais gerais, não receitas validadas nem dados de laboratório.'),

  '<h3>15 | Ficha de ensaio</h3>',
  tabela(['Campo', 'Registro'], [
    'Identificação / data', 'Massa / biscoito / lote', 'Esmaltes e ordem', 'Massa aplicada / área', 'Geometria / inclinação',
    'Cone / curva / atmosfera', 'Distância / classe', 'Cor / brilho / defeitos', 'Foto / repetição / decisão',
  ].map((c) => [c, ''])),
  '<blockquote>As seções 06 a 15 ampliam o guia com princípios gerais de tecnologia cerâmica e desenhos esquemáticos. Fichas comerciais e resultados experimentais não foram verificados individualmente. São orientações experimentais, não receitas validadas.</blockquote>',
].join('\n')

export async function semearGuiaSobreposicao() {
  const chave = 'seed-guia-sobreposicao-fluidez-v1'
  if (await db.ajustes.get(chave)) return
  if (!(await db.conteudos.get(GUIA_SOBREPOSICAO))) {
    const t = Date.UTC(2026, 11, 7, 0, 30)
    await db.conteudos.add({
      id: GUIA_SOBREPOSICAO, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
      titulo: 'Esmaltação por sobreposição e fluidez controlada', categoria: 'Técnicas de aplicação', formato: 'texto', corpo: sobreposicaoFluidez, arquivos: [],
      autor: 'Mar de Lama · Biblioteca de técnicas',
      tags: ['sobreposição', 'esmalte', 'flux', 'promotor de fluidez', 'escorrimento', 'drippy', 'teste de fluidez', 'mobilidade', 'camadas'],
    })
  }
  await db.ajustes.put({ chave, valor: true })
}

import { db } from './schema'

/** Guias passo a passo da Biblioteca (texto em HTML, id fixo, uma vez por aparelho). */
export const GUIA_VINAGRE = 'bib-guia-vinagre-esmalte'

const corpo = `
<p>O vinagre branco é o floculante mais simples que existe: ele faz as partículas do esmalte líquido se juntarem um pouco. O esmalte fica mais encorpado, para de assentar duro no fundo do balde e de escorrer da peça, e a camada sai mais uniforme, até em parede vertical. Ele queima por inteiro no forno e não muda a cor do esmalte.</p>
<h3>Quando usar</h3>
<ul>
<li>O esmalte assentou duro no fundo do balde e dá trabalho para misturar.</li>
<li>Na imersão, o esmalte escorre rápido e a camada fica fina, mesmo com a densidade certa.</li>
<li>Esmaltes com muita frita e pouca argila, como os fundentes FLX (só frita e caulim), que assentam com facilidade.</li>
</ul>
<p>Não use em esmalte comercial de pincel (Mayco, Amaco, Coyote e parecidos): eles já vêm com gomas e o ponto certo.</p>
<h3>Material</h3>
<ul>
<li>Vinagre branco comum (de álcool, sem cor).</li>
<li>Conta-gotas ou seringa sem agulha.</li>
<li>Esmalte já peneirado, num balde ou pote com medida.</li>
<li>Colher, espátula ou mixer para mexer.</li>
</ul>
<h3>Passo a passo (para 1 litro de esmalte)</h3>
<ol>
<li>Mexa bem o esmalte até não sobrar nada no fundo.</li>
<li>Pingue 5 gotas de vinagre.</li>
<li>Mexa por 1 a 2 minutos e espere 10 minutos: o efeito não é imediato.</li>
<li>Teste o ponto: mergulhe o dedo ou uma plaquinha de biscoito. O esmalte deve cobrir por igual e escorrer devagar, sem pingar rápido nem deixar falhas.</li>
<li>Se ainda estiver ralo, repita: mais 5 gotas, mexa, espere 10 minutos e teste de novo.</li>
<li>Pare assim que o ponto chegar. Se já foram muitas rodadas e nada muda, o problema provavelmente é outro (água demais ou pouca argila na receita).</li>
<li>Anote quanto usou na fórmula: Preparo e queima › Aditivo líquido, por exemplo "Vinagre branco · 5 gotas/litro". Assim o próximo balde sai igual.</li>
</ol>
<h3>Se passou do ponto</h3>
<p>Sinais: o esmalte virou um gel, deixa marca de pincel ou de dedo, a camada fica grossa demais e pode rachar ou descascar ao secar. Para corrigir, junte um pouco de água ou 1 a 2 gotas de defloculante (silicato de sódio ou Darvan) e mexa bem.</p>
<h3>Cuidados</h3>
<ul>
<li>Vá sempre aos poucos e espere entre uma rodada e outra.</li>
<li>Confira o ponto de novo antes de cada uso: depois de dias parado, o esmalte pode mudar.</li>
<li>Para o mesmo efeito há também o sal de Epsom (sulfato de magnésio): dissolva em um pouco de água quente até não dissolver mais e junte a solução de colher de chá em colher de chá.</li>
<li>Isto não tem nada a ver com o teste do vinagre na peça queimada, que serve para ver se a superfície resiste a comida ácida (ver Técnicas › Testes de esmalte › "Teste caseiro de lixiviação").</li>
</ul>
`.trim()

export const GUIA_NERIKOMI = 'bib-guia-nerikomi-torno'

const ul = (xs: string[]) => '<ul>' + xs.map((x) => `<li>${x}</li>`).join('') + '</ul>'
const nerikomi = [
  '<p><strong>Incrustação de argilas coloridas com deformação no torno</strong></p>',
  '<p>Categoria: Decoração de massa cerâmica<br>Família: Nerikomi / Neriage / Agateware<br>Aplicação: Argila crua<br>Efeito: Grafismos orgânicos, abstratos e marmorizados.</p>',
  '<h3>Descrição da técnica</h3>',
  '<p>A técnica consiste na aplicação de pequenas porções de argilas coloridas sobre uma massa cerâmica base, antes da modelagem no torno. Durante a abertura e o levantamento das paredes da peça, os desenhos são esticados e deformados, criando padrões orgânicos e imprevisíveis.</p>',
  '<p>Diferentemente da decoração com engobes ou esmaltes, as cores são incorporadas à própria massa cerâmica.</p>',
  '<h3>Materiais</h3>',
  ul(['Argila base, preferencialmente com uma cor contrastante.', 'Argila branca.', 'Pigmentos cerâmicos compatíveis com a temperatura de queima.', 'Torno cerâmico.', 'Espátula ou raspadeira.', 'Esponja.']),
  '<h3>Passo a passo</h3>',
  '<p><strong>1. Preparação das massas coloridas</strong><br>Misture pigmentos cerâmicos à argila branca até obter uma coloração homogênea. Modele pequenos rolinhos de diferentes cores e espessuras.</p>',
  '<p>Como referência inicial, considerando o peso seco da argila:</p>',
  ul(['Tons pastéis: 1 a 3% de pigmento.', 'Tons intermediários: 3 a 6%.', 'Tons intensos: 6 a 10%.', 'Tons muito saturados: 10 a 15%.']),
  '<p>As proporções devem ser ajustadas conforme o pigmento e a temperatura de queima.</p>',
  '<p><strong>2. Preparação da massa base</strong><br>Prepare uma porção de argila que será utilizada para modelar a peça. Massas escuras proporcionam maior contraste com as argilas coloridas.</p>',
  '<p><strong>3. Construção do desenho</strong><br>Distribua os rolinhos coloridos sobre a superfície externa da massa base, formando linhas, curvas, manchas ou desenhos abstratos.</p>',
  '<p><strong>4. Incorporação das cores</strong><br>Pressione e alise os rolinhos até que estejam incorporados à massa principal, eliminando possíveis bolsas de ar e garantindo uma boa união entre as argilas.</p>',
  '<p><strong>5. Modelagem no torno</strong><br>Centralize, abra e modele a peça. Durante o levantamento e a expansão das paredes, as argilas coloridas serão esticadas e deformadas, transformando o desenho original.</p>',
  '<p>Quanto maior a manipulação da massa, maior será a deformação dos grafismos.</p>',
  '<p><strong>6. Revelação do desenho</strong><br>Utilize uma raspadeira para remover a camada superficial de barbotina formada durante a modelagem. Isso recupera a definição das cores e evidencia os contrastes entre as diferentes massas.</p>',
  '<p><strong>7. Secagem e queima</strong><br>Deixe a peça secar lentamente e de maneira uniforme. Realize a queima de acordo com as características das argilas e dos pigmentos utilizados.</p>',
  '<p><strong>8. Esmaltação</strong><br>Opcionalmente, aplique um esmalte transparente brilhante, acetinado ou fosco, compatível com as massas utilizadas. O esmalte transparente brilhante tende a intensificar as cores e os contrastes.</p>',
  '<h3>Efeitos produzidos</h3>',
  ul(['Alongamento e deformação dos desenhos.', 'Grafismos abstratos e orgânicos.', 'Manchas irregulares de cor.', 'Contrastes entre diferentes massas cerâmicas.', 'Efeitos marmorizados.', 'Sensação de movimento.', 'Integração entre decoração e estrutura da peça.']),
  '<h3>Cuidados técnicos</h3>',
  ul(['Utilizar argilas com retrações e temperaturas de maturação compatíveis.', 'Manter todas as massas com umidade e plasticidade semelhantes.', 'Evitar diferenças excessivas na quantidade de chamote.', 'Utilizar pigmentos resistentes à temperatura de queima.', 'Evitar o excesso de água durante a modelagem.', 'Promover uma secagem lenta e uniforme.', 'Realizar testes de compatibilidade antes de produzir peças maiores.']),
  '<h3>Possibilidades de exploração</h3>',
  '<p>A técnica também pode ser aplicada à modelagem manual e escultórica, incorporando grafismos diretamente à superfície da argila. É possível combinar massas naturais e pigmentadas, explorar diferentes espessuras de incrustação e criar contrastes entre áreas esmaltadas e não esmaltadas.</p>',
  '<h3>Termos para pesquisa</h3>',
  ul(['Colored Clay Inlay', 'Colored Clay Wheel Throwing', 'Nerikomi Pottery', 'Neriage Pottery', 'Agateware', 'Colored Clay Surface Decoration']),
  '<p>Referência: @sunriseceramics.co</p>',
  '<blockquote>Observação: A descrição foi elaborada a partir das imagens do processo. As proporções de pigmentos são sugestões para experimentação, não a formulação original do artista. A temperatura de queima e a composição do esmalte utilizado não foram confirmadas.</blockquote>',
].join('\n')

export const GUIA_PONTILHAMENTO = 'bib-guia-pontilhamento-terceira-queima'

const passo = (n: number, t: string, txt: string) => `<p><strong>${n}. ${t}</strong><br>${txt}</p>`
const foto = (src: string, legenda: string) => `<figure><img src="${src}" alt="${legenda}" loading="lazy"><figcaption>${legenda}</figcaption></figure>`
const pontilhamento = [
  '<p><strong>Protocolo experimental para obter pontos coloridos sobre um fundo fosco, texturizado e potencialmente poroso.</strong></p>',
  '<p>Caderno de técnicas: superfícies cerâmicas<br>Família: pontilhado com bisnaga (slip trailing)<br>Aplicação: sobre peça já queimada em alta<br>Efeito: pontos em relevo coloridos sobre fundo azul granulado.</p>',
  '<h3>Referência visual</h3>',
  foto('/seed/tecnicas/pontilhamento-peca.jpg', 'Peça azul com pontos vermelhos em relevo. Imagem fornecida pelo usuário.'),
  foto('/seed/tecnicas/pontilhamento-processo.jpg', 'Aplicação dos pontos rosados com bisnaga de precisão. Imagem fornecida pelo usuário.'),
  '<p>A imagem mostra a aplicação de pequenos pontos rosados com uma bisnaga de precisão sobre uma superfície azul granulada.</p>',
  '<p>A técnica lembra o slip trailing, mas a composição dos materiais e as temperaturas usadas na referência não podem ser confirmadas pela fotografia.</p>',
  '<h3>Estratégia proposta</h3>',
  '<table><thead><tr><th>Queima</th><th>Temperatura</th></tr></thead><tbody>',
  '<tr><td>1ª · Biscoito</td><td>950 °C</td></tr>',
  '<tr><td>2ª · Fundo texturizado</td><td>1250 °C</td></tr>',
  '<tr><td>3ª · Relevo colorido</td><td>Até 900 °C</td></tr>',
  '</tbody></table>',
  '<p>O objetivo é separar a maturação da massa cerâmica da decoração em baixa temperatura, ampliando as possibilidades de cor.</p>',
  '<h3>Passo a passo: preparação e aplicação</h3>',
  passo(1, 'Prepare a peça', 'Modele com massa adequada a 1250 °C. Deixe secar completamente e faça o biscoito em torno de 950 °C, respeitando as recomendações da massa.'),
  passo(2, 'Aplique o fundo azul', 'Escolha um esmalte seco (dry glaze) ou engobe refratário formulado para alta temperatura. Procure uma superfície com microtextura e, se possível, porosidade aberta após a queima. Um esmalte mate não é necessariamente poroso.'),
  passo(3, 'Faça a segunda queima', 'Queime a aproximadamente 1250 °C, conforme a faixa de maturação da massa e do revestimento. Use cones testemunha adequados ao ciclo. Deixe esfriar completamente.'),
  passo(4, 'Verifique e limpe a superfície', 'Teste uma gota de água em uma amostra: absorção e escurecimento podem indicar porosidade aberta. Limpe poeira e gordura e deixe secar. Não lixe a seco.'),
  passo(5, 'Prepare a pasta de relevo', 'Prefira uma pasta vitrificável para terceiro fogo, sem chumbo, indicada para superfícies já queimadas. Se formular uma pasta experimental, use frita compatível com a temperatura final, caulim, pigmento adequado e veículo com CMC. A frita favorece a ligação vítrea; o caulim ajuda a sustentar o volume; o CMC auxilia apenas na fixação antes da queima.'),
  passo(6, 'Aplique as bolinhas', 'Ajuste a consistência para que a gota mantenha sua forma. Use bisnaga de precisão com bico fino, mantendo pressão constante. Faça pontos pequenos e espaçados. Deixe secar totalmente antes de manusear ou queimar.'),
  '<h3>Queima e validação</h3>',
  passo(7, 'Faça a terceira queima', 'Utilize a temperatura indicada pelo fabricante da pasta ou da frita, dentro da faixa proposta de 750 a 900 °C, quando compatível. Não presuma que toda frita amadurece a 900 °C. Use ventilação adequada e siga as instruções do produto e do forno.'),
  passo(8, 'Avalie o resultado', 'Após o resfriamento, verifique se os pontos mantiveram o volume, a cor e a aderência. Observe fissuras, desprendimentos, escorrimento e mudanças no fundo. Em amostras, faça um teste moderado de raspagem e repita a inspeção após alguns dias.'),
  '<h3>Matriz inicial de testes</h3>',
  '<p>Prepare três amostras com a mesma massa, pasta, tamanho de pontos e ciclo de terceira queima. Varie apenas o revestimento de fundo.</p>',
  '<table><thead><tr><th>Amostra</th><th>Fundo</th><th>O que observar</th></tr></thead><tbody>',
  '<tr><td>A</td><td>Esmalte mate</td><td>Aderência em superfície vitrificada</td></tr>',
  '<tr><td>B</td><td>Dry glaze</td><td>Ancoragem e preservação do relevo</td></tr>',
  '<tr><td>C</td><td>Engobe sinterizado</td><td>Absorção e resistência da interface</td></tr>',
  '</tbody></table>',
  '<h3>Critérios de aprovação</h3>',
  '<p>Pontos firmes, sem trincas ou destacamento, com volume preservado e cor satisfatória. Registre a identificação dos materiais, temperatura, cone, tamanho dos pontos e fotografias antes e depois da queima.</p>',
  '<h3>Limites do protocolo</h3>',
  '<p>A porosidade ajuda na ancoragem, mas não substitui uma ligação vítrea compatível. A receita e o ciclo ainda precisam ser validados experimentalmente. Use em peças decorativas; não considere o acabamento adequado ao contato alimentar sem ensaios específicos. Evite inalar pós cerâmicos e siga as fichas de segurança.</p>',
  '<h3>Termos para pesquisa</h3>',
  ul(['Slip trailing', 'Raised dots ceramic', 'Dry glaze texture', 'Third firing / overglaze enamel', 'Relief enamel paste']),
  '<blockquote>Origem: imagens fornecidas pelo usuário, usadas só como referência de pesquisa. Protocolo experimental: materiais e temperaturas da peça original não foram confirmados.</blockquote>',
].join('\n')

export const GUIA_PARAFINA = 'bib-guia-emulsao-parafina'

const tabela = (cab: string[], linhas: string[][]) =>
  `<table><thead><tr>${cab.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>` +
  linhas.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table>'
const parafina = [
  '<p><strong>Alternativa experimental ao Mayco AC-302 Wax Resist para cerâmica.</strong></p>',
  '<p>Caderno de ateliê: materiais e superfícies<br>Família: técnicas de reserva (wax resist)<br>Aplicação: sobre biscoito, antes do esmalte<br>Efeito: áreas e grafismos sem esmalte.</p>',
  '<h3>O que é e como funciona</h3>',
  '<p>É uma dispersão de pequenas partículas de parafina em água, estabilizada por emulsificantes. Após a aplicação, a água evapora e a cera forma uma barreira hidrofóbica que dificulta a deposição de esmaltes aquosos. Na queima, a matéria orgânica se decompõe e é eliminada, desde que haja condições adequadas de ventilação e combustão.</p>',
  '<h3>Relação com o Mayco AC-302</h3>',
  '<p>O rótulo do AC-302 descreve um revestimento protetor à base de cera, aplicado para impedir a aderência de cor em áreas selecionadas e removido durante a queima. A emulsão de parafina pode reproduzir esse princípio funcional, mas não há confirmação de que a cera, os aditivos ou as proporções sejam os mesmos da Mayco.</p>',
  tabela(['Aspecto', 'Mayco AC-302', 'Emulsão genérica'], [
    ['Aplicação', 'Pronta para uso', 'A frio; pode exigir ajuste'],
    ['Repelência', 'Produto destinado à cerâmica', 'Depende da composição e do filme'],
    ['Grafismos', 'Uso previsto no rótulo', 'Exige teste de precisão'],
    ['Queima', 'Remoção por queima', 'Exige teste de resíduos e ventilação'],
  ]),
  '<h3>O que comprar</h3>',
  '<p>Procure por “emulsão aquosa de parafina”, preferencialmente com 40–50% de sólidos como ponto de partida. Solicite ficha técnica e FDS, composição geral, teor de sólidos e indicação de resíduos/cinzas. Evite silicone, pigmentos, cargas minerais e produtos com aditivos desconhecidos. Não confunda com parafina líquida (óleo mineral).</p>',
  '<h3>Três amostras de 100 g</h3>',
  tabela(['Amostra', 'Emulsão', 'Água destilada'], [
    ['A · original', '100 g', '0 g'],
    ['B · diluição leve', '90 g', '10 g'],
    ['C · diluição maior', '80 g', '20 g'],
  ]),
  '<p>Misture suavemente em recipientes limpos e identificados. Não aqueça nem adicione detergente. Prepare pequenas quantidades; a diluição pode comprometer a estabilidade e a conservação. Siga as instruções do fornecedor.</p>',
  '<h3>Passo a passo</h3>',
  '<ol>',
  '<li>Prepare placas de biscoito da mesma massa, limpas e secas. Reserve uma área sem cera como controle.</li>',
  '<li>Aplique cada amostra com pincel exclusivo, em linhas finas e áreas preenchidas. Deixe secar completamente.</li>',
  '<li>Aplique o mesmo esmalte aquoso em todas as placas. Remova cuidadosamente as gotas que permanecerem sobre a cera.</li>',
  '<li>Deixe uma margem de segurança sem esmalte junto à base. A cera não impede que o esmalte escorra durante a queima.</li>',
  '<li>Queime conforme a curva adequada à massa e ao esmalte, com exaustão para o exterior e seguindo as orientações do fabricante do forno.</li>',
  '</ol>',
  '<h3>Avaliação para alta temperatura</h3>',
  '<p>Para queimas de 1200–1260 °C, use placas pequenas e proteção refratária adequada. Compare nitidez das bordas, repelência, facilidade de aplicação, resíduos, manchas e defeitos no esmalte. Escolha a menor diluição que ofereça boa aplicação e cobertura. Não use em peças utilitárias sem validar o processo e a segurança do esmalte final.</p>',
  '<h3>Cuidados e limites</h3>',
  ul(['Não fabrique a emulsão aquecendo parafina com água em casa: há risco de queimaduras e incêndio. Prefira adquirir a dispersão pronta.', 'Não descarte sobras na pia; siga a FDS.', 'A cera não é um revestimento permanente.', 'Em caso de falha na aplicação, não conte com lavagem simples para removê-la do biscoito.']),
  '<blockquote>Base da comparação: rótulo Mayco AC-302 Wax Resist da imagem fornecida e princípios gerais de emulsões de cera. A formulação comercial não foi verificada; as proporções acima são propostas de ensaio, não uma receita validada.</blockquote>',
].join('\n')

export const GUIA_LIXIVIACAO = 'bib-guia-teste-lixiviacao'

const lixiviacao = [
  '<p><strong>Triagem visual da resistência química de esmaltes após a queima.</strong></p>',
  '<blockquote><strong>Atenção:</strong> este procedimento é impreciso, não quantifica a migração de substâncias e não certifica segurança alimentar. Um esmalte sem alterações visíveis ainda pode liberar metais ou outros elementos.</blockquote>',
  '<h3>1. Materiais</h3>',
  ul([
    'Duas amostras equivalentes de cerâmica esmaltada e queimada (ou uma amostra com área de controle).',
    'Vinagre branco de acidez declarada, preferencialmente 4–5%, ou limão fresco.',
    'Recipiente de vidro, filme para cobertura, água, pano macio e câmera.',
    'Etiqueta, relógio e luvas para manusear amostras de composição desconhecida.',
  ]),
  '<h3>2. Procedimento com vinagre</h3>',
  '<ol>',
  '<li>Lave, enxágue e seque as amostras. Fotografe sob luz uniforme e identifique a área de controle, que ficará sem ácido.</li>',
  '<li>Mergulhe parcialmente a amostra no vinagre, mantendo uma região comparável fora do líquido, ou use uma segunda amostra como controle.</li>',
  '<li>Cubra o recipiente para reduzir a evaporação. Deixe por 24 horas à temperatura ambiente, sem aquecer. Registre a acidez indicada no rótulo e a temperatura, se possível.</li>',
  '<li>Descarte o líquido sem reutilizá-lo para alimentação. Enxágue a amostra, seque e compare com o controle sob a mesma iluminação. Fotografe novamente.</li>',
  '</ol>',
  '<h3>3. Alternativa com limão</h3>',
  '<p>Coloque a face cortada de meio limão em contato com uma área esmaltada por 24 horas, protegendo contra ressecamento. Enxágue, seque e compare. A acidez e o contato são menos controláveis; prefira vinagre para comparar séries de testes.</p>',
  '<h3>4. Sinais de ataque químico</h3>',
  '<p>Observe perda de brilho, alteração de cor, manchas persistentes, opacificação, aspereza ou deterioração superficial. Use iluminação lateral para evidenciar diferenças de brilho e textura.</p>',
  tabela(['Resultado', 'O que significa'], [
    ['Com alteração', 'Há indício de baixa resistência química nas condições testadas. Não destine a superfície ao contato alimentar sem avaliação técnica.'],
    ['Sem alteração', 'Nenhum ataque visível foi detectado. O resultado é inconclusivo quanto à segurança alimentar.'],
  ]),
  '<h3>5. Por que o teste é impreciso?</h3>',
  '<p>A acidez, temperatura, tempo, área de contato e composição do esmalte influenciam o resultado. A avaliação visual é subjetiva e não detecta migração invisível. Diferentes massas, espessuras, sobreposições e ciclos de queima podem produzir resultados distintos. Mesmo uma queima a 1250 °C não garante estabilidade química.</p>',
  '<h3>6. Quando recorrer ao laboratório</h3>',
  '<p>Para peças destinadas a alimentos e bebidas, procure laboratório competente para ensaios de migração conforme a regulamentação aplicável. Ensaios padronizados de chumbo e cádmio frequentemente empregam ácido acético a 4% por 24 horas, com condições controladas e análise instrumental. Outros elementos podem exigir ensaios específicos. O teste doméstico não substitui esses procedimentos.</p>',
  '<h3>7. Ficha de registro</h3>',
  tabela(['Campo', 'Anotação'], [
    ['Esmalte / lote', ''],
    ['Massa / temperatura / cone', ''],
    ['Ácido / acidez / temperatura', ''],
    ['Início / fim do contato', ''],
    ['Alterações observadas', ''],
    ['Fotos antes e depois / identificação', ''],
  ]),
  '<p>Dica: para guardar o resultado de cada esmalte, copie esta ficha nas notas do teste ou da receita na Esmaltaria.</p>',
].join('\n')

export async function semearGuias() {
  if (!(await db.ajustes.get('seed-guia-lixiviacao-v1'))) {
    if (!(await db.conteudos.get(GUIA_LIXIVIACAO))) {
      const t = Date.UTC(2026, 11, 3, 17)
      await db.conteudos.add({
        id: GUIA_LIXIVIACAO, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Teste caseiro de lixiviação', categoria: 'Testes de esmalte', formato: 'texto', corpo: lixiviacao, arquivos: [],
        autor: 'Guia de ateliê · protocolo doméstico de triagem',
        tags: ['lixiviação', 'teste do vinagre', 'teste do limão', 'segurança alimentar', 'louça', 'esmalte', 'chumbo', 'cádmio'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-lixiviacao-v1', valor: true })
  }
  if (!(await db.ajustes.get('seed-guia-parafina-v1'))) {
    if (!(await db.conteudos.get(GUIA_PARAFINA))) {
      const t = Date.UTC(2026, 11, 3, 2)
      await db.conteudos.add({
        id: GUIA_PARAFINA, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Emulsão aquosa de parafina', categoria: 'Técnicas de aplicação', formato: 'texto', corpo: parafina, arquivos: [],
        autor: 'Protocolo experimental · alternativa ao Mayco AC-302',
        tags: ['parafina', 'cera', 'wax resist', 'reserva', 'AC-302', 'Mayco', 'esmalte'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-parafina-v1', valor: true })
  }
  if (!(await db.ajustes.get('seed-guia-pontilhamento-v1'))) {
    if (!(await db.conteudos.get(GUIA_PONTILHAMENTO))) {
      const t = Date.UTC(2026, 11, 2, 13)
      await db.conteudos.add({
        id: GUIA_PONTILHAMENTO, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Pontilhamento em relevo com terceira queima', categoria: 'Técnicas de decoração', formato: 'texto', corpo: pontilhamento, arquivos: [],
        autor: 'Protocolo experimental · imagens fornecidas pelo usuário',
        tags: ['pontilhamento', 'relevo', 'terceira queima', 'slip trailing', 'bisnaga', 'dry glaze', 'engobe', 'decoração'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-pontilhamento-v1', valor: true })
  }
  if (!(await db.ajustes.get('seed-guia-nerikomi-v1'))) {
    if (!(await db.conteudos.get(GUIA_NERIKOMI))) {
      const t = Date.UTC(2026, 10, 26, 17, 20)
      await db.conteudos.add({
        id: GUIA_NERIKOMI, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Nerikomi no torno (Neriage)', categoria: 'Técnicas de decoração', formato: 'texto', corpo: nerikomi, arquivos: [],
        autor: '@sunriseceramics.co (referência)', tags: ['nerikomi', 'neriage', 'agateware', 'argila colorida', 'torno', 'decoração de massa'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-nerikomi-v1', valor: true })
  }
  if (await db.ajustes.get('seed-guia-vinagre-v1')) return
  if (!(await db.conteudos.get(GUIA_VINAGRE))) {
    const t = Date.UTC(2026, 10, 26, 17)
    await db.conteudos.add({
      id: GUIA_VINAGRE, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
      titulo: 'Como usar vinagre no esmalte', categoria: 'Técnicas de aplicação', formato: 'texto', corpo, arquivos: [],
      tags: ['vinagre', 'floculação', 'floculante', 'esmalte', 'preparo'],
    })
  }
  await db.ajustes.put({ chave: 'seed-guia-vinagre-v1', valor: true })
}

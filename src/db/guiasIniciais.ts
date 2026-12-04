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

export const GUIA_BARBOTINA_RELEVO = 'bib-guia-barbotina-relevo-escamas'

const sec = (t: string, txt: string) => `<h4>${t}</h4>\n<p>${txt}</p>`
const barbotinaRelevo = [
  '<p><strong>Slip trailing · texturização em escamas</strong></p>',
  '<p>Guia técnico de experimentação para decoração de superfícies cerâmicas. A técnica consiste em depositar cordões de barbotina espessa e deformá-los ainda úmidos para produzir relevos ritmados, semelhantes a escamas.</p>',
  foto('/seed/tecnicas/barbotina-relevo-referencia.jpg', 'Referência fornecida: publicação de loveinpottery sobre Lyssandra Gallup (@lyssandragal). O frame mostra a deposição de cordões no torno.'),
  sec('O que sabemos da referência', 'A legenda descreve barbotina de porcelana em faixas espessas, seguida de batidas suaves de cima para baixo para formar escamas sobrepostas. A formulação, ferramenta de pressão, temperaturas e tempos exatos não são informados. As orientações seguintes são um protocolo experimental de ateliê, não uma reprodução certificada do método da artista.'),
  '<h3>Materiais e preparação</h3>',
  sec('Materiais', 'Argila da peça; barbotina da mesma massa ou compatível; água; balança; recipiente com tampa; peneira de aproximadamente 60–80 mesh; bisnaga flexível com bico de 2–4 mm; torno ou bandeja giratória; espátula pequena arredondada ou ferramenta de silicone; plástico para secagem; placas de teste.'),
  sec('Escolha da massa', 'Comece usando a mesma argila da peça para reduzir diferenças de retração. Porcelana pode produzir detalhes finos, mas sobre grés ou terracota exige testes de aderência, retração e compatibilidade de queima. Não presuma que duas massas de mesma faixa térmica sejam compatíveis.'),
  sec('Receita inicial de barbotina', 'Para um lote pequeno, use 100 g de argila seca da mesma massa e 35 g de água como ponto de partida. Deixe hidratar em recipiente fechado, misture e acrescente água em incrementos de 2–5 g até obter extrusão contínua. A quantidade real depende da massa. Alternativamente, use aparas úmidas limpas e ajuste com pouca água. Peneire antes de carregar a bisnaga.'),
  sec('Consistência desejada', 'A barbotina deve sair sem esforço excessivo, formar um cordão arredondado e manter o relevo sem escorrer. Se rachar ao sair, hidrate e misture; se achatar imediatamente, deixe perder água ou incorpore barbotina mais concentrada. Evite adicionar defloculante sem testes: pode alterar a fluidez e o comportamento de secagem.'),
  sec('Segurança', 'Evite poeira de sílica: prefira manipulação úmida, limpeza com pano molhado e nunca varra resíduos secos. Não use utensílios de cozinha. Identifique os recipientes.'),
  '<h3>Aplicação dos cordões</h3>',
  sec('1. Prepare a superfície', 'Use uma peça em ponto de couro macio, firme o suficiente para não deformar sob pressão. A superfície deve estar limpa, sem poeira ou água livre. Se estiver muito seca, não tente compensar encharcando-a: prepare outra amostra.'),
  sec('2. Teste a bisnaga', 'Elimine bolhas de ar e faça um cordão em uma placa da mesma massa. Comece com 2–4 mm de largura e aproximadamente 1–2 mm de altura; são dimensões de ensaio, não especificações da artista.'),
  sec('3. Centralize e gire', 'Posicione a peça no torno ou bandeja. Gire lentamente, mantenha o bico próximo da superfície sem raspar e pressione a bisnaga de forma constante. Apoie a mão para estabilizar a distância. Faça uma volta completa, alivie a pressão e una discretamente as pontas.'),
  sec('4. Construa as faixas', 'Comece na região inferior e avance para cima, se isso facilitar o acesso. Faça cordões paralelos com espaçamento inicial de 3–6 mm entre centros, ajustando conforme a largura. Evite sobrecarregar a parede. Em peças grandes, trabalhe por setores para manter a umidade.'),
  sec('5. Aguarde o ponto de manipulação', 'O cordão deve perder o brilho excessivamente molhado, mas continuar plástico. Teste com a ferramenta: a marca deve permanecer sem arrancar material nem grudar demais. O tempo depende da umidade, espessura e ambiente; não há intervalo universal.'),
  '<h3>Formação das escamas</h3>',
  sec('6. Pressione de cima para baixo', 'Com o torno parado, use a ponta arredondada de uma espátula ou silicone. Toque a parte superior do cordão e faça uma pressão curta para baixo, deslocando levemente a barbotina. Repita ao redor da peça. Experimente alternar a posição das marcas entre fileiras para obter sobreposição visual.'),
  foto('/seed/tecnicas/barbotina-relevo-esquema.png', 'Cordões paralelos → marcas alternadas. Esquema conceitual do padrão, não desenho extraído do vídeo.'),
  sec('7. Controle a pressão', 'Use força suficiente para deformar o relevo, mas não para atingir a parede da peça. Limpe a ferramenta entre marcas. Se a barbotina estiver grudando, aguarde um pouco; se estiver rasgando, a superfície pode ter secado demais.'),
  sec('Variações', 'Pressões verticais criam escamas; marcas diagonais sugerem penas; alternância de largura cria ritmos orgânicos. Teste também cordões descontínuos, texturas localizadas e áreas lisas de contraste. Não adicione água diretamente sobre os relevos recém-formados.'),
  '<h3>Secagem, queima e esmaltação</h3>',
  sec('Secagem', 'Cubra frouxamente com plástico e mantenha longe de sol, vento e aquecedores. Abra a cobertura progressivamente para igualar a perda de umidade entre corpo e relevo. Peças espessas podem exigir vários dias ou mais. Só queime quando completamente secas; a estabilidade da massa em pesagens sucessivas é um indicador auxiliar.'),
  sec('Primeira queima', 'Siga a curva de biscoito indicada para a massa. Como exemplo, muitas massas de alta temperatura aceitam biscoito na faixa de 900–1000 °C, mas confirme com o fabricante. Use aquecimento inicial conservador e ventilação adequada do forno; não queime peças ainda úmidas.'),
  sec('Esmaltação', 'Esmaltes translúcidos ou reativos podem destacar depressões e bordas. Esmaltes muito opacos ou espessos podem ocultar o desenho. Aplique camadas controladas por pincel, banho ou pulverização em cabine apropriada. Evite acúmulo excessivo entre escamas e mantenha margem sem esmalte no pé.'),
  sec('Queima final', 'Para o trabalho em alta temperatura do ateliê, 1200–1280 °C é uma faixa de interesse, não uma curva universal. Escolha somente a temperatura compatível com corpo, barbotina, esmalte e limite do forno. Use cones testemunha para verificar o trabalho térmico. Em esmaltes fluidos, utilize placa de proteção adequada.'),
  sec('Uso alimentar', 'A textura pode dificultar a higienização. Para louça funcional, prefira relevos externos e interior liso, com esmalte apropriado e validado no conjunto final. Não considere uma peça segura apenas pela temperatura de queima ou pelo rótulo do esmalte.'),
  '<h3>Diagnóstico e testes</h3>',
  tabela(['Problema', 'Causa provável e ajuste'], [
    ['Cordão escorre', 'Barbotina muito fluida ou aplicação excessiva. Aumente a concentração e reduza o diâmetro.'],
    ['Relevo se desprende', 'Diferença de umidade ou retração, superfície seca ou incompatibilidade. Teste a mesma massa e seque lentamente.'],
    ['Rachaduras no relevo', 'Espessura excessiva ou secagem desigual. Reduza o volume e proteja a peça durante a secagem.'],
    ['Marcas pouco definidas', 'Pressão precoce, barbotina fluida ou ferramenta inadequada. Aguarde o ponto plástico e ajuste o formato.'],
    ['Esmalte esconde a textura', 'Camada excessiva ou opacidade alta. Compare espessuras e esmaltes translúcidos.'],
    ['Bolhas ou falhas no esmalte', 'Podem envolver aplicação, gases da massa e curva de queima. Compare com amostra lisa de controle.'],
  ]),
  sec('Matriz de ensaios', 'Faça seis placas com a mesma massa: três larguras de cordão (2, 3 e 4 mm), cada uma em dois pontos de manipulação (mais úmido e mais firme). Mantenha as demais variáveis constantes. Após selecionar a melhor textura, teste três esmaltes em amostras equivalentes, incluindo uma região sem esmalte.'),
  '<h3>Ficha para o aplicativo</h3>',
  sec('Cadastro', 'Nome: Barbotina em relevo (Slip Trailing). Variação: textura em escamas. Categoria: decoração e texturização. Estágio: ponto de couro macio. Dificuldade: intermediária. Queima: conforme sistema cerâmico utilizado.'),
  sec('Campos de registro', 'Código da amostra; data; massa do corpo; composição da barbotina; proporção de água; diâmetro do bico; largura e altura do cordão; espaçamento; ferramenta; intervalo até manipulação; condições de secagem; curva de biscoito; esmalte e número de camadas; curva final e cone testemunha.'),
  sec('Registro fotográfico', 'Fotografe a peça após aplicação, após pressão, completamente seca, após biscoito e após esmaltação final. Use luz lateral para destacar relevos e uma régua para comparar dimensões. Registre rachaduras, aderência, definição, escorrimento e resultado tátil.'),
  sec('Critérios de aprovação', 'Relevo firme, sem desprendimentos ou rachaduras; padrão definido; ausência de defeitos relevantes após a queima; esmalte sem escorrer até a base. Para uso funcional, acrescente os critérios de higiene e segurança pertinentes.'),
  sec('Termos para pesquisa', 'Slip trailing; porcelain slip texturing; textured slip decoration; thick slip decoration; slip scale texture. Os últimos termos são descrições úteis para busca, não necessariamente nomes de técnicas formalmente padronizados.'),
  sec('Referência e limites', 'Publicação de loveinpottery sobre Lyssandra Gallup, fornecida em captura de tela pelo usuário. Perfil: <a href="https://www.instagram.com/lyssandragal/" target="_blank" rel="noreferrer">instagram.com/lyssandragal</a>. Não houve consulta ao vídeo completo nem validação prática deste protocolo. As proporções e dimensões sugeridas são pontos de partida experimentais.'),
].join('\n')

export const GUIA_REFRATARIOS = 'bib-guia-protecao-placas-refratarias'

const p = (t: string) => `<p>${t}</p>`
const lk = (href: string, t: string) => `<a href="${href}" target="_blank" rel="noreferrer">${t}</a>`
const refratarios = [
  '<p><strong>Técnicas para evitar a aderência de esmaltes durante a queima</strong></p>',
  p('Guia de ateliê para alta temperatura: 1.200 a 1.280 °C.'),
  p('Durante a queima, o esmalte se transforma em uma fase vítrea capaz de escorrer, penetrar nos poros da placa e reagir com o material refratário. Ao esfriar, pode unir a peça à prateleira, arrancar fragmentos ou comprometer sua resistência.'),
  '<h3>1. Preparação da peça</h3>',
  p('Limpe completamente o pé e todas as superfícies que entrarão em contato com a placa. Use esponja úmida e confira se não restaram partículas de esmalte. Uma faixa inicial de 5 a 10 mm sem esmalte pode servir para esmaltes estáveis; aumente conforme os resultados dos testes de fluidez. Não existe margem universal segura.'),
  p('Controle a espessura da aplicação, especialmente em sobreposições e relevos. Evite acúmulos próximos à base. A cera de reserva (wax resist) facilita a limpeza, mas queima no forno e não constitui uma barreira contra esmalte fundido.'),
  '<h3>2. Testes de escorrimento</h3>',
  p('Faça corpos de prova verticais com a mesma massa, espessura de esmalte e ciclo previstos para a obra. Coloque-os sobre bases coletoras. Registre temperatura, cone pirométrico, patamar, aplicação e distância percorrida pelo esmalte. Repita quando alterar a receita ou a curva de queima.'),
  p('O calor acumulado, a viscosidade do esmalte e a geometria da peça influenciam o escorrimento. Um esmalte estável em uma queima pode se tornar mais fluido em outra.'),
  '<h3>Engobe de muratura e kiln wash</h3>',
  p('O kiln wash é uma camada refratária de sacrifício que separa a placa do esmalte. No Brasil, um produto equivalente é vendido como engobe de muratura para placas e mobiliário de forno.'),
  '<h3>3. Qual muratura comprar?</h3>',
  p(`Engobe de Muratura – em pó para preparo, Oxid Produtos Cerâmicos. O fornecedor informa uso até 1.300 °C, especificamente para placas, suportes e móveis de forno. A versão pronta para aplicação informa caulim, alumina e bentonita como componentes. As proporções não são divulgadas.`),
  p('Não confundir com argamassa de assentamento, cimento refratário ou engobe industrial para verso de revestimentos. A denominação muratura, isoladamente, não garante adequação. Exija indicação expressa para proteção de placas e temperatura compatível.'),
  '<h4>Preparo e aplicação</h4>',
  p('Para o produto em pó citado, misture 1 kg de pó com 1,2 kg de água (ou 100 g com 120 g). Homogeneíze e mantenha a suspensão agitada. Aplique duas a três demãos finas com pincel, secando entre elas. Deixe secar totalmente ao ar; o fornecedor não exige pré-queima.'),
  p('Aplique na face superior da placa, deixando uma margem junto às bordas. Não revista a face inferior, resistências ou paredes do forno. Em placas de carbeto, confirme antes se o fabricante permite revestimento.'),
  p('Inspecione a cada queima. Remova áreas soltas e resíduos antes de retocar. Evite acumular camadas grossas, que podem descascar e contaminar as obras. O revestimento não garante proteção contra grandes poças de esmalte.'),
  '<h3>4. Kiln wash preparado no ateliê</h3>',
  p('Uma formulação experimental sem adição de sílica livre é: 50% alumina calcinada, 25% caulim calcinado e 25% caulim cru, em massa seca. Para 200 g: 100 g, 50 g e 50 g, respectivamente. Não é a fórmula comercial da muratura.'),
  tabela(['Material', '%', 'Para 200 g'], [
    ['Alumina calcinada', '50%', '100 g'],
    ['Caulim calcinado', '25%', '50 g'],
    ['Caulim cru', '25%', '50 g'],
  ]),
  p('Adicione água aos poucos até obter suspensão pincelável. O caulim cru auxilia a aderência; o calcinado reduz a retração de secagem. Teste primeiro em uma pequena placa compatível, verificando descascamento, aderência e facilidade de remoção após a queima. Não há garantia de desempenho para toda combinação de esmalte e refratário.'),
  '<h3>5. Bases coletoras (kiln cookies)</h3>',
  p('Use discos ou pequenas bandejas de massa refratária compatível com a temperatura de trabalho, previamente secos e queimados conforme a massa. Devem ser maiores que a projeção da peça, com margem suficiente para recolher o esmalte. Uma borda elevada ajuda a conter volumes maiores.'),
  p('Aplique proteção compatível na superfície coletora, quando indicado. A base é sacrificável: se o esmalte aderir, perde-se o coletor em vez da prateleira. Para esmaltes cristalinos ou muito fluidos, prefira bandejas dedicadas com capacidade de contenção adequada.'),
  '<h3>6. Separadores e suportes</h3>',
  p('Em aplicações especiais, pequenas porções de massa refratária rica em alumina (wadding) podem separar superfícies sem esmalte. Teste a formulação e a estabilidade. Não use como solução para apoiar diretamente grandes superfícies esmaltadas. Suportes de alta temperatura podem deformar ou marcar a peça; confirme sua classificação e carga admissível.'),
  '<h3>7. Escolha do refratário</h3>',
  p('Placas de carbeto de silício (SiC) oferecem boa resistência mecânica, condutividade térmica e estabilidade. Algumas versões densas, de baixa porosidade, permitem remover respingos de esmalte com maior facilidade. Isso não significa que todo carbeto seja antiaderente: esmaltes podem aderir ou atacar quimicamente a superfície.'),
  p('Antes da compra, confirme o tipo de SiC, a porosidade, a temperatura máxima, a capacidade de carga, a indicação para forno elétrico e a necessidade de kiln wash. Não aplique revestimento em placas cujo fabricante o desaconselha.'),
  '<blockquote><strong>Atenção:</strong> o SiC pode conduzir eletricidade. Nunca permita contato com resistências e respeite os afastamentos do fabricante do forno. Distribua as cargas e alinhe os suportes entre prateleiras.</blockquote>',
  '<h3>8. Limpeza e segurança</h3>',
  p('Espere o resfriamento completo. Desligue o forno antes de manipular o interior. Remova respingos apenas com métodos autorizados pelo fabricante, sem golpes fortes. Não force uma peça aderida nem use choque térmico para soltá-la.'),
  p('Evite lixamento a seco, ar comprimido e varrição de poeira. Use limpeza úmida quando compatível, proteção ocular, respirador adequado ao particulado (PFF2 ou superior conforme avaliação de risco) e controle de poeira. Consulte a ficha de segurança dos produtos. Se houver trinca profunda, perda de seção ou deformação, retire a placa de serviço.'),
  '<h3>Escolha da técnica e rotina de queima</h3>',
  tabela(['Situação', 'O que usar'], [
    ['Esmalte estável', 'Pé limpo, margem sem esmalte e placa protegida conforme indicação do fabricante.'],
    ['Esmalte novo ou sobreposição', 'Teste vertical, base coletora e proteção da prateleira.'],
    ['Esmalte cristalino ou escorrimento intencional', 'Coletor dedicado com borda, dimensionado para o volume esperado; não dependa apenas de muratura ou carbeto.'],
    ['Placa de carbeto de baixa aderência', 'Siga a orientação específica do fabricante e use coletor para experiências de maior risco.'],
  ]),
  '<h3>Checklist antes de fechar o forno</h3>',
  '<ol>',
  '<li>Pés limpos e margem sem esmalte conferida.</li>',
  '<li>Placas íntegras, secas e com proteção em bom estado.</li>',
  '<li>Coletores sob peças experimentais.</li>',
  '<li>Suportes estáveis e afastamentos corretos.</li>',
  '<li>Curva de queima e cones adequados ao esmalte e à massa.</li>',
  '</ol>',
  '<h3>Referências e limites</h3>',
  p('As instruções comerciais de muratura foram verificadas nas páginas do fornecedor abaixo. A receita caseira e as margens de segurança são pontos de partida experimentais, não especificações certificadas. A ficha técnica do forno e das placas prevalece.'),
  ul([
    lk('https://oxid.com.br/products/engobe-de-muratura', 'Oxid — Engobe de Muratura em pó'),
    lk('https://oxid.com.br/products/engobe-de-muratura-pronto-para-aplicacao', 'Oxid — Engobe de Muratura pronto'),
    lk('https://www.quartzolit.weber/files/br/2018-01/refratrio_quartzolit.pdf', 'Quartzolit — boletim de argamassa refratária') + ' (exemplo de produto inadequado para esta finalidade)',
  ]),
  '<blockquote>Relacionado: para o teste do esmalte depois da queima, veja Técnicas › Testes de esmalte › "Teste caseiro de lixiviação".</blockquote>',
].join('\n')

export async function semearGuias() {
  if (!(await db.ajustes.get('seed-guia-refratarios-v1'))) {
    if (!(await db.conteudos.get(GUIA_REFRATARIOS))) {
      const t = Date.UTC(2026, 11, 4, 22, 15)
      await db.conteudos.add({
        id: GUIA_REFRATARIOS, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Proteção das placas refratárias', categoria: 'Forno', formato: 'texto', corpo: refratarios, arquivos: [],
        autor: 'Mar de Lama · Caderno técnico',
        tags: ['placas refratárias', 'prateleira', 'kiln wash', 'engobe de muratura', 'muratura', 'escorrimento', 'kiln cookies', 'carbeto de silício', 'forno'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-refratarios-v1', valor: true })
  }
  if (!(await db.ajustes.get('seed-guia-barbotina-relevo-v1'))) {
    if (!(await db.conteudos.get(GUIA_BARBOTINA_RELEVO))) {
      const t = Date.UTC(2026, 11, 4, 15, 45)
      await db.conteudos.add({
        id: GUIA_BARBOTINA_RELEVO, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0,
        titulo: 'Barbotina em relevo: textura em escamas', categoria: 'Técnicas de decoração', formato: 'texto', corpo: barbotinaRelevo, arquivos: [],
        autor: 'Protocolo experimental · referência: Lyssandra Gallup (@lyssandragal)',
        tags: ['barbotina', 'slip trailing', 'relevo', 'escamas', 'textura', 'bisnaga', 'porcelana', 'decoração'],
      })
    }
    await db.ajustes.put({ chave: 'seed-guia-barbotina-relevo-v1', valor: true })
  }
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

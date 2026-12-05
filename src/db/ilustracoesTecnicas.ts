import { db } from './schema'

/**
 * Fotos reais nos guias de Técnicas. Vêm do acervo do Digitalfire (Tony Hansen), carregadas direto de lá,
 * com crédito e link para a página de origem. Uso pessoal de estudo, sem fins comerciais (pedido do Marcelo, 04/12/2026).
 * Cada foto entra no texto do guia logo antes de um trecho fixo (`antes`); sem `antes`, vai para o fim.
 * Se o trecho não existe mais (texto editado), a foto é pulada: nada do que o Marcelo escreveu muda.
 * Os gráficos das duas curvas de queima (SVG próprios) continuam, por serem dados e não ilustração.
 */
interface Ilustracao { id: string; src: string; legenda: string; fonte?: string; antes?: string }

const DF = 'https://s3-us-west-2.amazonaws.com/reference/images/'
const P = '/seed/tecnicas/'
const dfPag = (p: string) => `https://digitalfire.com/${p}`

export const ILUSTRACOES: Ilustracao[] = [
  // vinagre
  { id: 'bib-guia-vinagre-esmalte', src: DF + 'pictures/taxsugyvaf.jpg', fonte: dfPag('glossary/flocculation'), antes: '<h3>Quando usar</h3>',
    legenda: 'Mesma barbotina, mesma quantidade de água: sem floculante ela escorre (esquerda); floculada, fica por igual na parede (direita).' },
  { id: 'bib-guia-vinagre-esmalte', src: DF + 'glossary/cuffykehor.jpg', fonte: dfPag('glossary/flocculation'), antes: '<h3>Se passou do ponto</h3>',
    legenda: 'O ponto certo na peça: a camada floculada (esquerda) cobre por igual; a outra (direita) escorre e afina na borda.' },
  // Nerikomi
  { id: 'bib-guia-nerikomi-torno', src: DF + 'materials/vabhamajok.jpg', fonte: dfPag('picture/955'), antes: '<h3>Materiais</h3>',
    legenda: 'Tigelas de porcelana com argila colorida incorporada, torneadas: o desenho se estica com a parede.' },
  { id: 'bib-guia-nerikomi-torno', src: DF + 'pictures/cuznuzekom.jpg', fonte: dfPag('picture/951'), antes: '<p><strong>6. Revelação do desenho',
    legenda: 'Porcelana marmorizada com corante azul-esverdeado, queimada em cone 6.' },
  { id: 'bib-guia-nerikomi-torno', src: DF + 'pictures/ao7nkzekss.jpg', fonte: dfPag('picture/2089'), antes: '<h3>Efeitos produzidos</h3>',
    legenda: 'Grés claro e escuro marmorizados no torno, com esmalte azul de rutilo: as faixas mostram o movimento do levantamento.' },
  // pontilhamento
  { id: 'bib-guia-pontilhamento-terceira-queima', src: DF + 'pictures/f4m5vztdo2.jpg', fonte: dfPag('picture/1876'), antes: '<h3>Estratégia proposta</h3>',
    legenda: 'Pontos e linhas de barbotina aplicados com bisnaga em porcelana, sob esmalte transparente (cone 6).' },
  // barbotina em relevo
  { id: 'bib-guia-barbotina-relevo-escamas', src: DF + 'pictures/mawvuvitad.jpg', fonte: dfPag('picture/1223'), antes: '<h3>Secagem, queima e esmaltação</h3>',
    legenda: 'Tigelas com relevo de barbotina aplicado com bisnaga, depois da queima (cone 6).' },
  { id: 'bib-guia-barbotina-relevo-escamas', src: DF + 'glossary/tonpuherek.jpg', fonte: dfPag('picture/870'), antes: '<h3>Diagnóstico e testes</h3>',
    legenda: 'Incisão (esquerda) e barbotina em relevo (direita) sob o mesmo esmalte: o esmalte se acumula nas depressões e realça o desenho.' },
  // parafina
  { id: 'bib-guia-emulsao-parafina', src: DF + 'pictures/g4facwwugy.jpeg', fonte: dfPag('picture/2847'), antes: '<h3>Cuidados e limites</h3>',
    legenda: 'Defeito a observar no teste: cera de reserva onde não devia causou furinhos (pinholes) no esmalte transparente.' },
  // lixiviação
  { id: 'bib-guia-teste-lixiviacao', src: DF + 'pictures/38ztngf6a9.jpg', fonte: dfPag('test/70'), antes: '<h3>4. Sinais de ataque químico</h3>',
    legenda: 'Teste do limão: rodela sobre uma placa de esmalte com cobre, deixada por 24 horas.' },
  { id: 'bib-guia-teste-lixiviacao', src: DF + 'pictures/3va8q49npi.jpeg', fonte: dfPag('test/70'), antes: '<h3>5. Por que o teste é impreciso?</h3>',
    legenda: 'Dois esmaltes pretos depois do vinagre e do limão: o de cima não mudou; no de baixo, a área atacada perdeu brilho.' },
  // proteção das placas refratárias
  { id: 'bib-guia-protecao-placas-refratarias', src: DF + 'pictures/2sae2zirz2.jpg', fonte: dfPag('picture/2082'), antes: '<h3>Engobe de muratura e kiln wash</h3>',
    legenda: 'Placa de teste cujo esmalte escorreu até a prateleira: como ela tinha kiln wash, a camada de sacrifício saiu junto e a prateleira ficou inteira.' },
  { id: 'bib-guia-protecao-placas-refratarias', src: DF + 'pictures/4vempjyknw.jpg', fonte: dfPag('picture/2073'), antes: '<h3>4. Kiln wash preparado no ateliê</h3>',
    legenda: 'Inspeção a cada queima: à esquerda, kiln wash uniforme; à direita, rachado e descascando. As áreas soltas saem antes de retocar.' },
  { id: 'bib-guia-protecao-placas-refratarias', src: DF + 'pictures/zxx8hwkkbg.jpg', fonte: dfPag('picture/2068'), antes: '<h3>8. Limpeza e segurança</h3>',
    legenda: 'Kiln wash descascando numa placa de carbeto de silício: os flocos soltos podem grudar no pé das peças. Confirme com o fabricante se a sua placa aceita revestimento.' },
  // desenho sobre biscoito e fixação
  { id: 'bib-guia-desenho-biscoito-fixacao', src: DF + 'pictures/7mxy5e5plb.jpg', fonte: dfPag('picture/3545'), antes: '<h3>2. Possibilidades expressivas</h3>',
    legenda: 'Pratos decorados com subesmalte e cobertos de esmalte transparente (Pridham Pottery): o transparente intensifica as cores e protege o desenho.' },
  { id: 'bib-guia-desenho-biscoito-fixacao', src: DF + 'glossary/cekgumyzok.jpg', fonte: dfPag('picture/930'), antes: '<h3>8. Defeitos e diagnóstico</h3>',
    legenda: 'Traço que se difunde no esmalte fundido: o azul de cobalto "sangrou" para dentro do transparente. Esmalte fluido demais ou patamar longo favorecem o efeito.' },
  { id: 'bib-guia-desenho-biscoito-fixacao', src: DF + 'pictures/hmiikgax6h.jpg', fonte: dfPag('picture/2147'), antes: '<h3>9. Protocolo de testes de ateliê</h3>',
    legenda: 'Subesmalte pintado sobre o biscoito e esmaltado sem queima intermediária: o transparente formou bolhas e furos sobre a cor. Os aglutinantes orgânicos ainda estavam ali.' },
  // aplicação
  { id: 'bib-aplicacao', src: DF + 'pictures/zrfqtten1e.jpg', fonte: dfPag('picture/2126'), antes: '<p>Registrar em cada teste',
    legenda: 'Esmalte de pincel em potes e esmalte de imersão no balde: o mesmo esmalte pode ser preparado para cada jeito de aplicar.' },
  { id: 'bib-aplicacao', src: DF + 'pictures/dgbufjfh7s.jpg', fonte: dfPag('glossary/thixotropy'),
    legenda: 'Duas canecas mergulhadas no mesmo esmalte: numa, a camada escorreu e formou gota na borda. Por isso vale anotar espessura e ponto.' },
  // mascaramento
  { id: 'bib-mascaramento', src: DF + 'pictures/buz2lak6m9.jpg', fonte: dfPag('picture/704'), antes: '<h3>Látex líquido (Latex Resist)</h3>',
    legenda: 'Dois esmaltes que se encontram na borda: a cera de reserva delimita onde cada um termina.' },
  // curvas
  { id: 'bib-curva-biscoito-1050', src: DF + 'pictures/cojfifadih.jpg', fonte: dfPag('picture/1032'), antes: '<blockquote>',
    legenda: 'A mesma caneca antes e depois do biscoito: crua (esquerda) e biscoitada (direita).' },
  { id: 'bib-curva-biscoito-1050', src: P + 'curva-biscoito-1050.svg', antes: '<blockquote>', legenda: 'A mesma programação em gráfico: temperatura ao longo do tempo.' },
  { id: 'bib-curva-esmalte-1260', src: DF + 'pictures/ojgpa8f7wa.jpg', fonte: dfPag('glossary/firing+schedule'), antes: '<blockquote>',
    legenda: 'Forno elétrico com controlador: a programação é digitada em segmentos (taxa, temperatura, patamar) e o controlador mostra o gráfico.' },
  { id: 'bib-curva-esmalte-1260', src: DF + 'pictures/ex629d6s81.jpg', fonte: dfPag('glossary/firing+schedule'), antes: '<blockquote>',
    legenda: 'Cones de referência depois da queima: o da esquerda dobrou no ponto; o da direita, menos. Use cones para conferir a curva.' },
  { id: 'bib-curva-esmalte-1260', src: P + 'curva-esmalte-1260.svg', antes: '<blockquote>', legenda: 'A mesma programação em gráfico: temperatura ao longo do tempo.' },
]

const credito = (i: Ilustracao) => i.fonte ? ` Foto: <a href="${i.fonte}" target="_blank" rel="noreferrer">Digitalfire (Tony Hansen)</a>.` : ''
const figura = (i: Ilustracao) => `<figure><img src="${i.src}" alt="${i.legenda.replace(/"/g, '&quot;')}" loading="lazy"><figcaption>${i.legenda}${credito(i)}</figcaption></figure>`

/** Desenhos esquemáticos da versão anterior (troca por fotos): saem do texto. */
const DESENHOS = /<figure><img src="\/seed\/tecnicas\/(?!curva-)[a-z-]+\.svg"[^>]*>(?:(?!<\/figure>)[\s\S])*<\/figure>\n?/g

/** Texto do guia sem os desenhos antigos e com as fotos que ainda faltam. */
export function comIlustracoes(id: string, corpo: string) {
  let html = corpo.replace(DESENHOS, '')
  for (const i of ILUSTRACOES.filter((x) => x.id === id)) {
    if (html.includes(i.src)) continue
    if (!i.antes) { html += '\n' + figura(i); continue }
    const k = html.indexOf(i.antes)
    if (k >= 0) html = html.slice(0, k) + figura(i) + '\n' + html.slice(k)
  }
  return html
}

/** Aplica nos guias já guardados no aparelho (sem mudar a data, para não mexer na ordem das listas). */
export async function ilustrarTecnicas() {
  const chave = 'fix-ilustracoes-tecnicas-v4'
  if (await db.ajustes.get(chave)) return
  for (const id of new Set(ILUSTRACOES.map((i) => i.id))) {
    const c = await db.conteudos.get(id)
    if (!c?.corpo || c.excluido) continue
    const novo = comIlustracoes(id, c.corpo)
    if (novo !== c.corpo) await db.conteudos.update(id, { corpo: novo })
  }
  await db.ajustes.put({ chave, valor: true })
}

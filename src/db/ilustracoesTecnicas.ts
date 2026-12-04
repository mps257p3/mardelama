import { db } from './schema'

/**
 * Ilustrações esquemáticas dos guias de Técnicas (desenhos próprios em public/seed/tecnicas/*.svg).
 * Cada uma entra no texto do guia logo antes de um trecho fixo (`antes`); sem `antes`, vai para o fim.
 * Se o trecho não existe mais (texto editado), a ilustração é pulada: nada do que o Marcelo escreveu muda.
 */
interface Ilustracao { id: string; src: string; legenda: string; antes?: string }

const P = '/seed/tecnicas/'
export const ILUSTRACOES: Ilustracao[] = [
  { id: 'bib-guia-vinagre-esmalte', src: P + 'vinagre-balde.svg', antes: '<h3>Quando usar</h3>', legenda: 'Sem floculante, o esmalte assenta duro no fundo; com vinagre, fica em suspensão por igual. Ilustração esquemática.' },
  { id: 'bib-guia-vinagre-esmalte', src: P + 'vinagre-ponto.svg', antes: '<h3>Se passou do ponto</h3>', legenda: 'O teste do ponto na plaquinha: ralo, no ponto e passado do ponto. Ilustração esquemática.' },
  { id: 'bib-guia-nerikomi-torno', src: P + 'nerikomi-pigmento.svg', antes: '<p>As proporções devem ser ajustadas', legenda: 'Faixas de pigmento e a intensidade de cor esperada. Ilustração esquemática.' },
  { id: 'bib-guia-nerikomi-torno', src: P + 'nerikomi-montagem.svg', antes: '<p><strong>6. Revelação do desenho', legenda: 'Do rolinho ao grafismo: as cores entram na massa e se esticam quando a parede sobe. Ilustração esquemática.' },
  { id: 'bib-guia-pontilhamento-terceira-queima', src: P + 'pontilhamento-queimas.svg', antes: '<h3>Passo a passo: preparação e aplicação</h3>', legenda: 'As três queimas do protocolo. Ilustração esquemática.' },
  { id: 'bib-guia-emulsao-parafina', src: P + 'parafina-placas.svg', antes: '<h3>Avaliação para alta temperatura</h3>', legenda: 'Uma placa por diluição: linhas finas, área preenchida, controle sem cera e margem sem esmalte na base. Ilustração esquemática.' },
  { id: 'bib-guia-teste-lixiviacao', src: P + 'lixiviacao-pote.svg', antes: '<h3>3. Alternativa com limão</h3>', legenda: 'Amostra parcialmente mergulhada: a parte de cima serve de controle. Ilustração esquemática.' },
  { id: 'bib-guia-teste-lixiviacao', src: P + 'lixiviacao-comparar.svg', antes: '<h3>5. Por que o teste é impreciso?</h3>', legenda: 'Como comparar com o controle sob a mesma luz. Ilustração esquemática.' },
  { id: 'bib-aplicacao', src: P + 'aplicacao-metodos.svg', antes: '<p>Registrar em cada teste', legenda: 'Quatro jeitos de aplicar esmalte. Ilustração esquemática.' },
  { id: 'bib-aplicacao', src: P + 'aplicacao-sobreposicao.svg', legenda: 'Sobreposição em corte: esmalte inferior, superior e a área onde se encontram. Ilustração esquemática.' },
  { id: 'bib-mascaramento', src: P + 'mascaramento-materiais.svg', antes: '<h3>Látex líquido (Latex Resist)</h3>', legenda: 'Os três materiais de reserva e o que cada um deixa na peça. Ilustração esquemática.' },
  { id: 'bib-curva-biscoito-1050', src: P + 'curva-biscoito-1050.svg', antes: '<blockquote>', legenda: 'A mesma programação em gráfico: temperatura ao longo do tempo.' },
  { id: 'bib-curva-esmalte-1260', src: P + 'curva-esmalte-1260.svg', antes: '<blockquote>', legenda: 'A mesma programação em gráfico: temperatura ao longo do tempo.' },
  { id: 'bib-guia-barbotina-relevo-escamas', src: P + 'barbotina-cordao.svg', antes: '<h4>5. Aguarde o ponto de manipulação</h4>', legenda: 'Os cordões em corte, com as dimensões de ensaio. Ilustração esquemática.' },
]

const figura = (i: Ilustracao) => `<figure><img src="${i.src}" alt="${i.legenda}" loading="lazy"><figcaption>${i.legenda}</figcaption></figure>`

/** Texto do guia com as ilustrações que ainda faltam. */
export function comIlustracoes(id: string, corpo: string) {
  let html = corpo
  for (const i of ILUSTRACOES.filter((x) => x.id === id)) {
    if (html.includes(i.src)) continue
    if (!i.antes) { html += '\n' + figura(i); continue }
    const k = html.indexOf(i.antes)
    if (k >= 0) html = html.slice(0, k) + figura(i) + '\n' + html.slice(k)
  }
  return html
}

/** Põe as ilustrações nos guias já guardados no aparelho (sem mudar a data, para não mexer na ordem das listas). */
export async function ilustrarTecnicas() {
  const chave = 'fix-ilustracoes-tecnicas-v1'
  if (await db.ajustes.get(chave)) return
  for (const id of new Set(ILUSTRACOES.map((i) => i.id))) {
    const c = await db.conteudos.get(id)
    if (!c?.corpo || c.excluido) continue
    const novo = comIlustracoes(id, c.corpo)
    if (novo !== c.corpo) await db.conteudos.update(id, { corpo: novo })
  }
  await db.ajustes.put({ chave, valor: true })
}

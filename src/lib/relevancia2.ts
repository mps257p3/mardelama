import { db, type Referencia } from '../db/schema'
import type { ItemDescoberta } from './fontes'
import { normaliza, textoBusca } from './filtros'
import { chaveAutor, chaveSerie, type Pedido } from './curadoria'
import { CATEGORIAS, FATOR_NIVEL, categoriaDaFonte, interesseDaColecao, nivelDaColecao, type Config2, type Nivel } from './ref2'
import {
  ancorasDoTema, citaAlguma, colecoesDoTema, esteticaDo, interesseDo, lerTemas, planejarTema, refsDoTema, type Tema,
} from './temas2'
import { imagemDaRef, type Imagem } from './visao'

/**
 * Relevância de Referências 2. Ordem das etapas, para corrigir na origem e não só esconder:
 * 1) antes de olhar a imagem, o resultado precisa ter relação mínima com arte e com o que foi pedido (portão de sentido);
 * 2) nota = sentido/contexto artístico + afinidade visual + interesse temático + qualidade da fonte (pesos ajustáveis);
 * 3) diversificação depois da nota (tema, coleção, artista, fonte, quase-duplicatas), sem cota rígida.
 */

/* ---------------- 1. sentido ---------------- */
// vocabulário de arte, ofício e design (inglês e português): diz que o resultado é obra, objeto ou referência artística
const ARTE = /\b(art|arts|artist|artwork|ceramics?|pottery|potter|porcelain|stoneware|earthenware|terracotta|faience|majolica|raku|clay|kiln|glaze[ds]?|sculpt\w*|statue|statuette|figur\w*|vases?|vessels?|bowls?|jars?|urns?|drawings?|illustrat\w*|prints?|woodcut|etching|engraving|lithograph|paintings?|painted|watercolou?r|gouache|ink|textiles?|tapestry|embroider\w*|weav\w*|design|designer|objects?|lamps?|lighting|furniture|crafts?|handmade|studio|museum|gallery|exhibition|masks?|relief|tiles?|installation|collage|mosaic|bronze|carv\w*|ornament\w*|decorative|jewel\w*|glass|wood|paper|textile|botanical|specimen|escultura|ceramica|desenho|ilustra\w*|pintura|obra|artista|museu|galeria|gravura|objeto|luminaria|mascara)\b/
// assuntos que quase nunca são referência artística, a menos que a pesquisa peça por eles
const FORA = /\b(advert\w*|advertising|commercial|brochure|flyer|logo|logotype|corporate|company|business|office|election|campaign|political|politician|senator|president|parliament|congress|protest|rally|nebula|galaxy|galaxies|telescope|hubble|satellite|planet|astronom\w*|map|diagram|chart|graph|infographic|screenshot|stock photo|headshot|conference|press|meeting|ceremony|award|car|cars|automobile|truck|aircraft|airplane|locomotive|railway|military|weapon|soldier|army|navy|football|soccer|stadium|propaganda)\b/
// fontes que já são de arte por natureza (museus, revistas de arte) partem de um patamar mais alto que bancos de imagem abertos
const BASE_CAT: Record<string, number> = { museus: .5, contemporaneos: .55, revistas: .55, arena: .4, artistas: .55, abertas: .15 }
const VAZIAS = new Set(['with', 'from', 'contemporary', 'modern', 'design', 'ceramic', 'ceramics', 'art', 'the', 'and', 'detail', 'handmade', 'studio'])

export interface Contexto { /** palavras do assunto pesquisado (tema, busca); o que a pesquisa pede nunca é penalizado */ ancoras?: string[]; focado?: boolean }

export const textoDoItem = (x: ItemDescoberta) => textoBusca(x.titulo, x.termos, x.autor)
const palavrasDa = (q?: string) => normaliza(q ?? '').split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !VAZIAS.has(w))

/** 0 a 1: o quanto o resultado é referência artística e fala do que foi pedido. */
export function notaSemantica(x: ItemDescoberta, ctx: Contexto = {}) {
  const tx = textoDoItem(x)
  const cat = x.cat ?? categoriaDaFonte(x.fonte) ?? 'abertas'
  const pedidas = [...(ctx.ancoras ?? []), ...palavrasDa(x.consulta)]
  let n = BASE_CAT[cat] ?? .3
  if (ARTE.test(tx)) n += .3
  if (pedidas.length && citaAlguma(tx, pedidas)) n += .3
  const fora = tx.match(FORA)
  // "nebulosa" vale numa pesquisa de esmaltes cristalinos se a pesquisa pediu por ela; fora disso pesa contra
  if (fora && !pedidas.some((p) => fora[0].startsWith(p) || p.startsWith(fora[0]))) n -= .55
  return Math.max(0, Math.min(1, n))
}
/** Portão de sentido: abaixo disso o resultado nem chega à comparação visual. */
export const LIMIAR_SENTIDO = .35
export const passaNoSentido = (x: ItemDescoberta, ctx?: Contexto) => notaSemantica(x, ctx) >= LIMIAR_SENTIDO

/* ---------------- 2. nota combinada ---------------- */
const QUALIDADE: Record<string, number> = { contemporaneos: .9, revistas: .9, artistas: .9, museus: .8, arena: .65, abertas: .35 }
export interface NotaVisual { n: number; limiar: number }
export function notaVisual(v?: NotaVisual) { return v ? Math.max(0, Math.min(1, .5 + (v.n - v.limiar) * 2.5)) : undefined }

export function notaFinal(x: ItemDescoberta, cfg: Config2, interesseDoTema: (id?: string) => Nivel, v?: NotaVisual, ctx?: Contexto) {
  const p = cfg.pesos; const tot = p.semantico + p.visual + p.tema + p.fonte || 1
  const cat = x.cat ?? categoriaDaFonte(x.fonte) ?? 'abertas'
  const vis = notaVisual(v) ?? .5
  const tema = FATOR_NIVEL[interesseDoTema(x.tema2)] / 1.8
  return (p.semantico * notaSemantica(x, ctx) + p.visual * vis + p.tema * tema + p.fonte * (QUALIDADE[cat] ?? .5)) / tot
}
/** Depois de ler a imagem: só sai o que, somando tudo, ficou fraco. Sem leitura visual nada sai por aqui. */
export const ficaNaTela = (x: ItemDescoberta, cfg: Config2, interesseDoTema: (id?: string) => Nivel, v?: NotaVisual, ctx?: Contexto) =>
  !v || notaFinal(x, cfg, interesseDoTema, v, ctx) >= .45

/* ---------------- 3. diversificação ---------------- */
const chaveDup = (x: ItemDescoberta) => normaliza(x.titulo).replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 48) + '|' + (chaveAutor(x.autor) ?? '')
const arquivoDaImagem = (u: string) => u.replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*$/, '').replace(/\/(full|\d+,?\d*)\/[^/]*$/, '')

/**
 * Tira do monte, na ordem da nota, cada resultado que não repete o que acabou de aparecer:
 * no máximo 2 seguidos do mesmo tema (exceto em pesquisa focada), artista fora dos últimos 8,
 * série (fonte + consulta) fora das últimas 4, fonte não mais que 3 seguidas, nada duplicado ou quase igual.
 * O que não cabe agora fica no monte para depois; não completa a tela com o que sobrou.
 */
export function diversificar2(monte: ItemDescoberta[], antes: ItemDescoberta[], focado = false) {
  const out: ItemDescoberta[] = []
  const vistos = new Set<string>()
  for (const x of antes) { vistos.add(chaveDup(x)); vistos.add(arquivoDaImagem(x.imagem)) }
  const resto = monte.filter((x) => !vistos.has(chaveDup(x)) && !vistos.has(arquivoDaImagem(x.imagem)))
  const cabe = (x: ItemDescoberta) => {
    const ult = [...antes, ...out]
    const u2 = ult.slice(-2), u3 = ult.slice(-3), u4 = ult.slice(-4), u8 = ult.slice(-8)
    if (!focado && x.tema2 && u2.length === 2 && u2.every((y) => y.tema2 === x.tema2)) return false
    const a = chaveAutor(x.autor); if (a && u8.some((y) => chaveAutor(y.autor) === a)) return false
    const s = chaveSerie(x); if (u4.some((y) => chaveSerie(y) === s)) return false
    if (u3.length === 3 && u3.every((y) => y.fonte === x.fonte)) return false
    return true
  }
  let mudou = true
  while (mudou && resto.length) {
    mudou = false
    const k = resto.findIndex(cabe)
    if (k >= 0) {
      const [x] = resto.splice(k, 1)
      const d = chaveDup(x), f = arquivoDaImagem(x.imagem)
      if (!vistos.has(d) && !vistos.has(f)) { out.push(x); vistos.add(d); vistos.add(f) }
      mudou = true
    }
  }
  return { out, sobra: resto }
}

/* ---------------- Para você: consultas distribuídas pelos interesses temáticos ---------------- */
export interface Contexto2 { temas: Tema[]; refs: Referencia[]; nomeG: Map<string, string> }
export async function contextoDosTemas(): Promise<Contexto2> {
  const [e, refs, grupos] = await Promise.all([lerTemas(), db.referencias.toArray(), db.grupos.toArray()])
  return { temas: e.lista.filter((t) => !t.oculto), refs, nomeG: new Map(grupos.map((g) => [g.id, g.nome])) }
}
export function dadosDoTema(t: Tema, c: Contexto2, todos: Tema[] = c.temas) {
  const cols = colecoesDoTema(t, todos)
  const tt = { ...t, colecoes: cols }
  const ancoras = ancorasDoTema(tt, cols.map((g) => c.nomeG.get(g) ?? ''))
  const { daColecao, doAssunto } = refsDoTema(tt, c.refs, ancoras)
  return { tt, ancoras, rs: daColecao.length ? daColecao : doAssunto, daColecao, doAssunto }
}

/**
 * Cada consulta do lote sai de um tema, sorteado pelo interesse temático (sem repetir tema até todos com interesse passarem).
 * Temas com interesse "Nenhum" não entram. Sem temas, devolve vazio e o Descobrir usa o plano anterior.
 */
export async function planejarPorTemas(n: number, c?: Contexto2): Promise<Pedido[]> {
  c ??= await contextoDosTemas()
  const comPeso = c.temas.filter((t) => !t.pai && FATOR_NIVEL[interesseDo(t)] > 0)
  if (!comPeso.length) return []
  const pedidos: Pedido[] = []
  let urna: Tema[] = []
  for (let i = 0; i < n; i++) {
    if (!urna.length) {
      // sorteio ponderado sem reposição: os de interesse alto saem antes e mais vezes ao longo dos lotes
      const xs = comPeso.map((t) => ({ t, k: Math.pow(Math.random(), 1 / FATOR_NIVEL[interesseDo(t)]) })).sort((a, b) => b.k - a.k)
      urna = xs.slice(0, Math.max(3, Math.ceil(xs.length * .7))).map((x) => x.t)
    }
    const t = urna.shift()!
    const d = dadosDoTema(t, c)
    const [p] = await planejarTema(d.tt, d.rs, d.ancoras, 1)
    if (p) pedidos.push({ ...p, tema2: t.id, tipo: 'proximo' })
  }
  return pedidos
}
/** Interesse temático de um tema pelo id (resultados sem tema contam como médio). */
export function interessePorId(temas: Tema[]) { const m = new Map(temas.map((t) => [t.id, interesseDo(t)])); return (id?: string): Nivel => (id ? m.get(id) ?? 2 : 2) }

/** Imagens que representam o tema para a comparação visual: só das coleções com influência estética. */
export function imagensDoTema(t: Tema, c: Contexto2, cfg: Config2, limite = 60): Imagem[] {
  if (FATOR_NIVEL[esteticaDo(t)] <= 0) return []
  const d = dadosDoTema(t, c)
  return d.rs.filter((r) => r.grupos.every((g) => !d.tt.colecoes.includes(g) || nivelDaColecao(cfg, g) > 0))
    .sort((a, b) => b.atualizadoEm - a.atualizadoEm).slice(0, limite).map(imagemDaRef).filter((v): v is Imagem => !!v)
}

/* ---------------- Redescobrir meu acervo (bloco separado no Para você) ---------------- */
/** Algumas referências guardadas, uma por coleção, puxadas pelo interesse temático, sem repetir as mostradas há pouco. */
export function redescobrirDoAcervo(c: Contexto2, cfg: Config2, jaMostradas: Set<string>, n = 8): Referencia[] {
  const peso = (r: Referencia) => {
    const ts = c.temas.filter((t) => r.grupos.some((g) => t.colecoes.includes(g)))
    const it = ts.length ? Math.max(...ts.map((t) => FATOR_NIVEL[interesseDo(t)])) : Math.max(0, ...r.grupos.map((g) => FATOR_NIVEL[interesseDaColecao(cfg, g)]))
    return it
  }
  const cand = c.refs.filter((r) => !r.excluido && (r.imagens.length || r.imagemExterna) && !jaMostradas.has(r.id))
    .map((r) => ({ r, k: Math.pow(Math.random(), 1 / Math.max(.2, peso(r))) })).sort((a, b) => b.k - a.k)
  const usadas = new Set<string>(); const out: Referencia[] = []
  for (const { r } of cand) {
    const g = r.grupos[0] ?? 'sem'
    if (usadas.has(g)) continue
    usadas.add(g); out.push(r)
    if (out.length >= n) break
  }
  return out
}
export const nomeCategoria = (x: ItemDescoberta) => CATEGORIAS[(x.cat ?? categoriaDaFonte(x.fonte) ?? 'abertas') as keyof typeof CATEGORIAS]?.nome

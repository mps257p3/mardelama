import { db, type Artista, type Obra } from '../db/schema'
import type { ItemDescoberta } from './fontes'
import { buscarLote, citaArtista, nomesDoEstudo, type Pedido } from './curadoria'
import { CATEGORIAS, lerConfig2, lerPerfil2, nomeDaFonte, perfilDeBusca } from './ref2'

/**
 * Cruzamento entre os estudos de artistas e o mural "Obras" (Referências › Descobrir › Artistas › Obras).
 * Todo artista que entra na Biblioteca é cruzado uma vez com os museus e acervos ligados: as obras cuja
 * autoria a própria fonte informa (campo de autor com o nome do artista) e que são cerâmica entram como
 * obras do estudo, até completar 20. Matéria que só cita o nome, revista e foto de terceiros ficam de fora.
 */
export const META_OBRAS = 20
const CHAVE = 'mural.cruzados'
const FONTES = [...CATEGORIAS.museus.fontes, ...CATEGORIAS.contemporaneos.fontes]
const CERAMICA = /ceramic|cerâmic|stoneware|porcelain|earthenware|pottery|terracotta|terra cotta|faience|majolica|maiolica|raku|clay|glaze|keramik|porselen|stentøj|vase|bowl|jar|teapot|tea bowl|chawan|dish|plate|vessel|tile|azulejo/i

const vivos = <T extends { excluido?: 0 | 1 }>(xs: T[]) => xs.filter((x) => !x.excluido)

/** Id fixo por artista + item da fonte: o mesmo achado em dois aparelhos não duplica depois do sync. */
const idDaObra = (artistaId: string, x: ItemDescoberta) => `obra-${artistaId}-mx-${x.id.replace(/[^a-zA-Z0-9]+/g, '-').slice(0, 80)}`

export function ehDoArtista(x: ItemDescoberta, nome: string) {
  if (!x.autor || !citaArtista({ titulo: '', autor: x.autor, termos: [], link: '' }, nome)) return false
  return CERAMICA.test([x.titulo, ...(x.termos ?? [])].join(' '))
}

async function lerCruzados(): Promise<Record<string, number>> {
  return ((await db.ajustes.get(CHAVE))?.valor as Record<string, number> | undefined) ?? {}
}

/** Busca e guarda obras de um artista. Devolve quantas entraram. */
export async function alimentarMural(a: Artista): Promise<number> {
  const obras = vivos(await db.obras.where('artistaId').equals(a.id).toArray())
  const vagas = META_OBRAS - obras.length
  let novas: Obra[] = []
  if (vagas > 0) {
    const [perfil, conf] = await Promise.all([lerPerfil2(), lerConfig2()])
    const pedidos: Pedido[] = nomesDoEstudo(a.nome).map((n) => ({ q: n, nome: a.nome, tipo: 'busca' as const, fontes: FONTES, motivo: `Obras de ${a.nome}` }))
    const { itens } = await buscarLote(perfilDeBusca(perfil, conf), pedidos, new Set(), 12)
    const jaTem = new Set(obras.flatMap((o) => [o.imagem, o.fonte, o.id]).filter(Boolean))
    const vistos = new Set<string>()
    novas = itens.filter((x) => ehDoArtista(x, a.nome)).filter((x) => {
      const id = idDaObra(a.id, x)
      if (jaTem.has(id) || jaTem.has(x.imagemGrande) || jaTem.has(x.link) || vistos.has(x.imagemGrande)) return false
      vistos.add(x.imagemGrande); return true
    }).slice(0, vagas).map((x) => {
      const t = Date.now()
      return { id: idDaObra(a.id, x), criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0, artistaId: a.id, titulo: x.titulo || undefined, ano: x.data || undefined, imagem: x.imagemGrande || x.imagem, fonte: x.link, credito: nomeDaFonte(x), tags: ['mural automático'] }
    })
    if (novas.length) {
      const existem = new Set((await db.obras.bulkGet(novas.map((o) => o.id))).filter(Boolean).map((o) => o!.id))
      novas = novas.filter((o) => !existem.has(o.id))
      if (novas.length) await db.obras.bulkAdd(novas)
    }
  }
  const c = await lerCruzados()
  await db.ajustes.put({ chave: CHAVE, valor: { ...c, [a.id]: Date.now() } })
  return novas.length
}

let rodando = false
/**
 * Cruza os artistas que ainda não passaram pelo cruzamento e têm menos de 20 obras, poucos por vez
 * (os novos primeiro). Roda em segundo plano; o mural se atualiza sozinho quando as obras entram.
 */
export async function cruzarPendentes(maximo = 4): Promise<number> {
  if (rodando || (typeof navigator !== 'undefined' && navigator.onLine === false)) return 0
  rodando = true
  try {
    const [artistas, obras, feitos] = await Promise.all([db.artistas.toArray(), db.obras.toArray(), lerCruzados()])
    const conta = new Map<string, number>()
    for (const o of vivos(obras)) conta.set(o.artistaId, (conta.get(o.artistaId) ?? 0) + 1)
    const fila = vivos(artistas).filter((a) => !feitos[a.id] && (conta.get(a.id) ?? 0) < META_OBRAS)
      .sort((a, b) => b.criadoEm - a.criadoEm).slice(0, maximo)
    let total = 0
    for (const a of fila) total += await alimentarMural(a).catch(() => 0)
    return total
  } finally { rodando = false }
}

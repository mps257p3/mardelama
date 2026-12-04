import { db, type Arquivo } from './schema'
import { cliente_, usuario } from './sync'

/**
 * Fotos leves no aparelho, grandes na nuvem.
 * - Cada foto ganha duas versões leves em WebP, geradas aqui: "p" (400 px, listas e cartões) e "m" (1200 px, páginas).
 * - A foto grande (a que foi guardada e sincronizada) pode sair deste aparelho quando passa do limite do cache,
 *   mas só depois de conferida na nuvem. Ao ampliar, ela volta da nuvem.
 * - Nada disso altera a foto guardada na nuvem nem as fotos da galeria do celular.
 */

export type Tam = 'p' | 'm' | 'g'
const LADO = { p: 400, m: 1200 } as const
const QUALIDADE_LEVE = { p: 0.78, m: 0.8 } as const

export const AJ_FOTOS = {
  limiteMB: 'fotos.limiteMB',          // tamanho do cache de fotos grandes (MB); 0 = sem limite
  leve: 'fotos.modoLeve',              // liberar sozinho as fotos grandes que passarem do limite
  originais: 'fotos.preservarOriginais',
  qualidade: 'fotos.qualidade',        // 'normal' | 'alta'
  relatorio: 'fotos.relatorio',
} as const
export const LIMITE_PADRAO_MB = 150

const ajuste = async <T>(k: string, padrao: T): Promise<T> => ((await db.ajustes.get(k))?.valor as T | undefined) ?? padrao

/** Fotos que dá para reduzir no aparelho (GIF animado e SVG ficam como estão). */
export const ehFoto = (mime?: string) => !!mime && mime.startsWith('image/') && mime !== 'image/gif' && mime !== 'image/svg+xml'

/** Redimensiona sem aumentar, em sRGB e respeitando a orientação da câmera; sem filtros. */
export async function redimensionar(blob: Blob, lado: number, qualidade: number): Promise<Blob | undefined> {
  let bmp: ImageBitmap
  try { bmp = await createImageBitmap(blob, { imageOrientation: 'from-image', colorSpaceConversion: 'default' }) } catch { return undefined }
  const k = Math.min(1, lado / Math.max(bmp.width, bmp.height))
  const w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k))
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const ctx = c.getContext('2d', { colorSpace: 'srgb' } as CanvasRenderingContext2DSettings)!
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bmp, 0, 0, w, h)
  bmp.close?.()
  // navegadores que não gravam WebP devolvem PNG: aí usa JPEG, que é leve
  let out = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/webp', qualidade))
  if (!out || out.type !== 'image/webp') out = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/jpeg', qualidade))
  c.width = c.height = 0
  return out ?? undefined
}

// no máximo duas fotos sendo reduzidas ao mesmo tempo (memória do celular)
let ativos = 0
const espera: (() => void)[] = []
async function naFila<T>(f: () => Promise<T>): Promise<T> {
  if (ativos >= 2) await new Promise<void>((r) => espera.push(r))
  ativos++
  try { return await f() } finally { ativos--; espera.shift()?.() }
}

/** Baixa a foto grande guardada na nuvem (bucket privado). */
export async function baixarDaNuvem(id: string): Promise<Blob | undefined> {
  const [sb, u] = await Promise.all([cliente_(), usuario()])
  if (!sb || !u || !navigator.onLine) return undefined
  const { data, error } = await sb.storage.from('arquivos').download(`${u.id}/${id}`)
  return error || !data?.size ? undefined : data
}

const emCurso = new Map<string, Promise<Blob | undefined>>()
const umaVez = (k: string, f: () => Promise<Blob | undefined>) => {
  let p = emCurso.get(k)
  if (!p) { p = f().finally(() => emCurso.delete(k)); emCurso.set(k, p) }
  return p
}

/** A foto grande: a guardada aqui ou, se saiu do aparelho, a da nuvem (volta para o cache). */
export function obterGrande(id: string): Promise<Blob | undefined> {
  return umaVez(id + ':g', async () => {
    const a = await db.arquivos.get(id)
    if (!a) return undefined
    if (a.blob?.size) return a.blob
    if (!a.fora) return undefined
    const b = await baixarDaNuvem(id)
    // sem mudar a data: é só o cache deste aparelho, não uma alteração da foto
    if (b) await db.arquivos.update(id, { blob: b, fora: undefined })
    return b
  })
}

/** Versão leve da foto ("p" ou "m"); gera na primeira vez. Arquivos que não são foto voltam como estão. */
export function obterVariante(id: string, tam: 'p' | 'm'): Promise<Blob | undefined> {
  return umaVez(id + ':' + tam, async () => {
    const [v, a] = await Promise.all([db.variantes.get(id + ':' + tam), db.arquivos.get(id)])
    if (!a) return v?.blob
    if (v && (v.versao === (a.atualizadoEm ?? 0) || !a.blob?.size)) return v.blob
    if (!ehFoto(a.mime)) return a.blob?.size ? a.blob : undefined
    const fonte = a.blob?.size ? a.blob : await obterGrande(id)
    // sem a grande (offline, por exemplo): usa a outra versão leve, se houver
    if (!fonte) return v?.blob ?? (await db.variantes.get(id + ':' + (tam === 'p' ? 'm' : 'p')))?.blob
    const nova = await naFila(() => redimensionar(fonte, LADO[tam], QUALIDADE_LEVE[tam]))
    if (!nova) return fonte
    // se a leve não ficou menor que a guardada (foto já pequena), usa a própria
    const blob = nova.size < fonte.size ? nova : fonte
    await db.variantes.put({ id: id + ':' + tam, arquivoId: id, tam, blob, tamanho: blob.size, versao: a.atualizadoEm ?? 0 })
    return blob
  })
}

/** A melhor imagem para mostrar no tamanho pedido. */
export const obterFoto = (id: string, tam: Tam) => (tam === 'g' ? obterGrande(id) : obterVariante(id, tam))

const ultimoUso = new Map<string, number>()
export function marcarUso(id: string) {
  const t = Date.now()
  if (t - (ultimoUso.get(id) ?? 0) < 60_000) return
  ultimoUso.set(id, t)
  void db.usoFotos.put({ id, em: t }).catch(() => undefined)
}

/* ───────── espaço ───────── */

export interface Espaco {
  fotos: number              // fotos (não excluídas)
  grandesAqui: number        // bytes das fotos grandes guardadas neste aparelho
  nGrandesAqui: number
  soNaNuvem: number          // quantas fotos grandes estão só na nuvem
  leves: number              // bytes das versões leves
  outros: number             // PDFs, áudios etc. neste aparelho
  nuvem: number              // bytes estimados das fotos e arquivos na nuvem
  originaisPendentes: number // originais esperando para subir
}

export async function medirEspaco(): Promise<Espaco> {
  const e: Espaco = { fotos: 0, grandesAqui: 0, nGrandesAqui: 0, soNaNuvem: 0, leves: 0, outros: 0, nuvem: 0, originaisPendentes: 0 }
  await db.arquivos.each((a) => {
    if (a.excluido) return
    const s = a.blob?.size ?? 0
    e.nuvem += a.tamanho || s
    if (!ehFoto(a.mime)) { e.outros += s; return }
    e.fotos++
    if (s) { e.grandesAqui += s; e.nGrandesAqui++ } else if (a.fora) e.soNaNuvem++
  })
  await db.variantes.each((v) => { e.leves += v.tamanho })
  e.originaisPendentes = await db.originais.count()
  return e
}

/** Até onde a sincronização já confirmou o envio das fotos (só essas podem sair do aparelho). */
async function enviadasAte() {
  const m = (await db.ajustes.get('sync.marcas'))?.valor as Record<string, { enviado: number }> | undefined
  return m?.arquivos?.enviado ?? 0
}

/** Confere na nuvem que a foto está lá, com tamanho, antes de tirá-la do aparelho. */
async function estaNaNuvem(id: string): Promise<boolean> {
  const [sb, u] = await Promise.all([cliente_(), usuario()])
  if (!sb || !u) return false
  const { data, error } = await sb.storage.from('arquivos').list(u.id, { search: id, limit: 5 })
  return !error && !!data?.some((o) => o.name === id && ((o.metadata as { size?: number } | null)?.size ?? 0) > 0)
}

export interface Progresso { feitas: number; total: number; fase: string }

/**
 * Otimiza em lotes pequenos: gera as versões leves de todas as fotos e, se `liberar`,
 * tira deste aparelho as fotos grandes menos vistas até caber no limite (só as já conferidas na nuvem).
 * Nunca apaga nada da nuvem, nem fotos que ainda não subiram, nem registros.
 */
export async function otimizar(opcoes: { liberar: boolean; limiteMB?: number; tudo?: boolean; onProgresso?: (p: Progresso) => void }) {
  const antes = await medirEspaco()
  const ids = (await db.arquivos.toCollection().primaryKeys()) as string[]
  const total = ids.length
  // 1. versões leves, de 20 em 20
  for (let i = 0; i < ids.length; i += 20) {
    const lote = await db.arquivos.bulkGet(ids.slice(i, i + 20))
    for (const a of lote) {
      if (!a || a.excluido || !ehFoto(a.mime) || (!a.blob?.size && !a.fora)) continue
      // a foto que só está na nuvem não é baixada só para isto, a menos que falte a versão leve
      if (!a.blob?.size && (await db.variantes.get(a.id + ':m'))) continue
      await obterVariante(a.id, 'p'); await obterVariante(a.id, 'm')
    }
    opcoes.onProgresso?.({ feitas: Math.min(i + 20, total), total, fase: 'Criando versões leves' })
    await new Promise((r) => setTimeout(r, 0))
  }
  // 2. liberar espaço
  let liberadas = 0
  if (opcoes.liberar && (await usuario())) {
    const limite = (opcoes.tudo ? 0 : (opcoes.limiteMB ?? (await ajuste(AJ_FOTOS.limiteMB, LIMITE_PADRAO_MB)))) * 1e6
    const ate = await enviadasAte()
    const usos = new Map((await db.usoFotos.toArray()).map((u) => [u.id, u.em]))
    const cand: { id: string; s: number; uso: number }[] = []
    let ocupado = 0
    await db.arquivos.each((a: Arquivo) => {
      const s = a.blob?.size ?? 0
      if (a.excluido || !ehFoto(a.mime) || !s) return
      ocupado += s
      if ((a.atualizadoEm ?? 0) <= ate) cand.push({ id: a.id, s, uso: usos.get(a.id) ?? a.atualizadoEm ?? 0 })
    })
    cand.sort((x, y) => x.uso - y.uso)
    const precisa = limite > 0 || opcoes.tudo ? cand : []
    let n = 0
    for (const c of precisa) {
      if (!opcoes.tudo && ocupado <= limite) break
      opcoes.onProgresso?.({ feitas: ++n, total: precisa.length, fase: 'Liberando espaço' })
      // as versões leves precisam existir antes
      if (!(await db.variantes.get(c.id + ':m')) || !(await db.variantes.get(c.id + ':p'))) continue
      if (!(await estaNaNuvem(c.id))) continue
      const a = await db.arquivos.get(c.id)
      if (!a?.blob?.size || (a.atualizadoEm ?? 0) > ate) continue
      await db.arquivos.update(c.id, { blob: new Blob([], { type: a.mime }), fora: 1 })
      ocupado -= c.s; liberadas++
    }
  }
  const depois = await medirEspaco()
  const relatorio = { quando: Date.now(), antes, depois, liberadas }
  await db.ajustes.put({ chave: AJ_FOTOS.relatorio, valor: relatorio })
  return relatorio
}
export type Relatorio = Awaited<ReturnType<typeof otimizar>>

/** Depois de sincronizar: se o modo leve estiver ligado e o cache passou do limite, libera as menos vistas. */
export async function manterLimite() {
  if (!(await ajuste(AJ_FOTOS.leve, false))) return
  const limite = (await ajuste(AJ_FOTOS.limiteMB, LIMITE_PADRAO_MB)) * 1e6
  if (!limite) return
  let ocupado = 0
  await db.arquivos.each((a) => { if (!a.excluido && ehFoto(a.mime)) ocupado += a.blob?.size ?? 0 })
  if (ocupado > limite) await otimizar({ liberar: true })
}

/* ───────── guardar fotos novas ───────── */

async function sha256(b: Blob) {
  const h = await crypto.subtle.digest('SHA-256', await b.arrayBuffer())
  return Array.from(new Uint8Array(h), (x) => x.toString(16).padStart(2, '0')).join('')
}

/** Foto nova: versão grande (até 2400 px, WebP), sem aumentar; a mesma foto enviada de novo reaproveita a já guardada. */
export async function prepararFoto(file: File) {
  let hash: string | undefined
  try { if (file.size < 60e6) hash = await sha256(file) } catch { /* sem hash */ }
  if (hash) {
    const ja = await db.arquivos.where('hash').equals(hash).filter((a) => !a.excluido).first()
    if (ja) return { existente: ja.id }
  }
  if (!ehFoto(file.type)) return { blob: file as Blob, hash }
  const alta = (await ajuste(AJ_FOTOS.qualidade, 'normal')) === 'alta'
  const grande = await redimensionar(file, 2400, alta ? 0.88 : 0.85)
  // se não deu para converter, ou se a original já é menor, guarda a original
  return { blob: grande && grande.size < file.size ? grande : (file as Blob), hash, guardarOriginal: await ajuste(AJ_FOTOS.originais, false) }
}

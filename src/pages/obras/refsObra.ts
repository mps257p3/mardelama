import { useLiveQuery } from 'dexie-react-hooks'
import { db, novo, uid, type Referencia } from '../../db/schema'

/** Referências visuais ligadas a cada peça (nos dois sentidos da conexão), na ordem em que foram ligadas. */
export async function refsDasPecas(ids: string[]): Promise<Map<string, Referencia[]>> {
  const chaves = ids.map((id) => ['entrada', id])
  const [a, b] = await Promise.all([
    db.relacoes.where('[bTipo+bId]').anyOf(chaves).toArray(),
    db.relacoes.where('[aTipo+aId]').anyOf(chaves).toArray(),
  ])
  const pares = [
    ...a.filter((r) => !r.excluido && r.aTipo === 'referencia').map((r) => ({ peca: r.bId, ref: r.aId, t: r.criadoEm })),
    ...b.filter((r) => !r.excluido && r.bTipo === 'referencia').map((r) => ({ peca: r.aId, ref: r.bId, t: r.criadoEm })),
  ].sort((x, y) => x.t - y.t)
  const refs = new Map((await db.referencias.bulkGet([...new Set(pares.map((x) => x.ref))])).filter((r): r is Referencia => !!r && !r.excluido).map((r) => [r.id, r]))
  const out = new Map<string, Referencia[]>()
  for (const x of pares) {
    const r = refs.get(x.ref), xs = out.get(x.peca) ?? []
    if (r && !xs.includes(r)) out.set(x.peca, [...xs, r])
  }
  return out
}
export const useRefsDasPecas = (ids: string[]) => useLiveQuery(() => refsDasPecas(ids), [ids.join()], undefined)

/** Liga referências do acervo à peça; as fotos enviadas agora viram referências novas. Não repete ligação. */
export async function ligarRefs(pecaId: string, refIds: string[], fotos: string[], titulo: string) {
  if (!refIds.length && !fotos.length) return
  const ja = new Set(((await refsDasPecas([pecaId])).get(pecaId) ?? []).map((r) => r.id))
  const novas = fotos.map((f) => novo({ titulo: titulo.trim() ? `Referência para ${titulo.trim()}` : 'Referência de obra', tipo: 'Fotografia', imagens: [f], tags: [] as string[], grupos: [] as string[] }))
  const t = Date.now()
  await db.transaction('rw', db.referencias, db.relacoes, db.entrada, async () => {
    if (novas.length) await db.referencias.bulkAdd(novas)
    const ids = [...refIds.filter((id) => !ja.has(id)), ...novas.map((r) => r.id)]
    await db.relacoes.bulkAdd(ids.map((rid, i) => ({ id: uid(), aTipo: 'referencia' as const, aId: rid, bTipo: 'entrada' as const, bId: pecaId, criadoEm: t + i, atualizadoEm: t + i, excluido: 0 as const })))
    await db.entrada.update(pecaId, { atualizadoEm: t })
  })
}

/** Tira a referência da peça. Ela continua guardada em Referências. */
export async function desligarRef(pecaId: string, refId: string) {
  const [a, b] = await Promise.all([
    db.relacoes.where('[bTipo+bId]').equals(['entrada', pecaId]).toArray(),
    db.relacoes.where('[aTipo+aId]').equals(['entrada', pecaId]).toArray(),
  ])
  const alvo = [...a.filter((r) => r.aTipo === 'referencia' && r.aId === refId), ...b.filter((r) => r.bTipo === 'referencia' && r.bId === refId)].filter((r) => !r.excluido)
  for (const r of alvo) await db.relacoes.update(r.id, { excluido: 1, atualizadoEm: Date.now() })
}

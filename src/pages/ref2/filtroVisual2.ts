import { useEffect, useRef, useState } from 'react'
import type { ItemDescoberta } from '../../lib/fontes'
import { imagemDeUrl, limiarDo, notaContra, vetorDe, vetoresDe, type Imagem } from '../../lib/visao'

/**
 * Leitura visual de Referências 2 com memória que sobrevive à troca de modo e de aba:
 * - cada conjunto de comparação (tema, repertório, foto) é lido uma vez e reaproveitado por 30 min;
 * - a nota de cada imagem fica guardada por contexto, então voltar a um modo não relê nada;
 * - os vetores já ficam no aparelho (IndexedDB), então mesmo uma releitura não roda o modelo de novo.
 */
export interface Alvo2 { chave: string; imagens: () => Promise<Imagem[]> }
export interface Nota2 { n: number; limiar: number }

const VALIDADE = 30 * 60000
const conjuntos = new Map<string, { quando: number; p: Promise<{ refs: Float32Array[]; limiar: number }> }>()
const notasPorCtx = new Map<string, Map<string, Nota2>>()
const emCurso = new Set<string>()

function conjunto(a: Alvo2) {
  const c = conjuntos.get(a.chave)
  if (c && Date.now() - c.quando < VALIDADE) return c.p
  const p = a.imagens().then(vetoresDe).then((refs) => ({ refs, limiar: limiarDo(refs) }))
  conjuntos.set(a.chave, { quando: Date.now(), p })
  return p
}
/** Esquece um conjunto (ex.: as coleções do tema mudaram). */
export const esquecerConjunto = (chave: string) => conjuntos.delete(chave)

export function useLeituraVisual(itens: ItemDescoberta[], alvoDe: (x: ItemDescoberta) => Alvo2 | undefined, ctx: string, ativo: boolean) {
  const [, setVersao] = useState(0)
  const [lendo, setLendo] = useState(0)
  const alvoRef = useRef(alvoDe)
  const montado = useRef(true)
  useEffect(() => { alvoRef.current = alvoDe })
  useEffect(() => { montado.current = true; return () => { montado.current = false } }, [])
  if (!notasPorCtx.has(ctx)) notasPorCtx.set(ctx, new Map())
  const notas = notasPorCtx.get(ctx)!

  useEffect(() => {
    if (!ativo) return
    for (const x of itens) {
      const k = ctx + '|' + x.id
      if (notas.has(x.id) || emCurso.has(k)) continue
      const alvo = alvoRef.current(x)
      if (!alvo) continue
      emCurso.add(k); setLendo((n) => n + 1)
      void (async () => {
        const { refs, limiar } = await conjunto(alvo)
        if (!refs.length) return
        const v = await vetorDe(imagemDeUrl(x.imagem))
        if (!v) return
        notas.set(x.id, { n: notaContra(v, refs), limiar })
        if (montado.current) setVersao((n) => n + 1)
      })().catch(() => undefined).finally(() => { emCurso.delete(k); if (montado.current) setLendo((n) => Math.max(0, n - 1)) })
    }
  }, [itens, ativo, ctx, notas])
  return { notas, lendo: ativo ? lendo : 0 }
}

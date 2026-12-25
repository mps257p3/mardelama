import type { Peca } from '../db/schema'

/**
 * Se a obra está em criação. Vale a escolha do artista; sem escolha, vale a etapa antiga;
 * sem nenhuma das duas, obra que ainda não tem foto está em criação (não é acervo).
 */
export function emCriacaoDe(p: Pick<Peca, 'emCriacao' | 'etapa'> & { tipo?: Peca['tipo']; fotos?: string[] }): 0 | 1 {
  if (p.emCriacao !== undefined) return p.emCriacao
  if ((p.tipo ?? 'obra') !== 'obra') return 0
  if (p.etapa) return p.etapa !== 'pronta' ? 1 : 0
  return p.fotos?.length ? 0 : 1
}

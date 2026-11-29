import { describe, expect, it } from 'vitest'
import type { ItemDescoberta } from './fontes'
import { diversificar2, notaFinal, passaNoSentido } from './relevancia2'
import { CONFIG2_PADRAO } from './ref2'
import { analisarConteudo } from './temas2'
import type { Referencia } from '../db/schema'

const it_ = (id: string, extra: Partial<ItemDescoberta> = {}): ItemDescoberta => ({ id, fonte: 'aic', titulo: 'Stoneware vase', imagem: `https://x/${id}.jpg`, imagemGrande: `https://x/${id}.jpg`, link: '', licenca: '', termos: [], cat: 'museus', ...extra })
const r = (id: string, extra: Partial<Referencia> = {}) => ({ id, titulo: 'Pin', tipo: 'Fotografia', imagens: [], tags: [], grupos: ['g'], criadoEm: 0, atualizadoEm: 0, ...extra }) as Referencia

describe('relevância de Referências 2', () => {
  it('portão de sentido: obra passa, logo e nebulosa não passam', () => {
    expect(passaNoSentido(it_('1'))).toBe(true)
    expect(passaNoSentido(it_('2', { titulo: 'Company logo design for brochure', cat: 'abertas', fonte: 'wm' }))).toBe(false)
    expect(passaNoSentido(it_('3', { titulo: 'Orion nebula, Hubble telescope', cat: 'abertas', fonte: 'wm' }))).toBe(false)
  })
  it('o que a pesquisa pede não é penalizado (nebulosa numa busca de esmalte)', () => {
    const x = it_('4', { titulo: 'Nebula crystalline glaze bowl', consulta: 'nebula glaze' })
    expect(passaNoSentido(x, { ancoras: ['nebula'] })).toBe(true)
  })
  it('nota final segue os pesos e o interesse do tema', () => {
    const alto = notaFinal(it_('5', { tema2: 'a' }), CONFIG2_PADRAO, () => 3)
    const baixo = notaFinal(it_('5', { tema2: 'a' }), CONFIG2_PADRAO, () => 0)
    expect(alto).toBeGreaterThan(baixo)
  })
  it('diversificação: no máximo 2 seguidos do mesmo tema, sem duplicadas', () => {
    const monte = [
      ...Array.from({ length: 6 }, (_, i) => it_('l' + i, { tema2: 'lum', titulo: 'Lamp ' + i, autor: 'A' + i, consulta: 'q' + i, fonte: (['aic', 'vam', 'cma', 'smk', 'mia', 'nga'] as const)[i] })),
      it_('e1', { tema2: 'esc', titulo: 'Sculpture 1', autor: 'B1', consulta: 'e1', fonte: 'rijks' }),
      it_('e2', { tema2: 'esc', titulo: 'Sculpture 2', autor: 'B2', consulta: 'e2', fonte: 'eu' }),
      it_('dup', { tema2: 'esc', titulo: 'Sculpture 1', autor: 'B1', consulta: 'e3', fonte: 'si' }),
    ]
    const { out, sobra } = diversificar2(monte, [])
    for (let i = 2; i < out.length; i++) expect(out[i].tema2 === out[i - 1].tema2 && out[i].tema2 === out[i - 2].tema2).toBe(false)
    expect(out.filter((x) => x.titulo === 'Sculpture 1').length).toBe(1)
    expect(out.length + sobra.length).toBeLessThanOrEqual(monte.length)
  })
  it('pesquisa focada deixa o tema se concentrar', () => {
    const monte = Array.from({ length: 5 }, (_, i) => it_('f' + i, { tema2: 'lum', titulo: 'Lamp ' + i, autor: 'A' + i, consulta: 'q' + i, fonte: (['aic', 'vam', 'cma', 'smk', 'mia'] as const)[i] }))
    expect(diversificar2(monte, [], true).out.length).toBe(5)
  })
  it('classifica a coleção pelo conteúdo, não pelo nome (pasta "Catarina")', () => {
    const rs = [r('1', { titulo: 'Ceramic owl sculpture' }), r('2', { tags: ['bird', 'animal'] }), r('3', { descricao: 'cats figurine in stoneware' }), r('4', { titulo: 'Kids room' })]
    const an = analisarConteudo('Catarina', rs)
    expect(an.some((a) => a.assunto === 'animais' && a.n >= 2)).toBe(true)
    expect(an.every((a) => !a.peloNome)).toBe(true)
  })
})

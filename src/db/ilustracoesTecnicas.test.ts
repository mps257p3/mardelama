import { describe, expect, it } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { ILUSTRACOES, comIlustracoes } from './ilustracoesTecnicas'

const fontes = ['guiasIniciais.ts', 'conhecimento.ts', 'seed.ts'].map((f) => readFileSync(new URL('./' + f, import.meta.url), 'utf8')).join('\n')

describe('ilustrações das Técnicas', () => {
  it('cada ilustração existe e seu ponto de entrada está no texto semeado', () => {
    for (const i of ILUSTRACOES) {
      expect(existsSync(new URL('../../public' + i.src, import.meta.url)), i.src).toBe(true)
      expect(fontes.includes(`'${i.id}'`), i.id).toBe(true)
      if (i.antes) expect(fontes.includes(i.antes) || fontes.includes(i.antes.replace(/<[^>]+>/g, '')), i.antes).toBe(true)
    }
  })
  it('insere antes do trecho, uma vez só, e pula se o trecho sumiu', () => {
    const a = comIlustracoes('bib-guia-vinagre-esmalte', '<p>x</p><h3>Quando usar</h3><p>y</p>')
    expect(a.indexOf('vinagre-balde.svg')).toBeLessThan(a.indexOf('<h3>Quando usar</h3>'))
    expect(a).not.toContain('vinagre-ponto.svg')
    expect(comIlustracoes('bib-guia-vinagre-esmalte', a)).toBe(a)
  })
})

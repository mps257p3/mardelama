import { describe, expect, it } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { ILUSTRACOES, comIlustracoes } from './ilustracoesTecnicas'

const fontes = ['guiasIniciais.ts', 'conhecimento.ts', 'seed.ts'].map((f) => readFileSync(new URL('./' + f, import.meta.url), 'utf8')).join('\n')

describe('fotos das Técnicas', () => {
  it('cada foto tem ponto de entrada no texto semeado; as locais existem', () => {
    for (const i of ILUSTRACOES) {
      if (i.src.startsWith('/')) expect(existsSync(new URL('../../public' + i.src, import.meta.url)), i.src).toBe(true)
      else expect(i.fonte, i.src).toBeTruthy()
      expect(fontes.includes(`'${i.id}'`), i.id).toBe(true)
      if (i.antes) expect(fontes.includes(i.antes) || fontes.includes(i.antes.replace(/<[^>]+>/g, '')), i.antes).toBe(true)
    }
  })
  it('tira os desenhos antigos, insere as fotos uma vez só e pula se o trecho sumiu', () => {
    const antigo = '<p>x</p><figure><img src="/seed/tecnicas/vinagre-balde.svg" alt="a" loading="lazy"><figcaption>Sem floculante. Ilustração esquemática.</figcaption></figure>\n<h3>Quando usar</h3><p>y</p>'
    const a = comIlustracoes('bib-guia-vinagre-esmalte', antigo)
    expect(a).not.toContain('.svg')
    expect(a.indexOf('taxsugyvaf.jpg')).toBeLessThan(a.indexOf('<h3>Quando usar</h3>'))
    expect(a).not.toContain('cuffykehor')
    expect(comIlustracoes('bib-guia-vinagre-esmalte', a)).toBe(a)
  })
  it('mantém os gráficos das curvas', () => {
    const c = '<p>t</p><figure><img src="/seed/tecnicas/curva-biscoito-1050.svg" alt="g" loading="lazy"><figcaption>g</figcaption></figure>\n<blockquote>q</blockquote>'
    expect(comIlustracoes('bib-curva-biscoito-1050', c)).toContain('curva-biscoito-1050.svg')
  })
})

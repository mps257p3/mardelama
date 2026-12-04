import { describe, expect, it } from 'vitest'
import { capitulosRaku } from './rakuManual'

describe('manual de Raku', () => {
  const caps = capitulosRaku()
  it('tem os 30 capítulos, cada um com Fundamentos e Aprofundamento', () => {
    expect(caps).toHaveLength(30)
    for (const c of caps) {
      expect(c.corpo).toContain('<h2>Fundamentos</h2>')
      expect(c.corpo).toContain('<h2>Aprofundamento</h2>')
      expect(c.corpo).toContain('<h4>Ponto de atenção ou curiosidade</h4>')
    }
  })
  it('renomeia o cap. 12 e atualiza quem aponta para ele', () => {
    expect(caps[11].titulo).toBe('Testes de esmaltes para Raku')
    expect(caps.some((c) => c.corpo.includes('Receitas de esmaltes'))).toBe(false)
    expect(caps[10].corpo).toContain('<a href="/biblioteca/bib-raku-12">Testes de esmaltes para Raku</a>')
  })
  it('todo conteúdo relacionado vira link', () => {
    for (const c of caps) {
      const rel = /<h4>Conteúdos relacionados no app<\/h4>\n<p>(.*?)<\/p>/.exec(c.corpo)![1]
      for (const item of rel.split(' · ')) expect(item).toMatch(/^<a href="\//)
    }
  })
})

import { describe, expect, it } from 'vitest'
import { emCriacaoDe } from './emCriacao'

describe('emCriacaoDe', () => {
  it('obra sem escolha, sem etapa e sem foto está em criação', () => {
    expect(emCriacaoDe({ tipo: 'obra', fotos: [] })).toBe(1)
    expect(emCriacaoDe({})).toBe(1)
  })
  it('obra antiga com foto continua no acervo', () => expect(emCriacaoDe({ tipo: 'obra', fotos: ['a'] })).toBe(0))
  it('a escolha do artista vem antes de tudo', () => {
    expect(emCriacaoDe({ tipo: 'obra', fotos: [], emCriacao: 0 })).toBe(0)
    expect(emCriacaoDe({ tipo: 'obra', fotos: ['a'], etapa: 'pronta', emCriacao: 1 })).toBe(1)
  })
  it('a etapa antiga vale quando não houve escolha', () => {
    expect(emCriacaoDe({ tipo: 'obra', fotos: [], etapa: 'pronta' })).toBe(0)
    expect(emCriacaoDe({ tipo: 'obra', fotos: ['a'], etapa: 'ideia' })).toBe(1)
  })
  it('estudo e fragmento não entram', () => {
    expect(emCriacaoDe({ tipo: 'estudo', fotos: [] })).toBe(0)
    expect(emCriacaoDe({ tipo: 'fragmento', fotos: [] })).toBe(0)
  })
})

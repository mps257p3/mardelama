import { describe, expect, it } from 'vitest'
import { ehDoArtista } from './cruzarMural'
import type { ItemDescoberta } from './fontes'

const item = (p: Partial<ItemDescoberta>): ItemDescoberta => ({ id: 'vam:1', fonte: 'vam', titulo: '', imagem: '', imagemGrande: '', link: '', licenca: '', termos: [], ...p })

describe('ehDoArtista', () => {
  it('aceita cerâmica com autoria informada pela fonte', () => {
    expect(ehDoArtista(item({ titulo: 'Bowl', autor: 'Rie, Lucie', termos: ['stoneware'] }), 'Lucie Rie')).toBe(true)
  })
  it('recusa quando só o título cita o artista', () => {
    expect(ehDoArtista(item({ titulo: 'Portrait of Lucie Rie', autor: 'Fay Godwin', termos: ['photograph'] }), 'Lucie Rie')).toBe(false)
  })
  it('recusa obra do artista que não é cerâmica', () => {
    expect(ehDoArtista(item({ titulo: 'Untitled', autor: 'Ken Price', termos: ['lithograph', 'print'] }), 'Ken Price')).toBe(false)
  })
})

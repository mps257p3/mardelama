import { afterEach, describe, expect, it, vi } from 'vitest'
import fonte from '../../api/fonte.js'
import { GET as nga } from '../../api/nga.js'
import { GET as revistas } from '../../api/revistas.js'
import rss from '../../api/pinterest-rss.js'

const APP = 'https://app.test'
const pedido = (u, headers = { cookie: 'x=1; mdl_ponte=bom' }) => new Request(`${APP}/api/fonte?u=${encodeURIComponent(u)}`, { headers })
/** Supabase aceita só o token "bom"; o resto responde conforme o mapa de endereços. */
function rede(mapa) {
  const f = vi.fn(async (u, init) => {
    const url = String(u)
    if (url.includes('/auth/v1/user')) return new Headers(init.headers).get('authorization') === 'Bearer bom' ? Response.json({ id: '1', email: 'a@b.c' }) : new Response('', { status: 401 })
    if (!mapa[url]) throw new Error('fora do mapa: ' + url)
    return mapa[url]()
  })
  vi.stubGlobal('fetch', f)
  return f
}
afterEach(() => vi.unstubAllGlobals())
const img = 'https://www.artic.edu/iiif/a.jpg'
const vai = (para) => () => new Response(null, { status: 302, headers: { location: para } })

describe('pontes de leitura', () => {
  it('sem login, nenhuma responde nem consulta a fonte', async () => {
    const f = rede({})
    for (const h of [fonte, nga, revistas, rss]) {
      expect((await h(pedido(img, {}))).status).toBe(401)
      expect((await h(pedido(img, { cookie: 'mdl_ponte=ruim' }))).status).toBe(401)
    }
    expect(f.mock.calls.every(([u]) => String(u).includes('/auth/v1/user'))).toBe(true)
  })
  it('com login (cookie ou cabeçalho), entrega imagem e JSON com o tipo certo', async () => {
    rede({ [img]: () => new Response('x', { headers: { 'content-type': 'image/jpeg' } }), 'https://api.artic.edu/b': () => Response.json({ a: 1 }) })
    const r = await fonte(pedido(img))
    expect([r.status, r.headers.get('content-type')]).toEqual([200, 'image/jpeg'])
    const j = await fonte(pedido('https://api.artic.edu/b', { authorization: 'Bearer bom' }))
    expect(await j.json()).toEqual({ a: 1 })
  })
  it('segue desvio dentro do acervo e recusa desvio para fora', async () => {
    const f = rede({
      [img]: vai('/iiif/b.jpg'), 'https://www.artic.edu/iiif/b.jpg': () => new Response('x', { headers: { 'content-type': 'image/png' } }),
      'https://www.loc.gov/x': vai('https://mau.example/p'), 'https://www.loc.gov/y': vai('https://loc.gov.mau.example/p'), 'https://www.loc.gov/z': vai('http://www.loc.gov/z'),
    })
    expect((await fonte(pedido(img))).status).toBe(200)
    for (const p of 'xyz') expect((await fonte(pedido('https://www.loc.gov/' + p))).status).toBe(502)
    expect(f.mock.calls.some(([u]) => String(u).includes('mau.example'))).toBe(false)
  })
  it('página HTML nunca sai como página do app', async () => {
    rede({ 'https://www.loc.gov/h': () => new Response('<script>1</script>', { headers: { 'content-type': 'text/html' } }) })
    const r = await fonte(pedido('https://www.loc.gov/h'))
    expect(r.headers.get('content-type')).toMatch(/^text\/plain/)
    expect(r.headers.get('content-security-policy')).toContain('sandbox')
    expect(r.headers.get('x-content-type-options')).toBe('nosniff')
  })
  it('recusa endereço fora da lista', async () => {
    rede({})
    expect((await fonte(pedido('https://mau.example/'))).status).toBe(403)
  })
})

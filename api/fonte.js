// Ponte para acervos abertos que não aceitam pedidos direto do navegador (CORS).
// Só para quem está logado, e só repassa GETs para os hosts da lista; nada de chaves aqui.
export const config = { runtime: 'edge' }
import { barrarSemLogin } from './_login.js'

const PERMITIDOS = ['api.artic.edu', 'www.artic.edu', 'collectionapi.metmuseum.org', 'images.metmuseum.org', 'openaccess-cdn.clevelandart.org', 'api.europeana.eu', 'api.si.edu', 'ids.si.edu', 'search.artsmia.org', 'upload.wikimedia.org', 'www.loc.gov', 'tile.loc.gov']

// para onde um acervo pode redirecionar: outro endereço dele mesmo
const FAMILIAS = /(^|\.)(artic\.edu|metmuseum\.org|clevelandart\.org|europeana\.eu|si\.edu|artsmia\.org|wikimedia\.org|loc\.gov|cdninstagram\.com|fbcdn\.net)$/
const MAX_DESVIOS = 4

/** Segue os redirecionamentos um a um, conferindo cada destino. */
async function buscar(alvo, headers) {
  let u = alvo
  for (let i = 0; i <= MAX_DESVIOS; i++) {
    const r = await fetch(u, { redirect: 'manual', headers })
    const para = r.status >= 300 && r.status < 400 && r.headers.get('location')
    if (!para) return r
    u = new URL(para, u)
    if (u.protocol !== 'https:' || !FAMILIAS.test(u.hostname)) return undefined
  }
  return undefined
}

// O conteúdo vem de fora e sai com o endereço do app: o navegador não pode tratá-lo como página nem rodar nada dele.
const SEGURANCA = { 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox" }
const texto = (msg, status) => new Response(msg, { status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', ...SEGURANCA } })
/** Só imagem e JSON mantêm o tipo; o resto (HTML, scripts) vira texto simples. */
const tipoSeguro = (tipo, daMia) => {
  if (!tipo) return daMia ? 'image/jpeg' : 'application/octet-stream'
  return /^(image\/|application\/(json|[\w.+-]*\+json|octet-stream))/i.test(tipo) ? tipo : 'text/plain; charset=utf-8'
}

export default async function handler(req) {
  const barrado = await barrarSemLogin(req); if (barrado) return barrado
  const u = new URL(req.url).searchParams.get('u')
  let alvo
  try { alvo = new URL(u || '') } catch { return texto('URL inválida', 400) }
  // imagens que a API oficial do Instagram devolveu (CDN da Meta, endereços variam por região)
  const daMia = /^[0-9]\.api\.artsmia\.org$/.test(alvo.hostname)
  const daMeta = /\.(cdninstagram\.com|fbcdn\.net)$/.test(alvo.hostname)
  if (alvo.protocol !== 'https:' || !(PERMITIDOS.includes(alvo.hostname) || daMeta || daMia)) return texto('Host não permitido', 403)
  // Europeana: a chave gratuita fica só na Vercel (variável EUROPEANA_KEY) e entra aqui
  if (alvo.hostname === 'api.europeana.eu') {
    const chave = process.env.EUROPEANA_KEY
    if (!chave) return texto('Falta a chave da Europeana na Vercel', 503)
    alvo.searchParams.set('wskey', chave.trim())
  }
  // Smithsonian: chave gratuita do api.data.gov na variável SMITHSONIAN_KEY (sem ela, a chave pública de demonstração, bem limitada)
  // só os 40 caracteres da chave: espaços, aspas ou texto colado junto fazem o firewall do Smithsonian recusar o pedido
  if (alvo.hostname === 'api.si.edu') alvo.searchParams.set('api_key', (process.env.SMITHSONIAN_KEY || '').match(/[A-Za-z0-9]{40}/)?.[0] || 'DEMO_KEY')
  let r
  try {
    r = await buscar(alvo, { 'User-Agent': 'MarDeLama/1.0 (atelie pessoal)', 'AIC-User-Agent': 'MarDeLama/1.0 (atelie pessoal)', Accept: req.headers.get('accept') || '*/*' })
  } catch { return texto('Fonte indisponível', 502) }
  if (!r) return texto('A fonte redirecionou para um endereço não permitido', 502)
  // as imagens do Mia chegam sem tipo; sem ele o app não aceita salvar
  const h = new Headers({ ...SEGURANCA, 'content-type': tipoSeguro(r.headers.get('content-type'), daMia) })
  h.set('cache-control', r.ok ? 'public, max-age=3600, s-maxage=86400' : 'no-store')
  return new Response(r.body, { status: r.status, headers: h })
}

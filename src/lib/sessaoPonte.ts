/**
 * Login das pontes de leitura do servidor (/api/fonte, /api/nga, /api/revistas, /api/pinterest-rss).
 * As imagens abertas direto na página não conseguem mandar cabeçalho, então o login vai num cookie
 * que só este site recebe, só em /api, e que vence junto com o login (o Supabase renova e regrava).
 */
interface Sessao { access_token: string; expires_at?: number }

export function gravarSessaoPonte(s: Sessao | null | undefined) {
  if (typeof document === 'undefined') return
  const resta = s ? Math.floor((s.expires_at ?? 0) - Date.now() / 1000) : 0
  const seguro = location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `mdl_ponte=${s && resta > 0 ? encodeURIComponent(s.access_token) : ''}; Path=/api; SameSite=Strict; Max-Age=${Math.max(0, resta)}${seguro}`
}

/** Antes de usar uma ponte: garante que o cookie está com o login atual. */
export async function prepararPonte() {
  try {
    const { cliente_ } = await import('../db/sync')
    const sb = await cliente_()
    gravarSessaoPonte((await sb?.auth.getSession())?.data.session)
  } catch { /* sem login: a ponte responde pedindo para entrar */ }
}

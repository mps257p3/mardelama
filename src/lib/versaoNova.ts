/**
 * Depois de uma publicação, uma janela aberta com a versão antiga pode pedir arquivos que já não existem
 * (a tela fica em branco). Aqui o app busca a versão nova do service worker e recarrega.
 * Os dados ficam no aparelho (IndexedDB) e não são tocados.
 */
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function recarregarComVersaoNova(limparCache = false) {
  try {
    const reg = await navigator.serviceWorker?.getRegistration()
    if (reg) {
      await Promise.race([reg.update().catch(() => undefined), espera(5000)])
      reg.waiting?.postMessage({ type: 'SKIP_WAITING' })
      if (limparCache) {
        // último recurso: apaga só os arquivos do app guardados pelo navegador e reinstala na próxima abertura
        for (const k of await caches.keys()) if (k.startsWith('workbox-precache')) await caches.delete(k)
        await reg.unregister()
      }
      await espera(600)
    }
  } catch { /* segue para o recarregamento */ }
  location.reload()
}

/** Marca de tempo do último recarregamento automático: evita laço, mas permite tentar de novo depois de 30 s. */
const CHAVE = 'recarregou-versao'
export function podeRecarregarSozinho() {
  try {
    const t = Number(sessionStorage.getItem(CHAVE) || 0)
    if (Date.now() - t < 30000) return false
    sessionStorage.setItem(CHAVE, String(Date.now()))
    return true
  } catch { return false }
}

/** Versão publicada no site agora, lida da rede. undefined: sem resposta. */
export async function versaoPublicada(): Promise<string | undefined> {
  try {
    const r = await fetch('/versao.json?t=' + Date.now(), { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const v = r.ok ? (await r.json())?.versao : undefined
    return typeof v === 'string' ? v : undefined
  } catch { return undefined }
}

/** Procura a versão nova do service worker e espera terminar de instalar (até 20 s). Lança erro se a busca falhar. */
async function instalarVersaoNova(): Promise<boolean> {
  const reg = await navigator.serviceWorker?.getRegistration()
  if (!reg) return false
  // sem resposta em 10 s: segue com o que já houver (não deixa o botão parado em "Buscando…")
  await Promise.race([reg.update(), espera(10000)])
  const sw = reg.installing ?? reg.waiting
  if (!sw) return false
  const pronto = () => sw.state !== 'installing'
  await new Promise<void>((ok) => {
    if (pronto()) return ok()
    const t = setTimeout(ok, 20000)
    sw.addEventListener('statechange', () => { if (pronto()) { clearTimeout(t); ok() } })
  })
  reg.waiting?.postMessage({ type: 'SKIP_WAITING' })
  await espera(600)
  return true
}

const ler = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const gravar = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* sem armazenamento */ } }

/**
 * Conferência automática (ao abrir e ao voltar para o app): a versão nova pode já ter sido instalada
 * em segundo plano sem a janela aberta perceber, então compara a versão da tela com a publicada.
 * Recarrega sozinho só uma vez por versão, para nunca entrar em laço.
 */
const AUTO = 'versao-auto'
export async function conferirVersao(aplicar: (recarregar: () => void) => void) {
  const v = await versaoPublicada()
  if (!v || v === __VERSAO__ || ler(AUTO) === v) return
  await instalarVersaoNova().catch(() => false)
  aplicar(() => { if (ler(AUTO) === v) return; gravar(AUTO, v); location.reload() })
}

/**
 * Botão do rodapé: confere agora se há versão nova publicada.
 * Se houver, instala e recarrega (devolve 'nova'); senão devolve 'atual'. Sem internet: 'offline'.
 */
const MANUAL = 'versao-manual'
export async function buscarVersaoNova(): Promise<'nova' | 'atual' | 'offline'> {
  if (!navigator.onLine) return 'offline'
  const v = await versaoPublicada()
  if (!v) return 'offline'
  if (v === __VERSAO__) return 'atual'
  await instalarVersaoNova().catch(() => false)
  // já tentou esta versão pelo botão e a tela continua antiga: refaz os arquivos do app (os dados não são tocados)
  const insistindo = ler(MANUAL) === v
  gravar(MANUAL, v)
  if (insistindo) await recarregarComVersaoNova(true)
  else location.reload()
  return 'nova'
}

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/cormorant-garamond/400.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/cormorant-garamond/400-italic.css'
import '@fontsource/dm-sans/400.css'
import '@fontsource/dm-sans/500.css'
import '@fontsource/dm-sans/600.css'
import './styles.css'
import App from './App'
import { seedIfEmpty } from './db/seed'
import { ativarVinculoAutomatico } from './lib/contexto'
import { iniciarSincronizacaoAutomatica } from './db/sync'
import { iniciarPinterestAutomatico } from './lib/pinterestConta'
import { iniciarRssAutomatico } from './lib/pinterestRss'
import { registerSW } from 'virtual:pwa-register'
import { db } from './db/schema'
import { pedirAtualizacao } from './lib/atualizacao'
import { conferirVersao } from './lib/versaoNova'
import { ErroTela } from './ui/ErroTela'

// Se o banco do aparelho não abrir, mostra o motivo em vez de deixar as telas vazias.
function aviso(texto: string) {
  if (document.getElementById('aviso-banco')) return
  const d = document.createElement('div'); d.id = 'aviso-banco'; d.setAttribute('role', 'alert')
  d.style.cssText = 'position:fixed;left:12px;right:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:9999;background:#1E1C19;color:#F5F0E8;padding:14px 16px;border-radius:14px;font:15px/1.45 "DM Sans",sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2)'
  d.textContent = texto; d.onclick = () => d.remove(); document.body.appendChild(d)
}
db.on('blocked', () => aviso('O app está aberto em outra janela com uma versão antiga. Feche todas as janelas do Mar de Lama (inclusive abas do navegador) e abra de novo.'))
setTimeout(() => { if (!db.isOpen()) aviso('Os dados deste aparelho estão travados por outra janela do Mar de Lama aberta em segundo plano (por exemplo, uma aba antiga no Chrome). Feche todas as abas do mardelama no Chrome e o app; se não resolver, reinicie o celular.') }, 6000)
db.open().catch((e: Error) => aviso('Não consegui abrir os dados deste aparelho: ' + (e?.message || e) + '. Feche o app por completo e abra de novo; se continuar, mande um print.'))

// Atualização do app instalado: verifica nova versão ao abrir, ao voltar para o app e a cada 20 min,
// e recarrega sozinho quando houver (os dados ficam no aparelho e não são afetados).
registerSW({
  immediate: true,
  onRegisteredSW(_url, reg) {
    if (!reg) return
    const checar = () => { if (navigator.onLine) void conferirVersao(pedirAtualizacao) }
    checar()
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checar() })
    setInterval(checar, 20 * 60 * 1000)
  },
  // não recarrega no meio de um formulário: espera a troca de tela
  onNeedReload() { pedirAtualizacao(() => location.reload()) },
})

seedIfEmpty()
ativarVinculoAutomatico()
iniciarSincronizacaoAutomatica()
iniciarPinterestAutomatico()
iniciarRssAutomatico()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* rede de segurança: se algo falhar fora das telas, mostra o aviso com o erro em vez de deixar tudo em branco */}
    <ErroTela chave="app">
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErroTela>
  </StrictMode>,
)

import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, novo, type Tipo } from './schema'
import { marcarUso, obterGrande, obterVariante, prepararFoto, redimensionar, type Tam } from './fotos'

export async function salvarArquivo(file: File, dono?: { tipo: Tipo; id: string }) {
  const f = await prepararFoto(file)
  if ('existente' in f && f.existente) return f.existente
  const blob = f.blob!
  const a = novo({
    nome: file.name, mime: blob.type || file.type, tamanho: blob.size, blob, hash: f.hash,
    donoTipo: dono?.tipo, donoId: dono?.id,
  })
  await db.arquivos.add(a)
  // original sem redução: espera aqui só até subir para a nuvem (pasta privada "originais")
  if (f.guardarOriginal && blob !== file) await db.originais.put({ id: a.id, blob: file, nome: file.name, mime: file.type, criadoEm: Date.now() })
  return a.id
}

/** Miniatura leve (WebP, lado maior `max`) de um arquivo de imagem já guardado; a original fica intacta. */
export async function criarMiniatura(arquivoId: string, dono?: { tipo: Tipo; id: string }, max = 720) {
  const a = await db.arquivos.get(arquivoId)
  if (!a || !a.mime.startsWith('image/')) return undefined
  const fonte = await obterGrande(arquivoId)
  if (!fonte) return undefined
  const blob = await redimensionar(fonte, max, 0.82)
  if (!blob || blob.type !== 'image/webp') return undefined
  const m = novo({ nome: a.nome.replace(/\.[^.]+$/, '') + '-miniatura.webp', mime: 'image/webp', tamanho: blob.size, blob, donoTipo: dono?.tipo, donoId: dono?.id })
  await db.arquivos.add(m)
  return m.id
}

/**
 * URL para exibir um arquivo guardado, no tamanho certo: "p" (listas), "m" (páginas, padrão) ou "g" (tela cheia).
 * Na tela cheia mostra primeiro a versão leve e troca pela grande quando ela chega. Libera a memória ao desmontar.
 */
export function useArquivoUrl(id?: string, tam: Tam = 'm') {
  // acompanha o registro (a foto pode chegar depois, pela sincronização)
  const sinal = useLiveQuery(async () => {
    if (!id) return ''
    const a = await db.arquivos.get(id)
    return a ? `${a.atualizadoEm ?? 0}:${a.blob?.size ?? 0}:${a.fora ?? 0}` : '-'
  }, [id])
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    if (!id || sinal === undefined || sinal === '-') { setUrl(undefined); return }
    let vivo = true, u: string | undefined
    const mostrar = (b?: Blob) => {
      if (!vivo || !b?.size) return
      const n = URL.createObjectURL(b)
      if (u) URL.revokeObjectURL(u)
      u = n; setUrl(n)
    }
    void (async () => {
      if (tam === 'g') {
        const leve = await db.variantes.get(id + ':m')
        if (leve) mostrar(leve.blob)
        mostrar(await obterGrande(id))
        marcarUso(id)
      } else mostrar(await obterVariante(id, tam))
    })().catch(() => undefined)
    // libera a anterior um pouco depois, para a troca não piscar
    return () => { vivo = false; const x = u; if (x) setTimeout(() => URL.revokeObjectURL(x), 1500) }
  }, [id, tam, sinal])
  return url
}

/** Baixa uma imagem de uma fonte aberta (CORS permitido) e guarda como arquivo local. */
export async function salvarArquivoDeUrl(url: string, nome: string) {
  const c = new AbortController(); const t = setTimeout(() => c.abort(), 20000)
  try {
    const { viaPonte } = await import('../lib/fontes')
    const alvo = viaPonte(url)
    if (alvo !== url) await (await import('../lib/sessaoPonte')).prepararPonte()
    const r = await fetch(alvo, { signal: c.signal })
    if (!r.ok) throw new Error('HTTP ' + r.status)
    const b = await r.blob()
    if (!b.type.startsWith('image/') || b.size < 1000) throw new Error('não é imagem')
    const ext = b.type.split('/')[1] ?? 'jpg'
    return await salvarArquivo(new File([b], `${nome.slice(0, 60).replace(/[\\/:*?"<>|]+/g, ' ')}.${ext}`, { type: b.type }))
  } finally { clearTimeout(t) }
}

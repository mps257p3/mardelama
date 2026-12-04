import { db, type Peca, type Serie } from '../../db/schema'
import { obterGrande } from '../../db/fotos'
import { vivos } from '../../lib/artistas'
import { Zip } from '../../lib/zip'
import { MATERIALIDADE, NOME_TIPO, dataRegistro, normPeca, normSerie, seriesDa, tituloDe } from './comum'

const limpo = (s: string) => s.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Sem título'
const ext = (mime: string) => (mime.includes('webp') ? 'webp' : mime.includes('png') ? 'png' : mime.includes('jpeg') || mime.includes('jpg') ? 'jpg' : mime.split('/')[1] ?? 'bin')

function fichaPeca(p: Peca, series: Map<string, Serie>) {
  const l: string[] = [`# ${tituloDe(p)}`, '', [NOME_TIPO[p.tipo], p.ano].filter(Boolean).join(' · ')]
  const ss = seriesDa(p).map((id) => series.get(id)?.nome).filter(Boolean)
  if (ss.length) l.push(`Séries: ${ss.join(', ')}`)
  if (p.tags.length) l.push(`Etiquetas: ${p.tags.join(', ')}`)
  if (p.descricao?.trim()) l.push('', '## Sobre', '', p.descricao.trim())
  const mat = MATERIALIDADE.map(([k, r]) => [r, (p[k] as string | undefined)?.trim()]).filter(([, v]) => v)
  if (mat.length || p.queimas?.length || p.obsTecnicas || p.camposExtras?.length) {
    l.push('', '## Materialidade', '')
    for (const [r, v] of mat) l.push(`- ${r}: ${v}`)
    for (const c of p.camposExtras ?? []) if (c.valor.trim()) l.push(`- ${c.rotulo || 'Outro'}: ${c.valor}`)
    ;(p.queimas ?? []).forEach((q, i) => l.push(`- Queima ${i + 1}: ${[q.data, q.temperatura, q.atmosfera, q.cones, q.obs].filter(Boolean).join(' · ')}`))
    if (p.obsTecnicas?.trim()) l.push('', p.obsTecnicas.trim())
  }
  if (p.observacoes.length) {
    l.push('', '## Diário da obra')
    for (const o of [...p.observacoes].sort((a, b) => a.data - b.data)) l.push('', `### ${dataRegistro(o)}`, '', o.texto || '')
  }
  if (p.trajetoria?.length) {
    l.push('', '## Trajetória', '')
    for (const a of p.trajetoria) l.push(`- ${a.tipo}${a.data ? ` (${a.data})` : ''}: ${[a.titulo, a.local, a.texto].filter(Boolean).join(' · ')}`)
  }
  return l.join('\n') + '\n'
}

/** Exporta Minhas obras em ZIP: uma pasta por obra, estudo, fragmento e série, com as fotos grandes e uma ficha em texto. */
export async function exportarAcervo(onProgresso?: (feitas: number, total: number) => void) {
  const pecas = vivos(await db.entrada.toArray()).map(normPeca)
  const series = new Map(vivos(await db.projetos.toArray()).map(normSerie).map((s) => [s.id, s]))
  const zip = new Zip()
  const total = pecas.length + series.size
  let n = 0, faltaram = 0
  const pasta = { obra: 'Obras', estudo: 'Estudos', fragmento: 'Fragmentos' } as const
  const fotos = async (dir: string, ids: string[], legendas?: Record<string, string>) => {
    const leg: string[] = []
    for (const [i, id] of ids.entries()) {
      const [a, b] = await Promise.all([db.arquivos.get(id), obterGrande(id)])
      if (!a || !b?.size) { faltaram++; continue }
      const nome = `${String(i + 1).padStart(2, '0')}.${ext(b.type || a.mime)}`
      await zip.add(`${dir}/${nome}`, b)
      if (legendas?.[id]) leg.push(`${nome}: ${legendas[id]}`)
    }
    if (leg.length) await zip.add(`${dir}/legendas.txt`, leg.join('\n') + '\n')
  }
  for (const p of pecas) {
    const dir = zip.nome(`${pasta[p.tipo]}/${limpo([p.ano, tituloDe(p)].filter(Boolean).join(' '))}`)
    await zip.add(`${dir}/ficha.md`, fichaPeca(p, series))
    await fotos(dir, [...p.fotos, ...p.observacoes.flatMap((o) => o.fotos ?? [])], p.legendas)
    onProgresso?.(++n, total)
  }
  for (const s of series.values()) {
    const dir = zip.nome(`Séries/${limpo(s.nome || 'Série sem nome')}`)
    const obras = pecas.filter((p) => seriesDa(p).includes(s.id)).map((p) => `- ${tituloDe(p)} (${NOME_TIPO[p.tipo]}${p.ano ? `, ${p.ano}` : ''})`)
    await zip.add(`${dir}/ficha.md`, [`# ${s.nome || 'Série sem nome'}`, s.ano ?? '', '', s.intencao ? `## O que investiga\n\n${s.intencao}\n` : '', s.descricao ? `## Sobre\n\n${s.descricao}\n` : '', obras.length ? `## Peças\n\n${obras.join('\n')}\n` : ''].filter(Boolean).join('\n'))
    await fotos(dir, [...(s.capa ? [s.capa] : []), ...(s.fotos ?? []).filter((f) => f !== s.capa)])
    onProgresso?.(++n, total)
  }
  return { zip: zip.fechar(), faltaram }
}

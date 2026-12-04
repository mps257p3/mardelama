import { useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check } from 'lucide-react'
import { db, type Serie } from '../../db/schema'
import { vivos } from '../../lib/artistas'
import { Sheet } from '../../ui/Sheet'
import { Foto } from '../../ui/form'
import { nomeEtapa, normPeca, normSerie } from './comum'

/** Escolher peças já cadastradas (obras e estudos) para entrar nesta série, ou sair dela. */
export function TrazerPecas({ serie, onClose }: { serie: Serie; onClose: () => void }) {
  const pecas = useLiveQuery(async () => vivos(await db.entrada.toArray()).map(normPeca).sort((a, b) => b.atualizadoEm - a.atualizadoEm), [], undefined)
  const series = useLiveQuery(async () => new Map(vivos(await db.projetos.toArray()).map(normSerie).map((s) => [s.id, s.nome])), [], new Map<string, string>())
  const [marcadas, setMarcadas] = useState<Set<string>>()
  const [salvando, setSalvando] = useState(false)
  const inicial = useMemo(() => new Set((pecas ?? []).filter((p) => p.serieId === serie.id).map((p) => p.id)), [pecas, serie.id])
  const sel = marcadas ?? inicial
  const alternar = (id: string) => { const n = new Set(sel); if (n.has(id)) n.delete(id); else n.add(id); setMarcadas(n) }
  const entram = [...sel].filter((id) => !inicial.has(id)), saem = [...inicial].filter((id) => !sel.has(id))

  async function salvar() {
    if (salvando) return
    setSalvando(true)
    const t = Date.now()
    try {
      await db.transaction('rw', db.entrada, async () => {
        for (const id of entram) await db.entrada.update(id, { serieId: serie.id, atualizadoEm: t })
        for (const id of saem) await db.entrada.update(id, { serieId: undefined, atualizadoEm: t })
      })
      onClose()
    } finally { setSalvando(false) }
  }

  const grupos = pecas ? [
    { nome: 'Obras', xs: pecas.filter((p) => p.tipo === 'obra') },
    { nome: 'Estudos', xs: pecas.filter((p) => p.tipo === 'estudo') },
  ].filter((g) => g.xs.length) : []

  return (
    <Sheet label="Trazer peças para a série" alto onClose={onClose}>
      <h3 style={{ margin: '4px 0 2px' }}>Trazer peças para “{serie.nome || 'esta série'}”</h3>
      <p className="faint" style={{ margin: '0 0 12px', fontSize: 13.5 }}>Toque nas peças que fazem parte desta série. Tocar de novo tira a marcação.</p>
      {!pecas ? null : !grupos.length ? <p className="faint">Nenhuma peça cadastrada ainda.</p> : grupos.map((g) => (
        <section key={g.nome} style={{ marginBottom: 14 }}>
          <h4 style={{ margin: '0 0 8px' }}>{g.nome}</h4>
          <div className="trazer-lista">
            {g.xs.map((p) => {
              const on = sel.has(p.id)
              const outra = p.serieId && p.serieId !== serie.id ? series.get(p.serieId) : undefined
              return (
                <button key={p.id} type="button" className={'trazer-item' + (on ? ' on' : '')} aria-pressed={on} onClick={() => alternar(p.id)}>
                  <span className="ph">{p.fotos[0] ? <Foto id={p.fotos[0]} /> : <span className="obra-sem"><span>Sem foto</span></span>}{on && <span className="marca"><Check size={16} strokeWidth={3} /></span>}</span>
                  <span className="t">{p.titulo || 'Sem título'}</span>
                  <span className="s">{[nomeEtapa(p.etapa), p.ano, outra ? (on ? `sai de “${outra}”` : `em “${outra}”`) : ''].filter(Boolean).join(' · ')}</span>
                </button>
              )
            })}
          </div>
        </section>
      ))}
      <div className="trazer-rodape">
        <button className="btn" onClick={onClose}>Cancelar</button>
        <button className="btn primary" disabled={salvando || (!entram.length && !saem.length)} onClick={salvar}>
          {entram.length && !saem.length ? `Trazer ${entram.length} ${entram.length === 1 ? 'peça' : 'peças'}` : 'Salvar'}
        </button>
      </div>
    </Sheet>
  )
}

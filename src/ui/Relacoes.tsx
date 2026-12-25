import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link2, Pencil, Plus, Search, X } from 'lucide-react'
import { db, uid, type Tipo } from '../db/schema'
import { buscarTodos, resumo, ROTULO, type Resumo } from '../lib/entidades'
import { Sheet } from './Sheet'
import { Foto } from './form'

/** Painel de conexões: qualquer conteúdo pode se ligar a qualquer outro, nos dois sentidos. */
export function Relacoes({ tipo, id, extras = [], jaMostrado }: { tipo: Tipo; id: string; extras?: Resumo[]; /** tipo que a página já exibe em outra seção: aqui só aparece se tiver nota */ jaMostrado?: Tipo }) {
  const [add, setAdd] = useState(false)
  const itens = useLiveQuery(async () => {
    const [a, b] = await Promise.all([
      db.relacoes.where('[aTipo+aId]').equals([tipo, id]).toArray(),
      db.relacoes.where('[bTipo+bId]').equals([tipo, id]).toArray(),
    ])
    const vivas = (xs: typeof a) => xs.filter((r) => !r.excluido)
    const alvos = [...vivas(a).map((r) => ({ rel: r.id, nota: r.nota, t: r.bTipo, i: r.bId })), ...vivas(b).map((r) => ({ rel: r.id, nota: r.nota, t: r.aTipo, i: r.aId }))]
    const res = await Promise.all(alvos.map(async (x) => ({ rel: x.rel, nota: x.nota, r: await resumo(x.t, x.i) })))
    return res.filter((x) => x.r) as { rel: string; nota?: string; r: Resumo }[]
  }, [tipo, id])

  const [notaDe, setNotaDe] = useState<string>()
  const todos: { rel: string; nota?: string; r: Resumo }[] = [...extras.map((r) => ({ rel: '', r })), ...(itens ?? []).filter((x) => x.r.tipo !== jaMostrado || x.nota || x.rel === notaDe)]
  return (
    <section>
      <div className="section-head"><h3>Conexões</h3><button className="btn sm" onClick={() => setAdd(true)}><Plus size={14} />Conectar</button></div>
      {todos.length === 0 ? <p className="faint" style={{ fontSize: 13.5 }}>Ligue este item a obras, estudos, fragmentos, esmaltes, materiais, testes, anotações, referências ou conteúdos da biblioteca. Cada ligação aparece dos dois lados e pode ter uma nota dizendo por quê.</p> : (
        <div className="lista">
          {todos.map(({ rel, nota, r }) => (
            <div className="row" key={r.tipo + r.id + rel}>
              <div className="mini">{r.foto ? <Foto id={r.foto} tam="p" /> : r.fotoUrl ? <img src={r.fotoUrl} alt="" referrerPolicy="no-referrer" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Link2 size={18} strokeWidth={1.3} />}</div>
              <div className="rel-meio">
                <Link to={r.to}><div className="t" style={{ fontSize: 18 }}>{r.titulo}</div><div className="s">{ROTULO[r.tipo]} · {r.sub}</div></Link>
                {notaDe === rel && rel
                  ? <NotaRelacao valor={nota} onFim={async (v) => { setNotaDe(undefined); if (v !== (nota ?? '')) await db.relacoes.update(rel, { nota: v || undefined, atualizadoEm: Date.now() }) }} />
                  : nota ? <p className="rel-nota" onClick={() => setNotaDe(rel)}>{nota}</p> : null}
              </div>
              {rel ? <span className="rel-acoes">
                {notaDe !== rel && <button className="iconbtn" aria-label={nota ? 'Editar nota da conexão' : 'Escrever por que estão ligados'} onClick={() => setNotaDe(rel)}><Pencil size={14} /></button>}
                <button className="iconbtn" aria-label="Desconectar" onClick={() => { if (!nota || confirm('Desconectar? A nota desta conexão também sai.')) void db.relacoes.update(rel, { excluido: 1, atualizadoEm: Date.now() }) }}><X size={15} /></button>
              </span> : <span className="faint" style={{ fontSize: 11 }}>automática</span>}
            </div>
          ))}
        </div>
      )}
      {add && <Conectar onClose={() => setAdd(false)} onPick={async (r) => {
        if (r.tipo === tipo && r.id === id) return
        const novaId = uid()
        await db.relacoes.add({ id: novaId, aTipo: tipo, aId: id, bTipo: r.tipo, bId: r.id, criadoEm: Date.now(), atualizadoEm: Date.now(), excluido: 0 })
        setAdd(false)
        setNotaDe(novaId) // já abre o campo da nota (opcional)
      }} />}
    </section>
  )
}

/** Nota livre da conexão: aparece igual nos dois lados. Grava ao sair do campo. */
function NotaRelacao({ valor, onFim }: { valor?: string; onFim: (v: string) => unknown }) {
  const [v, setV] = useState(valor ?? '')
  return <textarea className="input rel-nota-campo" rows={2} autoFocus value={v} placeholder="Por que estão ligados? (opcional) Ex.: mesma argila; o esmalte nasceu desta referência…"
    aria-label="Nota da conexão" onChange={(e) => setV(e.target.value)} onBlur={() => onFim(v.trim())}
    onKeyDown={(e) => { if (e.key === 'Escape') onFim(valor ?? '') }} />
}

function Conectar({ onClose, onPick }: { onClose: () => void; onPick: (r: Resumo) => void }) {
  const [q, setQ] = useState('')
  const [rs, setRs] = useState<Resumo[]>([])
  useEffect(() => { let vivo = true; buscarTodos(q).then((x) => vivo && setRs(x)); return () => { vivo = false } }, [q])
  return (
    <Sheet onClose={onClose} label="Conectar">
      <h3>Conectar a…</h3>
      <div className="search" style={{ margin: '16px 0' }}><Search size={16} style={{ position: 'absolute', left: 14, top: 15 }} /><input autoFocus className="input" style={{ paddingLeft: 40, borderRadius: 999 }} placeholder="Buscar em todo o ateliê" value={q} onChange={(e) => setQ(e.target.value)} /></div>
      <div className="lista">
        {rs.map((r) => (
          <button key={r.tipo + r.id} className="row" style={{ background: 'none', border: 0, borderBottom: '1px solid var(--line)', textAlign: 'left', width: '100%' }} onClick={() => onPick(r)}>
            <div className="mini">{r.foto ? <Foto id={r.foto} tam="p" /> : r.fotoUrl ? <img src={r.fotoUrl} alt="" referrerPolicy="no-referrer" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Link2 size={18} strokeWidth={1.3} />}</div>
            <div><div className="t" style={{ fontSize: 18 }}>{r.titulo}</div><div className="s">{ROTULO[r.tipo]} · {r.sub}</div></div>
            <Plus size={16} />
          </button>
        ))}
        {rs.length === 0 && <p className="faint">Nada encontrado.</p>}
      </div>
    </Sheet>
  )
}

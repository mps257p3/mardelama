import { Voltar } from '../../ui/Voltar'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { AlertTriangle, ArrowUpRight, BookOpen, FileText, Heart, ImagePlus, Link2, Plus, Search, Video } from 'lucide-react'
import { db, type Conteudo } from '../../db/schema'
import { secaoDaCategoria, secaoPorSlug, type SecaoBib } from '../../lib/biblioteca'
import { normaliza, textoBusca } from '../../lib/filtros'
import { Foto } from '../../ui/form'
import { CapaImg, LinhaCapa } from './Biblioteca'
import { Sheet } from '../../ui/Sheet'

const ICONE = { texto: BookOpen, link: Link2, arquivo: FileText, livro: BookOpen, artigo: FileText, video: Video }
/** Primeira imagem dentro do texto do guia (reserva quando não há foto própria). */
const imgDoCorpo = (h?: string) => /<img[^>]+src="([^"]+)"/.exec(h ?? '')?.[1]

/** Miniatura da lista: a primeira foto do guia; senão, a primeira imagem do texto; senão, o ícone do formato. */
function MiniConteudo({ fotos, corpo, I }: { fotos?: string[]; corpo?: string; I: typeof BookOpen }) {
  const img = imgDoCorpo(corpo)
  return <div className="mini">{fotos?.[0] ? <Foto id={fotos[0]} /> : img ? <img src={img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <I size={20} strokeWidth={1.2} />}</div>
}

/** Aviso fixo de uma seção (ex.: Raku), no topo da seção e de cada conteúdo dela. */
export function AvisoSecao({ s, style }: { s: SecaoBib; style?: React.CSSProperties }) {
  if (!s.aviso) return null
  return <p className="aviso forte" role="note" style={{ display: 'flex', gap: 10, ...style }}><AlertTriangle size={18} strokeWidth={1.5} style={{ flexShrink: 0, marginTop: 1 }} /><span>{s.aviso}</span></p>
}

export const semHtml = (h?: string) => (h ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

/** Cabeçalho fotográfico de uma seção da Biblioteca. */
export function HeroSecao({ s, children }: { s: SecaoBib; children?: React.ReactNode }) {
  const [trocar, setTrocar] = useState(false)
  return (
    <>
      <Voltar to="/biblioteca">Biblioteca</Voltar>
      <figure className="bib-hero">
        <CapaImg s={s} />
        <span className="bib-veu" />
        <figcaption><h1>{s.nome}</h1><p>{s.desc}</p></figcaption>
        <button className="editar" aria-label={`Trocar a foto de capa de ${s.nome}`} onClick={() => setTrocar(true)}><ImagePlus size={14} strokeWidth={1.5} /></button>
      </figure>
      {trocar && <Sheet onClose={() => setTrocar(false)} label={`Capa de ${s.nome}`}>
        <h3>Capa de {s.nome}</h3>
        <p className="faint" style={{ fontSize: 13.5, margin: '6px 0 14px' }}>É a mesma foto do card na Biblioteca: trocar aqui troca lá também.</p>
        <LinhaCapa s={s} />
      </Sheet>}
      {children}
    </>
  )
}

/** Partes do ateliê ligadas a esta seção (o laboratório, o acervo…), com uma amostra visual quando houver fotos. */
function Vitrine({ s }: { s: SecaoBib }) {
  const amostra = useLiveQuery(async () => {
    const vivos = <T extends { excluido?: 0 | 1 }>(xs: T[]) => xs.filter((x) => !x.excluido)
    if (s.slug === 'materiais') return vivos(await db.materiais.orderBy('nome').toArray()).filter((m) => m.fotos?.[0]).slice(0, 12).map((m) => ({ id: m.id, to: `/materiais/${m.id}`, t: m.nome, foto: m.fotos[0] as string | undefined, el: undefined as React.ReactNode }))
    return []
  }, [s.slug], [])
  if (!s.atalhos.length && !amostra.length) return null
  return (
    <section className="bib-vitrine">
      {s.atalhos.length > 0 && <div className="bib-atalhos">
        {s.atalhos.map((a) => <Link key={a.to} to={a.to} className="bib-atalho"><span className="t">{a.nome}</span><span className="s">{a.desc}</span><ArrowUpRight size={16} strokeWidth={1.4} /></Link>)}
      </div>}
      {amostra.length > 0 && <div className="trilho" style={{ marginTop: 14 }}>
        {amostra.map((p) => <Link key={p.id} to={p.to} className="peca-mini"><span className="ph">{p.foto ? <Foto id={p.foto} /> : p.el}</span><span className="t">{p.t}</span></Link>)}
      </div>}
    </section>
  )
}

export default function SecaoBiblioteca({ slug: slugFixo }: { slug?: string }) {
  const p = useParams()
  const s = secaoPorSlug(slugFixo ?? p.slug)!
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<string>()
  const [fav, setFav] = useState(false)
  // anotações soltas primeiro (mais recentes no topo); depois os capítulos de manual, na ordem do livro
  const itens = useLiveQuery(async () => (await db.conteudos.orderBy('atualizadoEm').reverse().toArray()).filter((x) => !x.excluido && secaoDaCategoria(x.categoria).slug === s.slug)
    .sort((a, b) => (a.ordem ?? -1) - (b.ordem ?? -1)), [s.slug])
  const cats = useMemo(() => { const m = new Map<string, number>(); (itens ?? []).forEach((c) => m.set(c.categoria, (m.get(c.categoria) ?? 0) + 1)); const ordem = (c: string) => { const i = s.cats.indexOf(c); return i < 0 ? 99 : i }; return [...m.entries()].sort((a, b) => ordem(a[0]) - ordem(b[0])) }, [itens, s.cats])
  const lista = useMemo(() => (itens ?? []).filter((c) => (!cat || c.categoria === cat) && (!fav || c.favorito) &&
    (!q || textoBusca(c.titulo, c.autor, c.tags, semHtml(c.corpo), c.url).includes(normaliza(q)))), [itens, q, cat, fav])
  const catNova = cat ?? s.cats[0]
  // seções com temas (Técnicas): em "Tudo", sem busca, a lista vem em grupos por tema
  const agrupar = !!s.temas && !cat && !q && !fav && cats.length > 1
  const item = (c: Conteudo) => { const I = ICONE[c.formato] ?? BookOpen; return (
    <Link key={c.id} to={`/biblioteca/${c.id}`}>
      <MiniConteudo fotos={c.fotos} corpo={c.corpo} I={I} />
      <div><div className="t">{c.titulo}</div><div className="s">{[agrupar ? '' : s.temas?.[c.categoria] ?? c.categoria, c.autor].filter(Boolean).join(' · ')}</div>
        {c.corpo && <div className="s" style={{ marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{semHtml(c.corpo.replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/g, ' ')).slice(0, 220)}</div>}</div>
      <div className="r">{c.favorito ? <Heart size={13} fill="currentColor" /> : c.arquivos.length ? `${c.arquivos.length} arq.` : ''}</div>
    </Link>) }

  return (
    <div className="page bib">
      <HeroSecao s={s} />
      <AvisoSecao s={s} style={{ marginTop: 16 }} />
      <Vitrine s={s} />
      <div className="secao-head" style={{ marginTop: 28 }}>
        <h2>Estudos e anotações</h2>
        <Link to={`/biblioteca/novo?categoria=${encodeURIComponent(catNova)}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><Plus size={14} />Novo</Link>
      </div>
      {(itens?.length ?? 0) > 4 && <div className="toolbar" style={{ marginTop: 4 }}>
        <div className="search"><Search size={16} /><input className="input" placeholder={`Buscar em ${s.nome.toLowerCase()}`} value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <button className={'chip' + (fav ? ' on' : '')} onClick={() => setFav(!fav)}><Heart size={13} />Favoritos</button>
      </div>}
      {cats.length > 1 && <div className="chips" style={{ marginBottom: 12 }}>
        <button className={'chip' + (!cat ? ' on' : '')} onClick={() => setCat(undefined)}>Tudo</button>
        {cats.map(([c, n]) => <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => setCat(cat === c ? undefined : c)}>{s.temas?.[c] ?? c}<span style={{ opacity: .6 }}>{n}</span></button>)}
      </div>}
      {agrupar ? cats.map(([c, n]) => (
        <section key={c} className="grupo-tema">
          <div className="secao-head grupo-tema-head"><h3>{s.temas?.[c] ?? c}</h3><span className="faint">{n} {n === 1 ? 'guia' : 'guias'}</span></div>
          <div className="lista">{lista.filter((x) => x.categoria === c).map(item)}</div>
        </section>
      )) : <div className="lista">
        {lista.map(item)}
        {itens && lista.length === 0 && <div className="empty"><span className="serif">Nada por aqui ainda.</span><span>Guarde textos, links, livros, vídeos e PDFs sobre {s.nome.toLowerCase()}.</span></div>}
      </div>}
    </div>
  )
}

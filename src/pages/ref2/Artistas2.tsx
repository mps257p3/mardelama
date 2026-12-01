import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { ExternalLink, Heart, RefreshCw, Search, Shuffle, Sparkles, X } from 'lucide-react'
import { db, type Artista, type Obra, type Referencia } from '../../db/schema'
import { useAjuste, definirAjuste } from '../../db/settings'
import type { ItemDescoberta } from '../../lib/fontes'
import { buscarLote, chaveAutor, citaArtista, nomesDoEstudo, type Pedido } from '../../lib/curadoria'
import { CATEGORIAS, lerConfig2, lerPerfil2, nomeDaFonte, perfilDeBusca } from '../../lib/ref2'
import { passaNoSentido } from '../../lib/relevancia2'
import { normaliza } from '../../lib/filtros'
import { artistasNaMesmaLinha } from '../../lib/iaRepertorio'
import { Voltar } from '../../ui/Voltar'
import { ImgObra } from '../bib/art/ImgObra'
import { obraDeCapa } from '../bib/art/Artistas'
import { PesquisaIA } from '../bib/art/PesquisaIA'
import { cruzarPendentes } from '../../lib/cruzarMural'
import { VisorObras } from '../bib/art/VisorObras'
import { ImgRef, temImagem } from '../ref/ImgRef'
import { VisorRefs } from '../ref/VisorRefs'
import { Mural2, useAcoes2, Visor2 } from './Feed2'
import { BASE2 } from './Topo2'

const vivos = <T extends { excluido?: 0 | 1 }>(xs: T[]) => xs.filter((x) => !x.excluido)
const FONTES_CONFIAVEIS = [...CATEGORIAS.museus.fontes, ...CATEGORIAS.contemporaneos.fontes, ...CATEGORIAS.revistas.fontes]

/**
 * Autoria de um resultado externo, conferida antes de atribuir a obra ao artista:
 * "fonte" = o campo de autor da própria fonte traz o nome; "citado" = só o título/endereço cita (pode ser matéria sobre ele).
 * O resto (homônimos, nome que é palavra comum) fica de fora.
 */
export function autoriaDe(x: ItemDescoberta, nome: string): 'fonte' | 'citado' | undefined {
  if (x.autor && citaArtista({ titulo: '', autor: x.autor, termos: [], link: '' }, nome)) return 'fonte'
  if (citaArtista(x, nome) && passaNoSentido(x)) return 'citado'
  return undefined
}

/* ---------------- modo Artistas do Descobrir ---------------- */
export function ArtistasModo({ rodada, onOcupado }: { rodada: number; onOcupado: (b: boolean) => void }) {
  const sub = useAjuste<'seus' | 'obras' | 'novos'>('ref2.artistas.sub', 'seus')
  return <>
    <div className="seg ref2-sub">
      <button className={sub === 'seus' ? 'on' : ''} onClick={() => definirAjuste('ref2.artistas.sub', 'seus')}>Seus artistas</button>
      <button className={sub === 'obras' ? 'on' : ''} onClick={() => definirAjuste('ref2.artistas.sub', 'obras')}>Obras</button>
      <button className={sub === 'novos' ? 'on' : ''} onClick={() => definirAjuste('ref2.artistas.sub', 'novos')}>Novos artistas</button>
    </div>
    {sub === 'seus' ? <SeusArtistas /> : sub === 'obras' ? <ObrasDosEstudos /> : <NovosArtistas rodada={rodada} onOcupado={onOcupado} />}
  </>
}

/** Os registros da Biblioteca, em cards: obra representativa, nome, linguagem. Só dados locais. */
function SeusArtistas() {
  const [q, setQ] = useState('')
  const d = useLiveQuery(async () => ({ artistas: vivos(await db.artistas.toArray()), obras: vivos(await db.obras.toArray()) }), [])
  if (!d) return null
  const nq = normaliza(q.trim())
  const lista = d.artistas.filter((a) => !nq || normaliza([a.nome, a.linguagem, a.especialidade, a.pais.join(' ')].join(' ')).includes(nq))
    .sort((a, b) => Number(!!b.favorito) - Number(!!a.favorito) || a.nome.localeCompare(b.nome, 'pt-BR'))
  return <>
    {d.artistas.length > 8 && <div className="busca-c ref2-busca-art"><Search size={16} /><input className="input" placeholder="Buscar nos seus artistas..." value={q} onChange={(e) => setQ(e.target.value)} />{q && <button className="limpar-busca" aria-label="Limpar" onClick={() => setQ('')}><X size={15} /></button>}</div>}
    {lista.length === 0 ? <div className="empty"><span className="serif">{q ? 'Nenhum artista com esse nome.' : 'Nenhum artista na Biblioteca ainda.'}</span><Link className="btn sm" to="/biblioteca/artistas">Abrir a Biblioteca</Link></div>
      : <div className="colecoes ref2-artistas">{lista.map((a) => <CardArtista2 key={a.id} a={a} capa={obraDeCapa(a, d.obras)} />)}</div>}
  </>
}
function CardArtista2({ a, capa }: { a: Artista; capa?: Obra }) {
  return <Link to={`${BASE2}/artistas/${a.id}`} className="art-card ref2-art-card">
    <span className="ph"><ImgObra o={capa} alt={capa?.titulo ?? a.nome} /></span>
    <span className="txt"><span className="nome">{a.nome}{a.favorito ? <Heart size={12} fill="currentColor" className="fav" aria-label="Favorito" /> : null}</span>
      {(a.linguagem || a.especialidade) && <span className="ling">{a.linguagem ?? a.especialidade}</span>}</span>
  </Link>
}

/* ---------------- Obras: mural com as obras de todos os estudos, com o nome de cada artista ---------------- */
const POR_PAGINA = 60
function embaralhar<T>(xs: T[], semente: number) {
  let x = semente || 1
  const r = () => { x = (x * 16807) % 2147483647; return x / 2147483647 }
  const out = [...xs]
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]] }
  return out
}
function ObrasDosEstudos() {
  const [q, setQ] = useState('')
  const [artistaId, setArtistaId] = useState('')
  const ordem = useAjuste<'misturadas' | 'artista'>('ref2.obras.ordem', 'misturadas')
  const [semente, setSemente] = useState(() => Math.floor(Math.random() * 1e9))
  const filtroK = [q, artistaId, ordem].join('|')
  const [pag, setPag] = useState({ k: filtroK, n: POR_PAGINA })
  const n = pag.k === filtroK ? pag.n : POR_PAGINA   // trocar o filtro volta para a primeira página
  const [visor, setVisor] = useState<number>()
  const [cruzando, setCruzando] = useState(false)
  // cruzamento com os estudos: artista novo (ou com menos de 20 obras e ainda não cruzado) ganha obras de museus e acervos
  useEffect(() => { let vivo = true; setCruzando(true); cruzarPendentes().finally(() => { if (vivo) setCruzando(false) }); return () => { vivo = false } }, [])
  const d = useLiveQuery(async () => {
    const artistas = new Map(vivos(await db.artistas.toArray()).map((a) => [a.id, a]))
    const obras = vivos(await db.obras.toArray()).filter((o) => (o.arquivo || o.imagem) && artistas.has(o.artistaId))
    return { artistas, obras }
  }, [])
  const lista = useMemo(() => {
    if (!d) return []
    const nq = normaliza(q.trim())
    const xs = d.obras.filter((o) => {
      if (artistaId && o.artistaId !== artistaId) return false
      if (!nq) return true
      const a = d.artistas.get(o.artistaId)!
      return normaliza([a.nome, a.pais.join(' '), a.tecnicas.join(' '), a.esteticas.join(' '), a.materiais.join(' '), o.titulo, o.serie, o.materiais, o.tecnica, o.esmaltacao].filter(Boolean).join(' ')).includes(nq)
    })
    if (ordem === 'artista') return xs.sort((a, b) => d.artistas.get(a.artistaId)!.nome.localeCompare(d.artistas.get(b.artistaId)!.nome, 'pt-BR'))
    return embaralhar(xs.sort((a, b) => a.id.localeCompare(b.id)), semente)
  }, [d, q, artistaId, ordem, semente])
  if (!d) return null
  const nomes = [...d.artistas.values()].filter((a) => d.obras.some((o) => o.artistaId === a.id)).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  const nArt = new Set(lista.map((o) => o.artistaId)).size
  return <>
    <div className="busca-c ref2-busca-art"><Search size={16} /><input className="input" placeholder="Artista, técnica, estética, país..." value={q} onChange={(e) => setQ(e.target.value)} />{q && <button className="limpar-busca" aria-label="Limpar" onClick={() => setQ('')}><X size={15} /></button>}</div>
    <div className="ref2-obras-ctl">
      <select className="input" value={artistaId} onChange={(e) => setArtistaId(e.target.value)} aria-label="Filtrar por artista">
        <option value="">Todos os artistas</option>
        {nomes.map((a) => <option key={a.id} value={a.id}>{a.nome}</option>)}
      </select>
      <div className="seg">
        <button className={ordem === 'misturadas' ? 'on' : ''} onClick={() => ordem === 'misturadas' ? setSemente((s) => s + 7919) : definirAjuste('ref2.obras.ordem', 'misturadas')}><Shuffle size={13} />Misturadas</button>
        <button className={ordem === 'artista' ? 'on' : ''} onClick={() => definirAjuste('ref2.obras.ordem', 'artista')}>Por artista</button>
      </div>
    </div>
    <p className="faint ref2-obras-conta">{lista.length} {lista.length === 1 ? 'obra' : 'obras'} de {nArt} {nArt === 1 ? 'artista' : 'artistas'}{cruzando ? ' · buscando obras de artistas novos…' : ''}</p>
    {lista.length === 0 ? <div className="empty"><span className="serif">Nenhuma obra com esse filtro.</span></div>
      : <div className="ref2-obras-estudos">{lista.slice(0, n).map((o, i) => {
        const a = d.artistas.get(o.artistaId)!
        return <figure key={o.id} className="ref2-obra-est">
          <button className="ph" onClick={() => setVisor(i)} aria-label={o.titulo ?? a.nome}><ImgObra o={o} alt={o.titulo ?? a.nome} /></button>
          <figcaption>
            <Link to={`${BASE2}/artistas/${a.id}`} className="nome">{a.nome}</Link>
            {o.titulo && <span className="tit">{o.titulo}{o.ano ? `, ${o.ano}` : ''}</span>}
          </figcaption>
        </figure>
      })}</div>}
    {lista.length > n && <div style={{ textAlign: 'center', margin: '8px 0 24px' }}><button className="btn sm ghost" onClick={() => setPag({ k: filtroK, n: n + POR_PAGINA })}>Mostrar mais ({lista.length - n})</button></div>}
    {visor != null && <VisorObras obras={lista} inicio={visor} artistas={d.artistas} onClose={() => setVisor(undefined)} />}
  </>
}

/* ---------------- Novos artistas: só com obra real e fonte verificável ---------------- */
interface Sugestao { nome: string; item: ItemDescoberta; motivo: string; vezes: number }
let novosCache: { quando: number; xs: Sugestao[] } | undefined
const GENERICO = /^(unknown|anonymous|anonimo|anônimo|desconhecido|unidentified|not recorded|various|attributed|after|workshop|manufactory|factory|made by|pin)\b/i

function NovosArtistas({ rodada, onOcupado }: { rodada: number; onOcupado: (b: boolean) => void }) {
  const [xs, setXs] = useState<Sugestao[] | undefined>(novosCache?.xs)
  const [pesquisar, setPesquisar] = useState<string>()
  const [visor, setVisor] = useState<number>()
  const ultima = useRef(-1)
  useEffect(() => {
    if (ultima.current === rodada) return
    const forcar = ultima.current >= 0
    ultima.current = rodada
    if (!forcar && novosCache && Date.now() - novosCache.quando < 30 * 60000) return
    let vivo = true
    onOcupado(true)
    montarSugestoes().then((r) => { if (vivo) { novosCache = { quando: Date.now(), xs: r }; setXs(r) } }).finally(() => onOcupado(false))
    return () => { vivo = false; onOcupado(false) }
  }, [rodada, onOcupado])
  if (!xs) return <p className="faint ref2-carregando">Procurando artistas com obra verificável…</p>
  if (!xs.length) return <div className="empty"><span className="serif">Nenhuma sugestão confiável agora.</span><span>As sugestões vêm de obras que você curtiu ou salvou e de artistas na linha dos seus estudos, sempre com uma obra real e a fonte. Curta e salve mais obras no Descobrir para aparecerem novos nomes.</span></div>
  return <>
    <div className="ref2-novos-art">{xs.map((s, i) => <div key={s.nome} className="ref2-novo-art">
      <button className="ph" onClick={() => setVisor(i)} aria-label={s.item.titulo}><img src={s.item.imagem} alt={s.item.titulo} loading="lazy" referrerPolicy="no-referrer" /></button>
      <div className="txt">
        <span className="nome">{s.nome}</span>
        <span className="faint">{s.motivo}</span>
        <span className="faint fonte">Obra: “{s.item.titulo}” · {nomeDaFonte(s.item)}{s.item.link && <> · <a href={s.item.link} target="_blank" rel="noreferrer">ver na fonte <ExternalLink size={11} /></a></>}</span>
        <button className="btn sm ghost" onClick={() => setPesquisar(s.nome)}><Sparkles size={13} />Adicionar à Biblioteca</button>
      </div>
    </div>)}</div>
    {visor != null && <VisorItem itens={xs.map((s) => s.item)} inicio={visor} onClose={() => setVisor(undefined)} />}
    {pesquisar && <PesquisaIA nomeInicial={pesquisar} onClose={() => setPesquisar(undefined)} />}
  </>
}
function VisorItem({ itens, inicio, onClose }: { itens: ItemDescoberta[]; inicio: number; onClose: () => void }) {
  const [, setXs] = useState(itens)
  const { agir, abriu, curtidos, salvos, extras } = useAcoes2(setXs, () => undefined)
  return <><Visor2 itens={itens} inicio={inicio} curtidos={curtidos} salvos={salvos} onClose={onClose} onAgir={agir} onVer={abriu} />{extras}</>
}

/**
 * 1) Autores de obras que você curtiu ou salvou (Descobrir) e que não estão na Biblioteca: a obra é a própria curtida.
 * 2) Artistas "na mesma linha" dos seus estudos (IA, já guardados): só entram se uma fonte confiável trouxer obra com autoria conferida.
 */
async function montarSugestoes(): Promise<Sugestao[]> {
  const [perfil, conf, artistas] = await Promise.all([lerPerfil2(), lerConfig2(), db.artistas.toArray()])
  const naBib = new Set(vivos(artistas).flatMap((a) => [a.nome, a.nomeOriginal].filter(Boolean).map((n) => chaveAutor(n!) ?? '')))
  const conta = new Map<string, Sugestao>()
  for (const x of [...(perfil.salvosItens ?? []), ...(perfil.curtidasItens ?? [])].reverse()) {
    const nome = x.autor?.split(/[;|]/)[0].replace(/\s*\(.*$/, '').trim()
    if (!nome || nome.length < 3 || GENERICO.test(nome)) continue
    const k = chaveAutor(nome) ?? ''
    if (!k || naBib.has(k)) continue
    const s = conta.get(k) ?? { nome, item: x, motivo: '', vezes: 0 }
    s.vezes++; conta.set(k, s)
  }
  const out = [...conta.values()].map((s) => ({ ...s, motivo: `Você curtiu ou salvou ${s.vezes} ${s.vezes === 1 ? 'obra' : 'obras'} deste artista.` })).sort((a, b) => b.vezes - a.vezes).slice(0, 12)
  // afinidade pelos estudos (cache da IA; não chama a IA de novo aqui)
  const afins = (await artistasNaMesmaLinha(false).catch(() => [])).filter((a) => !naBib.has(chaveAutor(a.nome) ?? '') && !conta.has(chaveAutor(a.nome) ?? '')).slice(0, 6)
  if (afins.length) {
    const pedidos: Pedido[] = afins.map((a) => ({ q: a.consulta || a.nome, nome: a.nome, tipo: 'busca', fontes: FONTES_CONFIAVEIS, motivo: a.porque }))
    const { itens } = await buscarLote(perfilDeBusca(perfil, conf), pedidos, new Set(), 4)
    for (const a of afins) {
      const x = itens.find((i) => autoriaDe(i, a.nome) === 'fonte')
      if (x) out.push({ nome: a.nome, item: x, vezes: 0, motivo: `Na linha de ${a.perto_de}: ${a.porque}` })
    }
  }
  return out
}

/* ---------------- página do artista em Referências 2 ---------------- */
const externasCache = new Map<string, { quando: number; xs: ItemDescoberta[] }>()

export default function Artista2() {
  const { id = '' } = useParams()
  const d = useLiveQuery(async () => {
    const a = await db.artistas.get(id)
    if (!a || a.excluido) return { a: undefined }
    const [obras, refs, rel] = await Promise.all([db.obras.where('artistaId').equals(id).toArray(), db.referencias.toArray(), db.artistas.bulkGet(a.relacionados ?? [])])
    const meus = vivos(refs).filter((r) => citaArtista({ titulo: r.titulo, autor: r.autor, termos: r.tags, link: r.url ?? "" }, a.nome))
    const todasObras = vivos(await db.obras.toArray())
    return { a, obras: vivos(obras), meus, rel: (rel.filter(Boolean) as Artista[]).filter((x) => !x.excluido), todasObras }
  }, [id])
  const [visorRef, setVisorRef] = useState<number>()
  if (!d) return <div className="page ref2" />
  if (!d.a) return <div className="page ref2"><Voltar to={`${BASE2}/descobrir`}>Artistas</Voltar><div className="empty"><span className="serif">Artista não encontrado.</span></div></div>
  const a = d.a
  const capa = obraDeCapa(a, d.obras)
  const bio = (a.bio ?? '').split(/\n\s*\n/)[0]
  const fontes = [...(a.site ? [{ titulo: 'Site oficial', url: a.site }] : []), ...(a.instagram ? [{ titulo: 'Instagram', url: a.instagram.startsWith('http') ? a.instagram : `https://instagram.com/${a.instagram.replace(/^@/, '')}` }] : []), ...a.fontes, ...a.publicacoes].filter((f) => f.url).slice(0, 12)
  const comImg = d.obras.filter((o) => o.arquivo || o.imagem)
  return <div className="page ref2 ref2-artista">
    <Voltar to={`${BASE2}/descobrir`}>Artistas</Voltar>
    <div className="pag-head"><h1 className="pag-titulo">{a.nome}</h1></div>
    <p className="faint ref2-art-meta">{[a.pais.join(' / '), a.especialidade].filter(Boolean).join(' · ')}</p>
    {capa && <figure className="destaque esm-capa ref2-tema-banner"><ImgObra o={capa} alt={capa.titulo ?? a.nome} /></figure>}
    {a.linguagem && <p className="ref2-art-ling">{a.linguagem}</p>}
    {bio && <p className="ref2-art-bio">{bio}</p>}
    <Link className="link-arrow" to={`/biblioteca/artistas/${a.id}`}>Estudo completo na Biblioteca</Link>

    {comImg.length > 0 && <><p className="ref2-secao-t">Obras na Biblioteca · {comImg.length}</p>
      <div className="ref2-tema-acervo">{comImg.slice(0, 30).map((o) => <Link key={o.id} to={`/biblioteca/artistas/${a.id}`} className="ref2-obra"><ImgObra o={o} alt={o.titulo ?? a.nome} /></Link>)}</div></>}
    {d.meus.length > 0 && <><p className="ref2-secao-t">No seu acervo · {d.meus.length}</p>
      <div className="ref2-tema-acervo">{d.meus.slice(0, 60).map((r: Referencia, i: number) => <button key={r.id} onClick={() => setVisorRef(i)} aria-label={r.titulo}>{temImagem(r) ? <ImgRef r={r} /> : <span className="tile-sem">{r.titulo}</span>}</button>)}</div></>}
    <ExternasDoArtista a={a} />
    {fontes.length > 0 && <><p className="ref2-secao-t">Fontes originais</p>
      <ul className="ref2-fontes-art">{fontes.map((f, i) => <li key={i}><a href={f.url} target="_blank" rel="noreferrer">{f.titulo}<ExternalLink size={11} /></a></li>)}</ul></>}
    {d.rel.length > 0 && <><p className="ref2-secao-t">Artistas relacionados</p>
      <div className="colecoes ref2-artistas">{d.rel.map((x) => <CardArtista2 key={x.id} a={x} capa={obraDeCapa(x, d.todasObras)} />)}</div></>}
    {visorRef != null && <VisorRefs lista={d.meus} inicio={visorRef} onClose={() => setVisorRef(undefined)} base={BASE2} />}
  </div>
}

/** Novas referências externas: só fontes confiáveis, só com autoria conferida (ou citação explícita, rotulada como tal). */
function ExternasDoArtista({ a }: { a: Artista }) {
  const c = externasCache.get(a.id)
  const [xs, setXs] = useState<ItemDescoberta[] | undefined>(c && Date.now() - c.quando < 30 * 60000 ? c.xs : undefined)
  const [buscando, setBuscando] = useState(false)
  const [visor, setVisor] = useState<number>()
  const guardados = useLiveQuery(async () => new Set((await db.referencias.toArray()).filter((r) => !r.excluido).flatMap((r) => [r.origem?.startsWith('descobrir:') ? r.origem.slice(10) : '', r.imagemExterna ?? ''])), [], new Set<string>())
  async function buscar() {
    setBuscando(true)
    try {
      const [perfil, conf] = await Promise.all([lerPerfil2(), lerConfig2()])
      const nomes = nomesDoEstudo(a.nome)
      const pedidos: Pedido[] = nomes.flatMap((n) => [{ q: n, nome: a.nome, tipo: 'busca' as const, fontes: [...FONTES_CONFIAVEIS].sort(() => Math.random() - .5), motivo: `Busca por ${n}` }, { q: `${n} ceramic`, nome: a.nome, tipo: 'busca' as const, fontes: [...CATEGORIAS.revistas.fontes, ...CATEGORIAS.contemporaneos.fontes], motivo: `Busca por ${n}` }])
      const { itens } = await buscarLote(perfilDeBusca(perfil, conf), pedidos, new Set(), 8)
      const ok = itens.map((x) => ({ x, au: autoriaDe(x, a.nome) })).filter((y) => y.au)
        .map(({ x, au }) => ({ ...x, motivo: au === 'fonte' ? `Autoria informada pela fonte: ${x.autor}` : 'A fonte cita o artista; autoria da imagem não confirmada' }))
      externasCache.set(a.id, { quando: Date.now(), xs: ok }); setXs(ok)
    } finally { setBuscando(false) }
  }
  useEffect(() => { if (!xs) buscar() }, [a.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const novos = useMemo(() => (xs ?? []).filter((x) => !guardados.has(x.id) && !guardados.has(x.imagemGrande)), [xs, guardados])
  const [, setLista] = useState<ItemDescoberta[]>([])
  const { agir, abriu, curtidos, salvos, extras } = useAcoes2(setLista, () => undefined)
  return <>
    <div className="ref2-red-head"><p className="ref2-secao-t" style={{ margin: '18px 0 10px' }}>Novas referências externas{xs ? ` · ${novos.length}` : ''}</p>
      <button className="iconbtn" aria-label="Buscar de novo" disabled={buscando} onClick={buscar}><RefreshCw size={16} className={buscando ? 'gira' : ''} /></button></div>
    {!xs ? <p className="faint ref2-carregando">Procurando em museus, acervos e revistas…</p>
      : novos.length === 0 ? <p className="faint" style={{ fontSize: 13 }}>Nenhuma obra nova com autoria conferida nas fontes confiáveis. Resultados que só tinham o nome, sem confirmação, ficaram de fora.</p>
      : <Mural2 itens={novos} salvos={salvos} curtidos={curtidos} ocultadas={false} onAbrir={(i) => { setVisor(i); abriu(novos[i]) }} onAgir={agir} />}
    {visor != null && novos[visor] && <Visor2 itens={novos} inicio={visor} curtidos={curtidos} salvos={salvos} onClose={() => setVisor(undefined)} onAgir={agir} onVer={abriu} />}
    {extras}
  </>
}

import { LinkSegurar } from '../../ui/Segurar'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowDown, ArrowUp, ArrowUpDown, FolderPlus, ImagePlus, LayoutGrid, List, NotebookPen, Plus, Search, SlidersHorizontal, Sparkles, Shapes, X } from 'lucide-react'
import { db, type Peca, type Referencia, type Serie } from '../../db/schema'
import { vivos } from '../../lib/artistas'
import { salvarArquivo } from '../../db/files'
import { Foto } from '../../ui/form'
import { Menu } from '../../ui/Menu'
import { Sheet } from '../../ui/Sheet'
import { estiloRecorte } from '../../ui/Recorte'
import { ImgRef, temImagem } from '../ref/ImgRef'
import { ArtistasParecidos } from './ArtistasParecidos'
import { NovaObra } from './NovaObra'
import { useRefsDasPecas } from './refsObra'
import { CartaoPeca, NOME_TIPO, normPeca, normSerie, novaPeca, novaSerie, seriesDa, tituloDe } from './comum'

const ABAS = [
  { id: 'tudo', nome: 'Tudo' },
  { id: 'obras', nome: 'Obras' },
  { id: 'series', nome: 'Séries' },
  { id: 'estudos', nome: 'Estudos' },
  { id: 'fragmentos', nome: 'Fragmentos' },
] as const
type Aba = (typeof ABAS)[number]['id']
const ABAS_ANTIGAS: Record<string, Aba> = { processo: 'tudo', prontas: 'obras', diario: 'tudo' }

type Ordem = 'atualizado' | 'criado' | 'alfa' | 'manual'
const ORDENS: { v: Ordem; l: string }[] = [
  { v: 'atualizado', l: 'Atualizadas por último' },
  { v: 'criado', l: 'Data de criação' },
  { v: 'alfa', l: 'Ordem alfabética' },
  { v: 'manual', l: 'Organização manual' },
]
const lerPref = <T extends string>(k: string, padrao: T, validos: readonly T[]): T => { try { const v = localStorage.getItem('obras.' + k) as T; return validos.includes(v) ? v : padrao } catch { return padrao } }
const gravarPref = (k: string, v: string) => { try { localStorage.setItem('obras.' + k, v) } catch { /* sem armazenamento */ } }

const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const MATERIAIS: (keyof Peca)[] = ['argila', 'esmaltes', 'engobes', 'pigmentos', 'outrosMateriais', 'superficie']
const textoDaPeca = (p: Peca, series: Map<string, Serie>) => semAcento([
  p.titulo, p.descricao, p.ano, p.tecnica, p.dimensoes, p.queima, p.atmosfera, p.cones, p.obsTecnicas, ...MATERIAIS.map((k) => p[k] as string | undefined),
  ...p.tags, ...p.observacoes.map((o) => o.texto), ...(p.trajetoria ?? []).map((a) => [a.tipo, a.titulo, a.local, a.texto].join(' ')),
  ...(p.camposExtras ?? []).map((c) => c.rotulo + ' ' + c.valor), ...seriesDa(p).map((id) => series.get(id)?.nome),
].filter(Boolean).join(' '))

/** Lista curta de valores separados (vírgula, "e", ponto e vírgula) de um campo livre, para os filtros. */
const valores = (s?: string) => (s ?? '').split(/[;,]| e /).map((x) => x.trim()).filter((x) => x && x.length < 40)

interface Filtros { materiais: string[]; tecnicas: string[]; tags: string[]; series: string[]; anos: string[] }
const SEM_FILTRO: Filtros = { materiais: [], tecnicas: [], tags: [], series: [], anos: [] }

/** Minhas obras: o acervo vivo do ateliê — obras, séries, estudos e fragmentos, sem etapas nem contagens. */
export default function MinhasObras() {
  const nav = useNavigate()
  const [sp, setSp] = useSearchParams()
  const bruta = sp.get('aba') ?? 'tudo'
  const aba = (ABAS.some((a) => a.id === bruta) ? bruta : ABAS_ANTIGAS[bruta] ?? 'tudo') as Aba
  const pecas = useLiveQuery(async () => vivos(await db.entrada.toArray()).map(normPeca), [], undefined)
  const seriesLista = useLiveQuery(async () => vivos(await db.projetos.toArray()).map(normSerie), [], [] as Serie[])
  const porSerie = useMemo(() => new Map(seriesLista.map((s) => [s.id, s])), [seriesLista])
  const [vista, setVista] = useState<'grade' | 'lista'>(() => lerPref('vista', 'grade', ['grade', 'lista']))
  const [ordem, setOrdem] = useState<Ordem>(() => lerPref('ordem', 'atualizado', ['atualizado', 'criado', 'alfa', 'manual']))
  const [buscando, setBuscando] = useState(false)
  const [q, setQ] = useState('')
  const [filtros, setFiltros] = useState<Filtros>(SEM_FILTRO)
  const [verFiltros, setVerFiltros] = useState(false)
  const [fragmento, setFragmento] = useState(false)
  const [obraNova, setObraNova] = useState(false)
  const [criando, setCriando] = useState(false)
  useEffect(() => gravarPref('vista', vista), [vista])
  useEffect(() => gravarPref('ordem', ordem), [ordem])

  const ordenar = <T extends { criadoEm: number; atualizadoEm: number; ordem?: number }>(xs: T[], nome: (x: T) => string) => [...xs].sort((a, b) =>
    ordem === 'alfa' ? nome(a).localeCompare(nome(b), 'pt-BR') :
    ordem === 'criado' ? b.criadoEm - a.criadoEm :
    ordem === 'manual' ? (a.ordem ?? Infinity) - (b.ordem ?? Infinity) || b.criadoEm - a.criadoEm :
    b.atualizadoEm - a.atualizadoEm)

  const termo = semAcento(q.trim())
  const lista = useMemo(() => {
    const xs = (pecas ?? []).filter((p) => !termo || textoDaPeca(p, porSerie).includes(termo))
    return ordenar(xs, (p) => tituloDe(p))
  }, [pecas, termo, porSerie, ordem]) // eslint-disable-line react-hooks/exhaustive-deps
  const series = useMemo(() => ordenar(seriesLista.filter((s) => !termo || semAcento([s.nome, s.intencao, s.descricao, ...s.tags].join(' ')).includes(termo)), (s) => s.nome || 'Série sem nome'),
    [seriesLista, termo, ordem]) // eslint-disable-line react-hooks/exhaustive-deps

  const obrasTodas = lista.filter((p) => p.tipo === 'obra')
  const ativos = Object.values(filtros).some((v) => v.length)
  const obras = !ativos || aba !== 'obras' ? obrasTodas : obrasTodas.filter((p) =>
    (!filtros.materiais.length || filtros.materiais.some((m) => MATERIAIS.some((k) => valores(p[k] as string).includes(m)))) &&
    (!filtros.tecnicas.length || filtros.tecnicas.some((t) => valores(p.tecnica).includes(t))) &&
    (!filtros.tags.length || filtros.tags.some((t) => p.tags.includes(t))) &&
    (!filtros.series.length || filtros.series.some((s) => seriesDa(p).includes(s))) &&
    (!filtros.anos.length || filtros.anos.includes(p.ano ?? '')))
  const emCriacao = obras.filter((p) => p.emCriacao)
  const refsDe = useRefsDasPecas(emCriacao.map((p) => p.id))
  const estudos = lista.filter((p) => p.tipo === 'estudo')
  const fragmentos = lista.filter((p) => p.tipo === 'fragmento')

  async function criar(f: () => Promise<string>, to: (id: string) => string) {
    if (criando) return
    setCriando(true)
    try { nav(to(await f())) } finally { setCriando(false) }
  }
  const novaObra = () => setObraNova(true)
  const novoEstudo = () => criar(() => novaPeca({ tipo: 'estudo' }), (id) => `/obras/peca/${id}?novo=1`)
  const novaSer = () => criar(() => novaSerie(), (id) => `/obras/serie/${id}?novo=1`)

  // vindo do "Adicionar" rápido (segurar o botão central): já abre a janela da obra nova
  const pediu = useRef(false)
  useEffect(() => {
    if (sp.get('nova') !== 'peca' || pediu.current) return
    pediu.current = true
    setSp({}, { replace: true })
    setObraNova(true)
  }, [sp, setSp])

  /** Organização manual: troca a peça de lugar com a vizinha e regrava a ordem do grupo. */
  async function mover(xs: { id: string }[], i: number, d: -1 | 1, tabela: 'entrada' | 'projetos') {
    const j = i + d; if (j < 0 || j >= xs.length) return
    const ids = xs.map((x) => x.id); [ids[i], ids[j]] = [ids[j], ids[i]]
    const t = Date.now()
    await db.transaction('rw', db.table(tabela), async () => { for (const [k, id] of ids.entries()) await db.table(tabela).update(id, { ordem: k, atualizadoEm: t }) })
  }

  if (!pecas) return null
  const manual = ordem === 'manual' && vista === 'lista'
  const grade = (xs: Peca[], classe = 'obras-mural') => vista === 'lista'
    ? <div className="mo-lista">{xs.map((p, i) => (
      <div key={p.id} className="mo-linha">
        <Link to={`/obras/peca/${p.id}`} className="mo-linha-l">
          <span className="mini">{p.fotos[0] ? <Foto id={p.fotos[0]} tam="p" /> : null}</span>
          <span><span className="t">{p.tipo === 'fragmento' && !p.titulo?.trim() ? (p.descricao ?? p.observacoes[0]?.texto ?? 'Fragmento').slice(0, 60) : tituloDe(p)}</span>
            <span className="s">{[NOME_TIPO[p.tipo], p.ano, seriesDa(p).map((id) => porSerie.get(id)?.nome).filter(Boolean).join(', ')].filter(Boolean).join(' · ')}</span></span>
        </Link>
        {manual && <span className="mo-mover"><button className="iconbtn" aria-label="Subir" disabled={!i} onClick={() => mover(xs, i, -1, 'entrada')}><ArrowUp size={15} /></button><button className="iconbtn" aria-label="Descer" disabled={i === xs.length - 1} onClick={() => mover(xs, i, 1, 'entrada')}><ArrowDown size={15} /></button></span>}
      </div>
    ))}</div>
    : <div className={classe}>{xs.map((p) => <LinkSegurar key={p.id} to={`/obras/peca/${p.id}`} className="obra-card" opcoes={{ tabela: 'entrada', id: p.id, titulo: p.titulo ?? '', favorito: p.favorito, nome: NOME_TIPO[p.tipo].toLowerCase() }}><CartaoPeca p={p} series={porSerie} /></LinkSegurar>)}</div>

  /** Em criação: cartões largos; sem foto da obra, a capa são as referências visuais. */
  const gradeCriacao = vista === 'lista' ? grade(emCriacao) : <div className="mo-criacao">{emCriacao.map((p) => (
    <LinkSegurar key={p.id} to={`/obras/peca/${p.id}`} className="obra-card" opcoes={{ tabela: 'entrada', id: p.id, titulo: p.titulo ?? '', favorito: p.favorito, nome: 'obra' }}>
      <CapaCriacao p={p} refs={refsDe?.get(p.id) ?? []} />
      <span className="txt"><span className="t">{tituloDe(p)}</span>
        <span className="s">{[!p.fotos.length && 'Ainda sem foto', p.ano, seriesDa(p).map((id) => porSerie.get(id)?.nome).filter(Boolean).join(', ')].filter(Boolean).join(' · ')}</span></span>
    </LinkSegurar>
  ))}</div>

  const gradeSeries = (xs: Serie[]) => vista === 'lista'
    ? <div className="mo-lista">{xs.map((s, i) => (
      <div key={s.id} className="mo-linha">
        <Link to={`/obras/serie/${s.id}`} className="mo-linha-l"><span className="mini">{capaDaSerie(s) ? <Foto id={capaDaSerie(s)} tam="p" /> : null}</span><span><span className="t">{s.nome || 'Série sem nome'}</span>{s.descricao && <span className="s">{s.descricao.slice(0, 80)}</span>}</span></Link>
        {manual && <span className="mo-mover"><button className="iconbtn" aria-label="Subir" disabled={!i} onClick={() => mover(xs, i, -1, 'projetos')}><ArrowUp size={15} /></button><button className="iconbtn" aria-label="Descer" disabled={i === xs.length - 1} onClick={() => mover(xs, i, 1, 'projetos')}><ArrowDown size={15} /></button></span>}
      </div>
    ))}</div>
    : <div className="mo-series">{xs.map((s) => {
      const capa = capaDaSerie(s)
      return <Link key={s.id} to={`/obras/serie/${s.id}`} className="mo-serie">
        <span className="ph">{capa ? <Foto id={capa} style={s.capa === capa ? estiloRecorte(s.capaRecorte) : undefined} /> : <span className="obra-sem"><span>Série</span></span>}</span>
        <span className="t">{s.nome || 'Série sem nome'}</span>
        {(s.descricao || s.intencao) && <span className="s">{(s.descricao || s.intencao)!.slice(0, 120)}</span>}
      </Link>
    })}</div>
  /** Capa da série: a escolhida, ou a primeira foto da galeria, ou a primeira foto de uma obra dela. */
  function capaDaSerie(s: Serie) { return s.capa ?? s.fotos?.[0] ?? pecas!.find((p) => seriesDa(p).includes(s.id) && p.fotos[0])?.fotos[0] }

  const secao = (titulo: string, conteudo: React.ReactNode, ver?: Aba, acao?: React.ReactNode) => <section className="mo-secao"><div className="mo-secao-h"><h2>{titulo}</h2>{acao}{ver && <button className="link-sutil" onClick={() => setSp({ aba: ver }, { replace: true })}>ver tudo</button>}</div>{conteudo}</section>
  const secaoCriacao = emCriacao.length > 0 && secao('Em criação', gradeCriacao, undefined, <button className="link-sutil" onClick={novaObra}>+ começar obra</button>)
  const nada = !lista.length && !series.length
  const acervo = obras.filter((p) => !p.emCriacao)
  const pouco = (xs: Peca[], n = 6) => xs.slice(0, n)

  return (
    <div className="page minhas-obras">
      <header className="mo-topo">
        <p className="eyebrow">Ateliê Mar de Lama</p>
        <div className="mo-titulo">
          <h1>Minhas obras</h1>
          <div className="mo-icones">
            <button className={'iconbtn' + (buscando ? ' on' : '')} aria-label="Buscar" onClick={() => { setBuscando(!buscando); if (buscando) setQ('') }}><Search size={19} /></button>
            <Menu rotulo="Adicionar" botao={<span className="mo-mais"><Plus size={18} /></span>} itens={[
              { l: 'Nova obra', icon: <Shapes size={16} />, onClick: novaObra },
              { l: 'Nova série', icon: <FolderPlus size={16} />, onClick: novaSer },
              { l: 'Novo estudo', icon: <Sparkles size={16} />, onClick: novoEstudo },
              { l: 'Novo fragmento', icon: <NotebookPen size={16} />, onClick: () => setFragmento(true) },
            ]} />
          </div>
        </div>
        {buscando && <div className="search mo-busca"><Search size={16} /><input autoFocus className="input" placeholder="Títulos, textos, etiquetas, materiais, técnicas…" value={q} onChange={(e) => setQ(e.target.value)} />{q && <button className="iconbtn" aria-label="Limpar busca" onClick={() => setQ('')}><X size={15} /></button>}</div>}
      </header>

      <div className="mo-barra">
        <div className="chips mo-abas" role="tablist">
          {ABAS.map((a) => <button key={a.id} role="tab" aria-selected={aba === a.id} className={'chip' + (aba === a.id ? ' on' : '')} onClick={() => setSp(a.id === 'tudo' ? {} : { aba: a.id }, { replace: true })}>{a.nome}</button>)}
        </div>
        <div className="mo-vista">
          {aba === 'obras' && <button className={'iconbtn' + (ativos ? ' on' : '')} aria-label="Filtros" onClick={() => setVerFiltros(true)}><SlidersHorizontal size={17} /></button>}
          <Menu rotulo="Ordenar" botao={<span className="iconbtn mo-ordenar"><ArrowUpDown size={17} /></span>} itens={[{ l: 'Ordenar por', secao: true }, ...ORDENS.map((o) => ({ l: o.l, on: ordem === o.v, onClick: () => { setOrdem(o.v); if (o.v === 'manual') setVista('lista') } }))]} />
          <button className="iconbtn" aria-label={vista === 'grade' ? 'Ver em lista' : 'Ver em galeria'} onClick={() => setVista(vista === 'grade' ? 'lista' : 'grade')}>{vista === 'grade' ? <List size={18} /> : <LayoutGrid size={18} />}</button>
        </div>
      </div>
      {ordem === 'manual' && vista === 'lista' && <p className="faint mo-dica">Use as setas para organizar do seu jeito.</p>}

      {aba === 'tudo' && (nada
        ? <div className="mo-vazio">{termo ? <p>Nada encontrado para “{q}”.</p> : <><p>Aqui fica o seu acervo: obras, séries, estudos e pequenos fragmentos do ateliê. Comece pelo que tiver à mão, uma foto basta.</p><button className="btn" onClick={() => setFragmento(true)}><ImagePlus size={15} />Novo fragmento</button></>}</div>
        : <>
          {secaoCriacao}
          {series.length > 0 && secao('Séries', gradeSeries(series.slice(0, 4)), series.length > 4 ? 'series' : undefined)}
          {acervo.length > 0 && secao('Acervo', grade(acervo))}
          {estudos.length > 0 && secao('Estudos', grade(pouco(estudos)), estudos.length > 6 ? 'estudos' : undefined)}
          {fragmentos.length > 0 && secao('Fragmentos do ateliê', grade(pouco(fragmentos, 9), 'obras-mural fragmentos'), fragmentos.length > 9 ? 'fragmentos' : undefined)}
        </>)}

      {aba === 'obras' && <>
        {ativos && <div className="chips ativos wrap">{(Object.keys(filtros) as (keyof Filtros)[]).flatMap((k) => filtros[k].map((v) => <button key={k + v} className="chip on" onClick={() => setFiltros({ ...filtros, [k]: filtros[k].filter((x) => x !== v) })}>{k === 'series' ? porSerie.get(v)?.nome : v}<X size={12} /></button>))}<button className="chip limpar" onClick={() => setFiltros(SEM_FILTRO)}>limpar</button></div>}
        {acervo.some((p) => p.favorito) && !ativos && !termo && secao('Destaques', grade(acervo.filter((p) => p.favorito)))}
        {obras.length ? <>{secaoCriacao}{acervo.length > 0 && secao('Acervo', grade(acervo))}</> : <div className="mo-vazio"><p>{termo || ativos ? 'Nenhuma obra com esse filtro.' : 'As obras que você registrar aparecem aqui, concluídas ou não.'}</p>{!termo && !ativos && <button className="btn" onClick={novaObra}><Plus size={15} />Nova obra</button>}</div>}
      </>}

      {aba === 'series' && (series.length ? gradeSeries(series)
        : <div className="mo-vazio"><p>Uma série reúne obras que conversam entre si: pela forma, pela matéria, pelo tema. Pode nascer antes das obras.</p><button className="btn" onClick={novaSer}><FolderPlus size={15} />Nova série</button></div>)}

      {aba === 'estudos' && (estudos.length ? grade(estudos)
        : <div className="mo-vazio"><p>Estudos são investigações livres: formas, superfícies, materiais. Não precisam virar obra.</p><button className="btn" onClick={novoEstudo}><Sparkles size={15} />Novo estudo</button></div>)}

      {aba === 'fragmentos' && (fragmentos.length ? grade(fragmentos, 'obras-mural fragmentos')
        : <div className="mo-vazio"><p>Fragmentos são registros soltos do ateliê: uma textura, um acidente bonito, um pensamento. Uma foto ou uma frase basta.</p><button className="btn" onClick={() => setFragmento(true)}><NotebookPen size={15} />Novo fragmento</button></div>)}

      {aba === 'tudo' && !termo && <ArtistasParecidos ctx="minhas-obras" fotos={obrasTodas.flatMap((p) => p.fotos.slice(0, 1))} titulo="Diálogos artísticos" />}

      {obraNova && <NovaObra onClose={() => setObraNova(false)} />}
      {fragmento && <NovoFragmento onClose={() => setFragmento(false)} />}
      {verFiltros && <FiltrosObras obras={obrasTodas} series={seriesLista} valor={filtros} onChange={setFiltros} onClose={() => setVerFiltros(false)} />}
    </div>
  )
}

/** Capa de uma obra em criação: a foto dela ou, antes disso, até quatro referências visuais. */
function CapaCriacao({ p, refs }: { p: Peca; refs: Referencia[] }) {
  if (p.fotos[0]) return <span className="ph"><Foto id={p.fotos[0]} tam="p" /></span>
  const xs = refs.filter(temImagem).slice(0, 4)
  if (!xs.length) return <span className="ph"><span className="obra-sem"><Shapes size={22} strokeWidth={1.2} /></span></span>
  return <span className="ph"><span className={'colagem n' + xs.length}>{xs.map((r) => <span key={r.id}><ImgRef r={r} /></span>)}</span></span>
}

/** Fragmento rápido: uma foto, uma frase, ou as duas. Sem título nem classificação. */
function NovoFragmento({ onClose }: { onClose: () => void }) {
  const [texto, setTexto] = useState('')
  const [fotos, setFotos] = useState<string[]>([])
  const [salvando, setSalvando] = useState(false)
  const arq = useRef<HTMLInputElement>(null)
  async function guardar() {
    if (!texto.trim() && !fotos.length) return
    await novaPeca({ tipo: 'fragmento', fotos, descricao: texto.trim() || undefined })
    onClose()
  }
  return (
    <Sheet label="Novo fragmento" onClose={onClose}>
      <h3 style={{ margin: '4px 0 12px' }}>Novo fragmento</h3>
      <textarea className="input" rows={3} autoFocus placeholder="Uma ideia, uma descoberta, um acidente interessante…" value={texto} onChange={(e) => setTexto(e.target.value)} />
      {fotos.length > 0 && <div className="diario-fotos" style={{ marginTop: 10 }}>{fotos.map((f) => <span key={f} className="diario-foto"><Foto id={f} tam="p" /><button aria-label="Tirar foto" onClick={() => setFotos(fotos.filter((x) => x !== f))}><X size={12} /></button></span>)}</div>}
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 12 }}>
        <button className="btn" disabled={salvando} onClick={() => arq.current?.click()}><ImagePlus size={15} />{salvando ? 'Salvando…' : 'Foto'}</button>
        <button className="btn primary" disabled={!texto.trim() && !fotos.length} onClick={guardar}>Guardar</button>
      </div>
      <input ref={arq} type="file" accept="image/*" multiple hidden onChange={async (e) => {
        const fs = Array.from(e.target.files ?? []); e.target.value = ''
        if (!fs.length) return
        setSalvando(true)
        const ids: string[] = []
        for (const f of fs) { try { ids.push(await salvarArquivo(f)) } catch { /* ignora a que falhar */ } }
        setFotos((x) => [...x, ...ids]); setSalvando(false)
      }} />
    </Sheet>
  )
}

/** Filtros opcionais da aba Obras: materiais, técnicas, etiquetas, séries e anos que aparecem nas obras. */
function FiltrosObras({ obras, series, valor, onChange, onClose }: { obras: Peca[]; series: Serie[]; valor: Filtros; onChange: (f: Filtros) => void; onClose: () => void }) {
  const unicos = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const grupos: { k: keyof Filtros; l: string; ops: { v: string; l: string }[] }[] = [
    { k: 'materiais', l: 'Materiais', ops: unicos(obras.flatMap((p) => MATERIAIS.flatMap((k) => valores(p[k] as string)))).map((v) => ({ v, l: v })) },
    { k: 'tecnicas', l: 'Técnicas', ops: unicos(obras.flatMap((p) => valores(p.tecnica))).map((v) => ({ v, l: v })) },
    { k: 'tags', l: 'Etiquetas', ops: unicos(obras.flatMap((p) => p.tags)).map((v) => ({ v, l: v })) },
    { k: 'series', l: 'Séries', ops: series.filter((s) => obras.some((p) => seriesDa(p).includes(s.id))).map((s) => ({ v: s.id, l: s.nome || 'Série sem nome' })) },
    { k: 'anos', l: 'Anos', ops: unicos(obras.map((p) => p.ano ?? '').filter(Boolean)).reverse().map((v) => ({ v, l: v })) },
  ]
  return (
    <Sheet label="Filtros" alto onClose={onClose}>
      <h3 style={{ margin: '4px 0 12px' }}>Filtrar obras</h3>
      {grupos.filter((g) => g.ops.length).map((g) => (
        <div key={g.k} style={{ marginBottom: 14 }}>
          <p className="eyebrow" style={{ margin: '0 0 6px' }}>{g.l}</p>
          <div className="chips wrap">{g.ops.map((o) => {
            const on = valor[g.k].includes(o.v)
            return <button key={o.v} className={'chip' + (on ? ' on' : '')} onClick={() => onChange({ ...valor, [g.k]: on ? valor[g.k].filter((x) => x !== o.v) : [...valor[g.k], o.v] })}>{o.l}</button>
          })}</div>
        </div>
      ))}
      {grupos.every((g) => !g.ops.length) && <p className="faint">Preencha materiais, técnicas, etiquetas ou ano nas obras para poder filtrar.</p>}
      <div className="trazer-rodape"><button className="btn" onClick={() => onChange(SEM_FILTRO)}>Limpar</button><button className="btn primary" onClick={onClose}>Ver obras</button></div>
    </Sheet>
  )
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Camera, Compass, Heart, RefreshCw, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { db, type Referencia } from '../../db/schema'
import { useAjuste, definirAjuste } from '../../db/settings'
import { FONTES, type ItemDescoberta } from '../../lib/fontes'
import { buscarLote, registrar, traduz, type Pedido } from '../../lib/curadoria'
import { buscarPorFoto, iaConfigurada, interpretarBusca, leituraEmCache, type Consulta, type TemaCurtidas } from '../../lib/iaRepertorio'
import {
  CATEGORIAS, EPOCAS2, FILTROS2_VAZIO, LINGUAGENS, MODOS2, PERFIL2, chavesDoItem, contar, contarMostrados, epocaBase, imagensDoRepertorio,
  lerConfig2, lerPerfil2, nFiltros2, perfilDeBusca, planejar2, salvarPerfil2, todosOsTemas, useConfig2, type Categoria, type Modo2,
} from '../../lib/ref2'
import {
  contextoDosTemas, diversificar2, ficaNaTela, imagensDoTema, interessePorId, notaFinal, passaNoSentido, planejarPorTemas, redescobrirDoAcervo,
  type Contexto, type Contexto2,
} from '../../lib/relevancia2'
import { normaliza } from '../../lib/filtros'
import { imagemDaRef, imagemDeUrl } from '../../lib/visao'
import { Menu } from '../../ui/Menu'
import { useToast } from '../../ui/toast'
import { ImgRef } from '../ref/ImgRef'
import { VisorRefs } from '../ref/VisorRefs'
import { TemasDasCurtidas } from '../ref/descobrirExtras'
import { BASE2, Topo2 } from './Topo2'
import { FiltrosAvancados } from './FiltrosAvancados'
import { Mural2, useAcoes2, Visor2 } from './Feed2'
import { filtrosAtuais, mudarFiltros2, ROT_INTERACAO, useFiltros2 } from './filtros2'
import { GradeTemas } from './Temas2'
import { ArtistasModo } from './Artistas2'
import { ExplorarModo } from './Explorar2'
import { useLeituraVisual, type Alvo2 } from './filtroVisual2'

type Ctx = { tipo: 'feed' } | { tipo: 'busca'; q: string; leitura?: string; consultas?: Consulta[]; deRef?: string; deRefId?: string; foto?: string } | { tipo: 'semelhantes'; item: ItemDescoberta }
const VALIDADE = 30 * 60000
/** Memória por modo/filtro/busca: trocar de modo e voltar não refaz nada; cada chave guarda o seu lote e o que sobrou para diversificar. */
const memoria = new Map<string, { itens: ItemDescoberta[]; monte: ItemDescoberta[]; quando: number; ctx: Ctx }>()
let temasCache: { quando: number; c: Promise<Contexto2> } | undefined
export const temasAgora = () => { if (!temasCache || Date.now() - temasCache.quando > 5 * 60000) temasCache = { quando: Date.now(), c: contextoDosTemas() }; return temasCache.c }

const chaveDoCtx = (c: Ctx, chaveFeed: string) => c.tipo === 'feed' ? 'feed:' + chaveFeed : c.tipo === 'semelhantes' ? 'sem:' + c.item.id : 'busca:' + (c.foto ?? c.deRefId ?? c.q)
const ctxSentido = (c: Ctx): Contexto => c.tipo === 'busca' ? { ancoras: normaliza(traduz(c.q) + ' ' + c.q).split(/[^a-z0-9]+/).filter((w) => w.length > 3), focado: true }
  : c.tipo === 'semelhantes' ? { ancoras: c.item.termos.slice(0, 4).map(normaliza), focado: true } : {}

export default function Descobrir2() {
  const toast = useToast()
  const cfg = useConfig2()
  const f = useFiltros2()
  const modoAj = useAjuste<Modo2 | 'pinterest'>('ref2.modo', 'para-voce')
  const modo: Modo2 = modoAj === 'pinterest' ? 'para-voce' : modoAj   // o modo Pinterest foi para Acervo › Importações
  const chaveFeed = JSON.stringify([modo, f.fontes, f.epoca, f.linguagens, f.temas, f.interacao])
  const [ctx, setCtx] = useState<Ctx>({ tipo: 'feed' })
  const chave = chaveDoCtx(ctx, chaveFeed)
  const [itens, setItens] = useState<ItemDescoberta[]>(() => memoria.get('feed:' + chaveFeed)?.itens ?? [])
  const monte = useRef<ItemDescoberta[]>(memoria.get('feed:' + chaveFeed)?.monte ?? [])
  const [carregando, setCarregando] = useState(false)
  const [interpretando, setInterpretando] = useState(false)
  const [ocupadoModo, setOcupadoModo] = useState(false)
  const [q, setQ] = useState('')
  const [visor, setVisor] = useState<number>()
  const [painelFiltros, setPainelFiltros] = useState(false)
  const [vazias, setVazias] = useState(0)
  const [todasFalharam, setTodasFalharam] = useState(false)
  const [rodadaRedesc, setRodadaRedesc] = useState(0)
  const [rodadaModo, setRodadaModo] = useState(0)
  const rodada = useRef(0)
  const ocupado = useRef<string | undefined>(undefined)   // chave da busca em andamento (não dispara duas iguais)
  const fim = useRef<HTMLDivElement>(null)
  const [params, setParams] = useSearchParams()
  const lista = f.interacao === 'curtidas' || f.interacao === 'salvas' || f.interacao === 'ocultadas'
  const temas = useLiveQuery(() => temasAgora().then((c) => c.temas), [], [])
  const interesse = useMemo(() => interessePorId(temas), [temas])
  // o que já está no Acervo nunca entra como descoberta nova
  const guardados = useLiveQuery(async () => {
    const s = new Set<string>()
    for (const r of await db.referencias.toArray()) { if (r.excluido) continue; if (r.origem?.startsWith('descobrir:')) s.add(r.origem.slice(10)); if (r.imagemExterna) s.add(r.imagemExterna) }
    return s
  }, [], new Set<string>())
  const guardadosRef = useRef(guardados); useEffect(() => { guardadosRef.current = guardados }, [guardados])
  const itensRef = useRef(itens); useEffect(() => { itensRef.current = itens }, [itens])
  const chaveRef = useRef(chave); useEffect(() => { chaveRef.current = chave }, [chave])
  const modoAtual = useRef(modo); useEffect(() => { modoAtual.current = modo }, [modo])

  const carregar = useCallback(async (novo: boolean, c: Ctx = ctx) => {
    const fl = filtrosAtuais()
    const k = chaveDoCtx(c, JSON.stringify([modoAtual.current, fl.fontes, fl.epoca, fl.linguagens, fl.temas, fl.interacao]))
    // listas guardadas (curtidas, salvas, ocultadas): não buscam nada nas fontes
    if (c.tipo === 'feed' && (fl.interacao === 'curtidas' || fl.interacao === 'salvas' || fl.interacao === 'ocultadas')) {
      if (!novo) return
      const p = await lerPerfil2()
      const xs = [...(fl.interacao === 'curtidas' ? p.curtidasItens ?? [] : fl.interacao === 'salvas' ? p.salvosItens ?? [] : p.ocultadosItens ?? [])].reverse()
      itensRef.current = xs; setItens(xs); return
    }
    // Temas, Artistas e Explorar têm conteúdo próprio: o feed não busca nada para eles
    if (c.tipo === 'feed' && modoAtual.current !== 'para-voce') return
    if (ocupado.current === k) return
    ocupado.current = k; setCarregando(true); setTodasFalharam(false)
    rodada.current = novo ? 0 : rodada.current + 1
    if (novo) { monte.current = []; itensRef.current = []; setItens([]); if (c.tipo === 'feed') setRodadaRedesc((n) => n + 1) }
    try {
      const [perfil, conf] = await Promise.all([lerPerfil2(), lerConfig2()])
      const pb = perfilDeBusca(perfil, conf)
      const naoVistas = fl.interacao === 'nao-vistas'
      const conhecidos = new Set([...(novo ? [] : itensRef.current.map((i) => i.id)), ...(c.tipo === 'feed' || naoVistas ? perfil.vistos.slice(-1500) : []), ...(naoVistas ? perfil.abertos ?? [] : []), ...(perfil.ocultados ?? [])])
      const permitidas = fl.fontes.length ? fl.fontes.flatMap((x) => CATEGORIAS[x].fontes) : undefined
      const restringe = (ps: Pedido[]) => (permitidas ? ps.map((p) => ({ ...p, fontes: [...permitidas].sort(() => Math.random() - .5) })) : ps)
      let pedidos: Pedido[]; let epoca = epocaBase(fl.epoca).epoca
      if (c.tipo === 'busca' && c.consultas?.length) pedidos = restringe(c.consultas.map((x) => ({ q: x.q, universo: x.universo, fonte: x.fonte, tipo: 'busca' as const })))
      else if (c.tipo === 'busca') { const t = traduz(c.q); pedidos = restringe(FONTES.map(() => ({ q: t, tipo: 'busca' as const })).slice(0, 12)) }
      else if (c.tipo === 'semelhantes') { const it = c.item; pedidos = restringe([it.autor, ...it.termos.slice(0, 3)].filter(Boolean).map((b) => ({ q: b as string, universo: it.universo, tipo: 'semelhantes' as const })).slice(0, 6)) }
      else {
        // Para você: a maior parte do lote sai dos temas (pelo interesse temático de cada um); o resto é o plano geral
        // (exploração, artistas, direção). Com filtros de pesquisa ativos, o plano geral manda (é uma pesquisa específica).
        const n = 10
        const pesquisa = fl.temas.length || fl.linguagens.length || fl.epoca !== 'todas'
        const porTema = pesquisa ? [] : await planejarPorTemas(Math.round(n * (1 - conf.exploracao / 100) * .7), await temasAgora())
        const plano = await planejar2(perfil, conf, fl, 'para-voce', n - porTema.length)
        pedidos = [...restringe(porTema), ...plano.pedidos]
        epoca = plano.epoca
      }
      const sentido = ctxSentido(c)
      let emitidos = 0
      const acolher = (xs: ItemDescoberta[], final = false) => {
        if (chaveRef.current !== k) return
        const g = guardadosRef.current
        // 1) sentido antes de tudo; 2) nota sem a parte visual (que chega depois); 3) diversificação com o que já está na tela
        const bons = xs.filter((x) => !g.has(x.id) && !g.has(x.imagemGrande) && !g.has(x.imagem) && passaNoSentido(x, sentido))
          .map((x) => ({ x, n: notaFinal(x, conf, interesse, undefined, sentido) })).sort((a, b) => b.n - a.n).map((a) => a.x)
        monte.current = [...monte.current, ...bons]
        const { out, sobra } = diversificar2(monte.current, itensRef.current, !!sentido.focado)
        monte.current = sobra
        // fim do lote com a tela ainda curta: o que sobrou (já aprovado no sentido) entra, para não deixar a tela vazia
        let extra: ItemDescoberta[] = []
        if (final && itensRef.current.length + out.length < 8 && sobra.length) { extra = sobra.slice(0, 8 - itensRef.current.length - out.length); monte.current = sobra.slice(extra.length) }
        const novos = [...out, ...extra]
        if (!novos.length) return
        emitidos += novos.length
        contarMostrados(novos)
        const l = [...itensRef.current, ...novos]
        itensRef.current = l; setItens(l)
      }
      const { itens: vindos, estados } = pedidos.length ? await buscarLote(pb, pedidos, conhecidos, 6, rodada.current, epoca, (xs) => acolher(xs)) : { itens: [] as ItemDescoberta[], estados: [] }
      acolher(vindos, true)
      if (chaveRef.current === k) memoria.set(k, { itens: itensRef.current.slice(-300), monte: monte.current, quando: Date.now(), ctx: c })
      for (const e of estados) contar(['f:' + e.id], e.ok ? { ok: 1 } : { falhas: 1 }, e.ok ? { ultimoOk: e.quando } : { ultimaFalha: e.quando, erro: e.erro })
      const porFonte = new Map<string, number>(); vindos.forEach((x) => porFonte.set(x.fonte, (porFonte.get(x.fonte) ?? 0) + 1))
      for (const [kk, n] of porFonte) contar(['f:' + kk], { resultados: n })
      setVazias((v) => (emitidos ? 0 : v + 1))
      if (c.tipo === 'feed' && vindos.length) { const p = await lerPerfil2(); p.vistos = [...p.vistos.slice(-1500), ...vindos.map((x) => x.id)]; await salvarPerfil2(p) }
      if (!vindos.length && estados.length && estados.every((e) => !e.ok)) setTodasFalharam(true)
    } finally { if (ocupado.current === k) ocupado.current = undefined; setCarregando(false) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, interesse])

  // troca de modo/filtros: volta ao que já estava na memória; só busca se não havia nada (ou venceu)
  useEffect(() => {
    const ref = params.get('ref')
    if (ref) { setParams({}, { replace: true }); semelhantesDaRef(ref); return }
    if (ctx.tipo !== 'feed') { setCtx({ tipo: 'feed' }); setQ('') }
    const m = memoria.get('feed:' + chaveFeed)
    if (m && m.itens.length && Date.now() - m.quando < VALIDADE) { itensRef.current = m.itens; monte.current = m.monte; setItens(m.itens); return }
    itensRef.current = []; setItens([]); setVazias(0)
    if (modo === 'para-voce' || lista) carregar(true, { tipo: 'feed' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chaveFeed])

  const feedAtivo = ctx.tipo !== 'feed' || modo === 'para-voce'
  useEffect(() => {
    const el = fim.current; if (!el || lista || !feedAtivo) return
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting && itensRef.current.length && vazias < 4) carregar(false) }, { rootMargin: '900px' })
    io.observe(el); return () => io.disconnect()
  }, [carregar, vazias, lista, feedAtivo])

  async function semelhantesDaRef(id: string) {
    const r = await db.referencias.get(id); if (!r) return
    let c: Ctx = { tipo: 'busca', q: r.titulo, deRef: r.titulo, deRefId: r.id }
    setCtx(c); setQ(''); setItens([]); setVisor(undefined); window.scrollTo(0, 0)
    if (await iaConfigurada()) {
      setInterpretando(true)
      try {
        const l = await interpretarBusca(`Obras parecidas com esta referência do meu acervo (forma, superfície, técnica, tema, autor). Título: ${r.titulo}.${r.autor ? ' Autor: ' + r.autor + '.' : ''} Tipo: ${r.tipo}. Tags: ${r.tags.join(', ') || 'nenhuma'}.${r.descricao ? ' Descrição: ' + r.descricao.slice(0, 400) : ''}`)
        c = { ...c, leitura: l.leitura, consultas: l.consultas }
      } catch { /* segue com as tags */ } finally { setInterpretando(false) }
    }
    if (!c.consultas?.length) c = { ...c, consultas: [r.autor, ...r.tags.slice(0, 5).map(traduz), traduz(r.titulo)].filter((x): x is string => !!x && x.length > 2).slice(0, 6).map((q) => ({ q, universo: 'objetos' })) }
    setCtx(c); carregar(true, c)
  }

  async function buscar(e: React.FormEvent) {
    e.preventDefault(); const t = q.trim()
    if (!t) { voltarAoFeed(); return }
    let c: Ctx = { tipo: 'busca', q: t }
    setVisor(undefined)
    const m = memoria.get(chaveDoCtx(c, chaveFeed))
    if (m && Date.now() - m.quando < VALIDADE) { itensRef.current = m.itens; monte.current = m.monte; setItens(m.itens); setCtx(m.ctx); return }
    setCtx(c); setItens([])
    if (await iaConfigurada()) {
      const ja = await leituraEmCache(t)
      if (ja) c = { ...c, leitura: ja.leitura, consultas: ja.consultas }
      else {
        setInterpretando(true)
        try { const l = await interpretarBusca(t); c = { ...c, leitura: l.leitura, consultas: l.consultas } }
        catch (err) { toast('Busca sem IA: ' + (err as Error).message) }
        finally { setInterpretando(false) }
      }
      setCtx(c)
    }
    registrar(null, 'pesquisar', c.consultas ? c.consultas.filter((x) => !x.lingua).flatMap((x) => x.q.split(/\s+/)).filter((w) => w.length > 3) : traduz(t).split(/\s+/).filter((w) => w.length > 3), PERFIL2)
    carregar(true, c)
  }
  async function porFoto(arq?: File) {
    if (!arq) return
    if (!(await iaConfigurada())) { toast('A busca por imagem precisa da IA configurada.'); return }
    let c: Ctx = { tipo: 'busca', q: 'sua foto', foto: URL.createObjectURL(arq) }
    setQ(''); setCtx(c); setItens([]); setVisor(undefined); window.scrollTo(0, 0); setInterpretando(true)
    try { const l = await buscarPorFoto(arq); c = { ...c, leitura: l.leitura, consultas: l.consultas }; setCtx(c) }
    catch (err) { toast('Não deu para ler a foto: ' + (err as Error).message); setInterpretando(false); return }
    setInterpretando(false)
    carregar(true, c)
  }
  function voltarAoFeed() {
    const c: Ctx = { tipo: 'feed' }; setQ(''); setCtx(c)
    const m = memoria.get('feed:' + chaveFeed)
    if (m && m.itens.length) { itensRef.current = m.itens; monte.current = m.monte; setItens(m.itens); return }
    itensRef.current = []; setItens([]); carregar(true, c)
  }
  function atualizar() {
    if (ctx.tipo === 'feed' && modo !== 'para-voce' && !lista) { setRodadaModo((n) => n + 1); return }
    memoria.delete(chave); setVazias(0); carregar(true)
  }

  const [temaCurt, setTemaCurt] = useState<TemaCurtidas>()
  function maisDoTema(t: TemaCurtidas) {
    const c: Ctx = { tipo: 'busca', q: t.nome, leitura: t.descricao, consultas: [{ q: t.consulta, universo: '' }] }
    setTemaCurt(undefined); setQ(t.nome); setCtx(c); setItens([]); setVisor(undefined); window.scrollTo(0, 0); carregar(true, c)
  }

  const { agir, abriu, curtidos, salvos, extras } = useAcoes2(setItens, (item) => {
    const c: Ctx = { tipo: 'semelhantes', item }; setCtx(c); setVisor(undefined); setItens([]); window.scrollTo(0, 0); carregar(true, c)
  })

  /* ---------- olhar do app: compara com as imagens do tema que pediu a consulta (ou com o seu repertório estético) ---------- */
  const alvoDe = (x: ItemDescoberta): Alvo2 | undefined => {
    if (ctx.tipo === 'semelhantes') { const it = ctx.item; return { chave: 'item:' + it.id, imagens: async () => [imagemDeUrl(it.imagem)] } }
    if (ctx.tipo === 'busca' && ctx.foto) { const fo = ctx.foto; return { chave: 'foto:' + fo, imagens: async () => [imagemDeUrl(fo)] } }
    if (ctx.tipo === 'busca' && ctx.deRefId) { const id = ctx.deRefId; return { chave: 'ref:' + id, imagens: async () => { const r = await db.referencias.get(id); const im = r && imagemDaRef(r); return im ? [im] : [] } } }
    if (ctx.tipo !== 'feed') return undefined
    if (x.motivo?.startsWith('Para sair')) return undefined
    if (x.tema2) { const id = x.tema2; return { chave: 'tema:' + id, imagens: async () => { const c = await temasAgora(); const t = c.temas.find((y) => y.id === id); return t ? imagensDoTema(t, c, cfg) : [] } } }
    return { chave: 'rep2', imagens: () => imagensDoRepertorio(cfg) }
  }
  const { notas, lendo } = useLeituraVisual(itens, alvoDe, chave, cfg.visual && !lista)
  const sentido = ctxSentido(ctx)
  const medidos = useRef(new Set<string>())
  useEffect(() => {
    for (const x of itens) {
      const n = notas.get(x.id); if (!n || medidos.current.has(x.id)) continue
      medidos.current.add(x.id)
      contar(chavesDoItem(x), { visSoma: n.n - n.limiar, visN: 1, visEscondidas: ficaNaTela(x, cfg, interesse, n, sentido) ? 0 : 1 })
    }
  })
  const porNota = ctx.tipo === 'semelhantes' || (ctx.tipo === 'busca' && (ctx.foto || ctx.deRefId))
  const filtrada = lista ? itens : itens.filter((x) => ficaNaTela(x, cfg, interesse, notas.get(x.id), sentido))
  const filtrada2 = f.interacao === 'curtidas' && temaCurt ? filtrada.filter((x) => temaCurt.ids.includes(x.id)) : filtrada
  const mostrar = cfg.visual && porNota ? [...filtrada2.filter((x) => notas.has(x.id)).sort((a, b) => notas.get(b.id)!.n - notas.get(a.id)!.n), ...filtrada2.filter((x) => !notas.has(x.id))] : filtrada2

  const trabalhando = carregando || interpretando || lendo > 0 || ocupadoModo
  const nAtivos = nFiltros2(f)
  const temasF = todosOsTemas(cfg)
  const nomeCat = (c: Categoria) => CATEGORIAS[c].nome
  const verFeed = ctx.tipo !== 'feed' || modo === 'para-voce' || lista
  return (
    <div className="page acervo ref2">
      <Topo2 aba="descobrir" capa icones={<>
        <button className="iconbtn" aria-label={trabalhando ? 'Carregando' : 'Novas recomendações'} title={trabalhando ? 'Carregando' : 'Novas recomendações'} onClick={atualizar}><RefreshCw size={18} className={trabalhando ? 'gira' : ''} /></button>
        <Menu itens={[
          { l: 'Novas recomendações', icon: <RefreshCw size={16} />, onClick: atualizar },
          { l: 'Curadoria', icon: <SlidersHorizontal size={16} />, to: `${BASE2}/curadoria` },
          { l: 'Fontes de descoberta', icon: <Compass size={16} />, to: `${BASE2}/curadoria#fontes` },
          { l: 'Pinterest', icon: <Sparkles size={16} />, to: `${BASE2}/acervo/pinterest` },
        ]} />
      </>}>
        <div className="ref2-busca">
          <form className="busca-c" onSubmit={buscar}><Search size={16} />
            <input className="input" placeholder="Buscar referências..." value={q} onChange={(e) => setQ(e.target.value)} enterKeyHint="search" />
            {q && <button type="button" className="limpar-busca" aria-label="Limpar" onClick={voltarAoFeed}><X size={15} /></button>}
            <label className="busca-foto" aria-label="Buscar por imagem" title="Buscar por imagem"><Camera size={17} /><input type="file" accept="image/*" hidden onChange={(e) => { porFoto(e.target.files?.[0]); e.target.value = '' }} /></label>
          </form>
          <button className={'iconbtn ref2-filtro-btn' + (nAtivos ? ' on' : '')} aria-label="Filtros avançados" onClick={() => setPainelFiltros(true)}><SlidersHorizontal size={18} />{nAtivos > 0 && <span className="badge">{nAtivos}</span>}</button>
        </div>
      </Topo2>

      {ctx.tipo === 'feed' && <div className="ref2-modos" role="tablist">
        {MODOS2.map(([k, l]) => <button key={k} role="tab" aria-selected={!lista && modo === k} className={'chip' + (!lista && modo === k ? ' on' : '')} onClick={() => { if (lista) mudarFiltros2({ interacao: 'todas' }); if (modo !== k) definirAjuste('ref2.modo', k) }}>{l}</button>)}
        <button role="tab" aria-selected={f.interacao === 'curtidas'} aria-label="Curtidas" title="Curtidas" className={'chip ref2-curtidas' + (f.interacao === 'curtidas' ? ' on' : '')} onClick={() => { setTemaCurt(undefined); mudarFiltros2({ interacao: f.interacao === 'curtidas' ? 'todas' : 'curtidas' }) }}><Heart size={13} fill={f.interacao === 'curtidas' ? 'currentColor' : 'none'} /><span className="rot">Curtidas</span>{curtidos.size ? <span>{curtidos.size}</span> : null}</button>
      </div>}
      {ctx.tipo === 'feed' && f.interacao === 'curtidas' && <TemasDasCurtidas itens={itens} sel={temaCurt} onSel={setTemaCurt} onMais={maisDoTema} />}

      {nAtivos > 0 && <div className="chips ativos">
        {f.fontes.map((c) => <button key={c} className="chip" onClick={() => mudarFiltros2({ fontes: f.fontes.filter((x) => x !== c) })}>{nomeCat(c)}<X size={12} /></button>)}
        {f.epoca !== 'todas' && <button className="chip" onClick={() => mudarFiltros2({ epoca: 'todas' })}>{EPOCAS2.find((e) => e[0] === f.epoca)?.[1]}<X size={12} /></button>}
        {f.linguagens.map((l) => <button key={l} className="chip" onClick={() => mudarFiltros2({ linguagens: f.linguagens.filter((x) => x !== l) })}>{LINGUAGENS.find((x) => x.id === l)?.nome ?? l}<X size={12} /></button>)}
        {f.temas.map((t) => <button key={t} className="chip" onClick={() => mudarFiltros2({ temas: f.temas.filter((x) => x !== t) })}>{temasF.find((x) => x.id === t)?.nome ?? t}<X size={12} /></button>)}
        {f.interacao !== 'todas' && <button className="chip" onClick={() => mudarFiltros2({ interacao: 'todas' })}>{ROT_INTERACAO[f.interacao]}<X size={12} /></button>}
        {nAtivos > 1 && <button className="chip limpar" onClick={() => mudarFiltros2(FILTROS2_VAZIO)}>Limpar</button>}
      </div>}

      {ctx.tipo !== 'feed' && <div className="contexto-desc">
        <span>{ctx.tipo === 'busca' ? (ctx.foto ? <><img className="busca-foto-mini" src={ctx.foto} alt="" />Parecidos com a sua imagem</> : ctx.deRef ? <>Semelhantes a <b>{ctx.deRef}</b></> : <>Resultados para <b>{ctx.q}</b></>) : <>Mais como <b>{ctx.item.titulo}</b></>}
          {ctx.tipo === 'busca' && ctx.leitura && <small className="leitura-ia"><Sparkles size={12} /> {ctx.leitura}</small>}</span>
        <button className="btn sm ghost" onClick={voltarAoFeed}>Voltar</button>
      </div>}

      {ctx.tipo === 'feed' && !lista && modo === 'temas' && <GradeTemas />}
      {ctx.tipo === 'feed' && !lista && modo === 'artistas' && <ArtistasModo rodada={rodadaModo} onOcupado={setOcupadoModo} />}
      {ctx.tipo === 'feed' && !lista && modo === 'explorar' && <ExplorarModo rodada={rodadaModo} onOcupado={setOcupadoModo} onVerMais={(nome, consultas) => {
        const c: Ctx = { tipo: 'busca', q: nome, consultas: consultas.map((x) => ({ q: x, universo: 'escultura' })) }; setCtx(c); setItens([]); window.scrollTo(0, 0); carregar(true, c)
      }} />}
      {ctx.tipo === 'feed' && !lista && modo === 'para-voce' && <RedescobrirBloco key={rodadaRedesc} />}

      {verFeed && (mostrar.length === 0 && !carregando && !interpretando ? (
        <div className="empty"><Compass size={26} strokeWidth={1.1} style={{ color: 'var(--argila)' }} />
          <span className="serif">{lista ? (f.interacao === 'curtidas' ? 'Nenhuma curtida ainda.' : f.interacao === 'salvas' ? 'Nada salvo por aqui ainda.' : 'Nenhuma imagem ocultada.') : todasFalharam ? 'As fontes não responderam.' : 'Nada novo com relação clara por enquanto.'}</span>
          {!lista && <span>{todasFalharam ? 'Confira a internet e tente de novo.' : 'Toque em atualizar para buscar de novo.'}</span>}
          {!lista && <button className="btn sm" onClick={atualizar}><RefreshCw size={14} />Atualizar</button>}
        </div>
      ) : mostrar.length === 0 ? <p className="faint ref2-carregando">Buscando referências…</p>
        : <>{ctx.tipo === 'feed' && modo === 'para-voce' && !lista && <p className="ref2-secao-t">Novas descobertas</p>}
          <Mural2 itens={mostrar} salvos={salvos} curtidos={curtidos} ocultadas={f.interacao === 'ocultadas'} onAbrir={(i) => { setVisor(i); abriu(mostrar[i]) }} onAgir={agir} /></>)}
      <div ref={fim} style={{ height: 1 }} />

      {visor != null && mostrar[visor] && <Visor2 itens={mostrar} inicio={visor} curtidos={curtidos} salvos={salvos} onClose={() => setVisor(undefined)} onAgir={agir} onVer={abriu} />}
      {extras}
      {painelFiltros && <FiltrosAvancados onClose={() => setPainelFiltros(false)} />}
    </div>
  )
}

/** Bloco separado no Para você: imagens que já estão no Acervo, identificadas como tal (nunca misturadas às descobertas). */
function RedescobrirBloco() {
  const [xs, setXs] = useState<Referencia[]>()
  const [visor, setVisor] = useState<number>()
  useEffect(() => {
    let vivo = true
    ;(async () => {
      const [c, p, conf] = await Promise.all([temasAgora(), lerPerfil2(), lerConfig2()])
      const sel = redescobrirDoAcervo(c, conf, new Set(p.redescobertos ?? []), 8)
      if (!vivo) return
      setXs(sel)
      if (sel.length) { p.redescobertos = [...(p.redescobertos ?? []), ...sel.map((r) => r.id)].slice(-300); await salvarPerfil2(p) }
    })()
    return () => { vivo = false }
  }, [])
  if (!xs?.length) return null
  return <section className="ref2-redesc">
    <div className="ref2-red-head"><p className="ref2-secao-t" style={{ margin: 0 }}>Redescobrir meu acervo</p><Link className="faint" style={{ fontSize: 12.5 }} to={`${BASE2}/acervo/redescobrir`}>Ver mais</Link></div>
    <div className="ref2-faixa">{xs.map((r, i) => <button key={r.id} onClick={() => setVisor(i)} aria-label={r.titulo}><ImgRef r={r} /></button>)}</div>
    {visor != null && <VisorRefs lista={xs} inicio={visor} onClose={() => setVisor(undefined)} base={BASE2} />}
  </section>
}

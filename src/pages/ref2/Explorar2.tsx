import { useEffect, useRef, useState } from 'react'
import type { ItemDescoberta } from '../../lib/fontes'
import { buscarLote, type Pedido } from '../../lib/curadoria'
import type { Epoca } from '../../lib/curadoria'
import { CATEGORIAS, contarMostrados, lerConfig2, lerPerfil2, perfilDeBusca, type Categoria } from '../../lib/ref2'
import { diversificar2, passaNoSentido } from '../../lib/relevancia2'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../../db/schema'
import { Mural2, useAcoes2, Visor2 } from './Feed2'

/**
 * Explorar: blocos editoriais com poucas imagens cada, para ampliar o repertório sem virar outro feed de parecidos.
 * Cada bloco tem consultas próprias e fontes indicadas; só carrega quando aparece na tela; some se não houver nada bom.
 */
interface Bloco { id: string; nome: string; consultas: string[]; cats: Categoria[]; epoca?: Epoca }
const BLOCOS: Bloco[] = [
  { id: 'ceramica', nome: 'Cerâmica contemporânea', consultas: ['contemporary ceramics', 'ceramic art', 'contemporary ceramic sculpture', 'stoneware sculpture'], cats: ['contemporaneos', 'revistas', 'arena'], epoca: 'contemporanea' },
  { id: 'escultura', nome: 'Escultura contemporânea', consultas: ['contemporary sculpture', 'figurative sculpture', 'abstract sculpture'], cats: ['contemporaneos', 'revistas', 'museus'], epoca: 'contemporanea' },
  { id: 'novos', nome: 'Novos artistas', consultas: ['emerging ceramic artist', 'emerging artist sculpture', 'new ceramicists', 'young artist ceramics'], cats: ['revistas', 'arena'] },
  { id: 'design', nome: 'Design colecionável', consultas: ['collectible design', 'studio furniture design', 'ceramic lamp design', 'design object craft'], cats: ['revistas', 'arena', 'contemporaneos'] },
  { id: 'superficies', nome: 'Superfícies e materialidades', consultas: ['glaze surface', 'textured ceramic', 'material texture art', 'crackle glaze'], cats: ['revistas', 'arena', 'contemporaneos'] },
  { id: 'ilustracao', nome: 'Ilustração', consultas: ['illustration', 'ink drawing', 'woodcut print', 'contemporary illustration'], cats: ['revistas', 'museus', 'arena'] },
  { id: 'exposicoes', nome: 'Exposições e obras recentes', consultas: ['exhibition ceramics', 'new work ceramics', 'solo exhibition sculpture', 'gallery exhibition clay'], cats: ['revistas'] },
  { id: 'linguagens', nome: 'Outras linguagens artísticas', consultas: ['textile art', 'glass art', 'paper sculpture', 'wood carving art', 'jewelry art'], cats: ['contemporaneos', 'revistas', 'arena', 'museus'] },
  { id: 'historicas', nome: 'Referências históricas', consultas: ['ancient pottery', 'pre-columbian ceramics', 'japanese ceramics edo', 'medieval sculpture', 'majolica'], cats: ['museus'], epoca: 'antiga' },
]
const cache = new Map<string, { quando: number; xs: ItemDescoberta[] }>()
const VALIDADE = 30 * 60000

export function ExplorarModo({ rodada, onOcupado, onVerMais }: { rodada: number; onOcupado: (b: boolean) => void; onVerMais: (nome: string, consultas: string[]) => void }) {
  const [ativos, setAtivos] = useState(0)
  useEffect(() => { onOcupado(ativos > 0) }, [ativos, onOcupado])
  useEffect(() => () => onOcupado(false), [onOcupado])
  // a ordem dos blocos varia um pouco a cada atualização (os primeiros três ficam, o resto embaralha)
  const [ordem, setOrdem] = useState(BLOCOS)
  const primeira = useRef(true)
  useEffect(() => {
    if (primeira.current) { primeira.current = false; return }
    cache.clear(); setOrdem([...BLOCOS.slice(0, 3), ...BLOCOS.slice(3).sort(() => Math.random() - .5)])
  }, [rodada])
  return <div className="ref2-explorar">{ordem.map((b) => <BlocoExplorar key={b.id + ':' + rodada} b={b} onAtivo={(d) => setAtivos((n) => Math.max(0, n + d))} onVerMais={onVerMais} />)}</div>
}

function BlocoExplorar({ b, onAtivo, onVerMais }: { b: Bloco; onAtivo: (d: number) => void; onVerMais: (nome: string, consultas: string[]) => void }) {
  const c = cache.get(b.id)
  const [xs, setXs] = useState<ItemDescoberta[] | undefined>(c && Date.now() - c.quando < VALIDADE ? c.xs : undefined)
  const [visor, setVisor] = useState<number>()
  const el = useRef<HTMLElement>(null)
  const pedido = useRef(false)
  const guardados = useLiveQuery(async () => new Set((await db.referencias.toArray()).filter((r) => !r.excluido).flatMap((r) => [r.origem?.startsWith('descobrir:') ? r.origem.slice(10) : '', r.imagemExterna ?? ''])), [], new Set<string>())
  useEffect(() => {
    if (xs || !el.current) return
    const io = new IntersectionObserver(async (es) => {
      if (!es[0].isIntersecting || pedido.current) return
      pedido.current = true; io.disconnect(); onAtivo(1)
      try {
        const [perfil, conf] = await Promise.all([lerPerfil2(), lerConfig2()])
        const fontes = b.cats.flatMap((k) => CATEGORIAS[k].fontes).filter((f) => !conf.fontesOff.includes(f))
        const pedidos: Pedido[] = [...b.consultas].sort(() => Math.random() - .5).slice(0, 3).map((q) => ({ q, tipo: 'experimental', fontes: [...fontes].sort(() => Math.random() - .5), motivo: `Explorar: ${b.nome}` }))
        const { itens } = await buscarLote(perfilDeBusca(perfil, conf), pedidos, new Set(perfil.vistos.slice(-800)), 6, 0, b.epoca ?? 'todas')
        const bons = itens.filter((x) => passaNoSentido(x, { ancoras: b.consultas.flatMap((q) => q.split(' ')).filter((w) => w.length > 3) }))
        const sel = diversificar2(bons, [], true).out.slice(0, 6)
        contarMostrados(sel)
        cache.set(b.id, { quando: Date.now(), xs: sel }); setXs(sel)
      } catch { setXs([]) } finally { onAtivo(-1) }
    }, { rootMargin: '400px' })
    io.observe(el.current)
    return () => io.disconnect()
  }, [xs, b, onAtivo])
  const lista = (xs ?? []).filter((x) => !guardados.has(x.id) && !guardados.has(x.imagemGrande))
  const [, setLista] = useState<ItemDescoberta[]>([])
  const { agir, abriu, curtidos, salvos, extras } = useAcoes2(setLista, () => undefined)
  if (xs && !lista.length) return <section ref={el} className="ref2-bloco vazio" />
  return <section ref={el} className="ref2-bloco">
    <div className="ref2-red-head"><h2 className="esm-grupo">{b.nome}</h2>{xs && <button className="btn sm ghost" onClick={() => onVerMais(b.nome, b.consultas)}>Ver mais</button>}</div>
    {!xs ? <div className="ref2-bloco-espera" /> : <Mural2 itens={lista} salvos={salvos} curtidos={curtidos} ocultadas={false} onAbrir={(i) => { setVisor(i); abriu(lista[i]) }} onAgir={agir} />}
    {visor != null && lista[visor] && <Visor2 itens={lista} inicio={visor} curtidos={curtidos} salvos={salvos} onClose={() => setVisor(undefined)} onAgir={agir} onVer={abriu} />}
    {extras}
  </section>
}

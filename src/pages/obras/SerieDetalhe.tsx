import { Voltar } from '../../ui/Voltar'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowDown, ArrowUp, Crop, FolderInput, ImageIcon, ListOrdered, Plus, Trash2 } from 'lucide-react'
import { db, type Peca, type Serie } from '../../db/schema'
import { excluir } from '../../db/hooks'
import { vivos } from '../../lib/artistas'
import { salvarArquivo, useArquivoUrl } from '../../db/files'
import { Foto, Tags } from '../../ui/form'
import { Menu } from '../../ui/Menu'
import { EditorRecorte, estiloRecorte } from '../../ui/Recorte'
import { GaleriaPecas } from '../../ui/GaleriaFotos'
import { Relacoes } from '../../ui/Relacoes'
import { TextoEditavel } from '../../ui/editavel'
import { ArtistasParecidos } from './ArtistasParecidos'
import { TrazerPecas } from './TrazerPecas'
import { NovaObra } from './NovaObra'
import { CampoTitulo, CartaoPeca, Diario, comSeries, normPeca, normSerie, novaPeca, seriesDa, tituloDe, type TipoPeca } from './comum'

/** Ordem manual da série primeiro; o que ainda não foi organizado vem depois, pela data de criação. */
function ordenar(pecas: Peca[], ordem: string[] = []) {
  const pos = new Map(ordem.map((id, i) => [id, i]))
  return [...pecas].sort((a, b) => (pos.get(a.id) ?? 1e9) - (pos.get(b.id) ?? 1e9) || a.criadoEm - b.criadoEm)
}

/** Página de uma série: um conjunto de trabalhos, não um projeto (sem status, prazo ou meta). */
export default function SerieDetalhe() {
  const { id } = useParams()
  const [sp] = useSearchParams()
  const nav = useNavigate()
  const bruto = useLiveQuery(() => db.projetos.get(id!), [id])
  const todas = useLiveQuery(async () => vivos(await db.entrada.toArray()).map(normPeca).filter((p) => seriesDa(p).includes(id!)), [id], [] as Peca[])
  const arq = useRef<HTMLInputElement>(null)
  const [criando, setCriando] = useState(false)
  const [novaObra, setNovaObra] = useState(false)
  const [trazer, setTrazer] = useState(false)
  const [organizando, setOrganizando] = useState<TipoPeca>()
  const fig = useRef<HTMLElement>(null)
  const [recortar, setRecortar] = useState<number>()
  const urlCapa = useArquivoUrl((bruto as Serie | undefined)?.capa)
  const recem = sp.get('novo') === '1'

  // série criada e abandonada sem nome nem conteúdo: não fica sobrando
  const atual = useRef<Serie | undefined>(undefined)
  useEffect(() => { atual.current = bruto ? normSerie(bruto) : undefined }, [bruto])
  useEffect(() => () => {
    const s = atual.current
    if (recem && s && Date.now() - s.criadoEm > 1500 && !s.nome.trim() && !s.intencao && !s.descricao && !s.observacoes.length && !s.capa && !s.fotos?.length) void db.projetos.delete(s.id)
  }, [recem])

  if (bruto === undefined) return null
  if (!bruto || bruto.excluido) return <div className="page"><p>Série não encontrada.</p></div>
  const s = normSerie(bruto)
  const salvar = (x: Partial<Serie>) => db.projetos.update(s.id, { ...x, atualizadoEm: Date.now() })
  const pecas = ordenar(todas, s.ordemPecas)
  const capa = s.capa ?? s.fotos?.[0] ?? pecas.find((p) => p.fotos[0])?.fotos[0]
  const abrirRecorte = () => { const el = fig.current; setRecortar(el && el.clientHeight ? el.clientWidth / el.clientHeight : 0.85) }
  const grupo = (t: TipoPeca) => pecas.filter((p) => p.tipo === t)
  const obras = grupo('obra'), estudos = grupo('estudo'), fragmentos = grupo('fragmento')

  async function adicionar(tipo: TipoPeca) {
    if (criando) return
    setCriando(true)
    try { nav(`/obras/peca/${await novaPeca({ tipo, ...comSeries([s.id]) })}?novo=1`) } finally { setCriando(false) }
  }
  /** Troca a posição de duas peças do mesmo grupo e grava a ordem completa da série. */
  function mover(xs: Peca[], i: number, d: -1 | 1) {
    const j = i + d
    if (j < 0 || j >= xs.length) return
    const ids = pecas.map((p) => p.id)
    const a = ids.indexOf(xs[i].id), b = ids.indexOf(xs[j].id);
    [ids[a], ids[b]] = [ids[b], ids[a]]
    return salvar({ ordemPecas: ids })
  }

  const secaoGrupo = ({ titulo, tipo, xs, vazio }: { titulo: string; tipo: TipoPeca; xs: Peca[]; vazio?: string }) => {
    if (!xs.length && !vazio) return null
    const org = organizando === tipo
    return (
      <section className="secao">
        <div className="secao-head">
          <h2>{titulo}</h2>
          {xs.length > 1 && <button className="btn sm ghost" aria-pressed={org} onClick={() => setOrganizando(org ? undefined : tipo)}><ListOrdered size={14} />{org ? 'Pronto' : 'Organizar'}</button>}
        </div>
        {!xs.length ? <p className="faint">{vazio}</p> : org
          ? <div className="mo-lista">{xs.map((p, i) => (
            <div key={p.id} className="mo-linha">
              <span className="mini">{p.fotos[0] ? <Foto id={p.fotos[0]} tam="p" /> : null}</span>
              <span className="mo-linha-l">{tituloDe(p)}{p.ano ? <span className="faint"> · {p.ano}</span> : null}</span>
              <span className="mo-mover">
                <button className="iconbtn" aria-label="Mover para cima" disabled={!i} onClick={() => mover(xs, i, -1)}><ArrowUp size={15} /></button>
                <button className="iconbtn" aria-label="Mover para baixo" disabled={i === xs.length - 1} onClick={() => mover(xs, i, 1)}><ArrowDown size={15} /></button>
              </span>
            </div>))}</div>
          : <div className={'obras-mural' + (tipo === 'fragmento' ? ' fragmentos' : '')}>{xs.map((p) => <Link key={p.id} to={`/obras/peca/${p.id}`} className="obra-card"><CartaoPeca p={p} /></Link>)}</div>}
      </section>
    )
  }

  return (
    <div className="page serie">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Voltar to="/obras?aba=series">Séries</Voltar>
        <Menu itens={[
          { l: 'Trazer peças para a série', icon: <FolderInput size={16} />, onClick: () => setTrazer(true) },
          { l: 'Nova obra nesta série', icon: <Plus size={16} />, onClick: () => setNovaObra(true) },
          { l: 'Novo estudo nesta série', icon: <Plus size={16} />, onClick: () => adicionar('estudo') },
          { l: 'Novo fragmento nesta série', icon: <Plus size={16} />, onClick: () => adicionar('fragmento') },
          { sep: true, l: '' },
          { l: 'Trocar foto de capa', icon: <ImageIcon size={16} />, onClick: () => arq.current?.click() },
          ...(s.capa ? [{ l: 'Reenquadrar capa', icon: <Crop size={16} />, onClick: () => abrirRecorte() }] : []),
          { sep: true, l: '' },
          { l: 'Excluir série', icon: <Trash2 size={16} />, onClick: async () => { if (confirm('Excluir esta série? As peças continuam em Minhas obras.')) { await excluir('projetos', s.id); nav('/obras?aba=series') } } },
        ]} />
      </div>
      <input ref={arq} type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) { await salvar({ capa: await salvarArquivo(f), capaRecorte: undefined }); abrirRecorte() } }} />

      {recortar && <EditorRecorte src={urlCapa} aspecto={recortar} valor={s.capaRecorte} titulo="Reenquadrar capa da série"
        onSalvar={(r) => salvar({ capaRecorte: r })} onClose={() => setRecortar(undefined)} />}
      <figure ref={fig} className="art-capa" onClick={() => !capa && arq.current?.click()}>
        {capa ? <Foto id={capa} alt={s.nome} style={s.capa === capa ? estiloRecorte(s.capaRecorte) : undefined} /> : <span className="obra-sem"><ImageIcon size={22} strokeWidth={1.2} /><span>Toque para escolher a foto de capa</span></span>}
      </figure>
      <header className="art-titulo">
        <p className="eyebrow">Série{s.ano ? ` · ${s.ano}` : ''}</p>
        <h1><CampoTitulo valor={s.nome} placeholder="Nome da série" autoFocus={recem && !s.nome} onSalvar={(v) => salvar({ nome: v })} /></h1>
      </header>

      <section className="secao">
        <h4>O que esta série investiga</h4>
        <TextoEditavel valor={s.intencao} multilinha rotulo="intenção" vazio="A pergunta, o gesto ou a matéria que move a série…" onSalvar={(v) => salvar({ intencao: v })} />
        <h4>Sobre</h4>
        <TextoEditavel valor={s.descricao} multilinha rotulo="texto da série" vazio="Texto da série (para portfólio, exposição)…" onSalvar={(v) => salvar({ descricao: v })} />
        <dl className="art-ficha" style={{ marginTop: 12 }}><dt>Ano</dt><dd><TextoEditavel valor={s.ano} rotulo="ano" vazio="Ex.: 2025–2026" onSalvar={(v) => salvar({ ano: v || undefined })} /></dd></dl>
        <h4>Etiquetas</h4>
        <Tags value={s.tags} onChange={(v) => salvar({ tags: v })} />
      </section>

      <GaleriaPecas titulo="Galeria da série" compacto fotos={s.fotos ?? []} onChange={(v) => salvar({ fotos: v })} />

      {secaoGrupo({ titulo: "Obras", tipo: "obra", xs: obras, vazio: "Nenhuma obra nesta série ainda. Toque em “Trazer peças” para escolher entre as que você já cadastrou." })}
      <div style={{ display: 'flex', gap: 6, margin: '14px 0 18px' }}>
        <button className="btn sm" onClick={() => setTrazer(true)}><FolderInput size={14} />Trazer peças</button>
        <button className="btn sm ghost" onClick={() => setNovaObra(true)}><Plus size={14} />Nova obra</button>
      </div>
      {novaObra && <NovaObra serieId={s.id} onClose={() => setNovaObra(false)} />}
      {trazer && <TrazerPecas serie={s} onClose={() => setTrazer(false)} />}
      {secaoGrupo({ titulo: "Estudos", tipo: "estudo", xs: estudos })}
      {secaoGrupo({ titulo: "Fragmentos", tipo: "fragmento", xs: fragmentos })}

      <section className="secao">
        <div className="secao-head"><h2>Diário da série</h2></div>
        <Diario itens={s.observacoes} onChange={(v) => salvar({ observacoes: v })} vazio="Anote decisões, descobertas e rumos da série." />
      </section>

      <section className="secao">
        <Relacoes tipo="projeto" id={s.id} />
        <p className="faint" style={{ fontSize: 12.5 }}>Conecte referências, artistas, esmaltes e anotações que alimentam esta série.</p>
      </section>

      <ArtistasParecidos key={s.id} ctx={'serie:' + s.id} fotos={[...new Set([...(s.capa ? [s.capa] : []), ...(s.fotos ?? []), ...pecas.flatMap((p) => p.fotos.slice(0, 1))])]} titulo="Diálogos artísticos" />
    </div>
  )
}

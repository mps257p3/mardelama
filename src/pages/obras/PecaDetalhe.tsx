import { Voltar } from '../../ui/Voltar'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Copy, Heart, ImagePlus, Pencil, Plus, Sparkles, Star, Trash2, X } from 'lucide-react'
import { db, novo, uid, TIPOS_ACONTECIMENTO, type Acontecimento, type Base, type Peca, type QueimaPeca, type Serie } from '../../db/schema'
import { alternarFavorito, excluir } from '../../db/hooks'
import { vivos } from '../../lib/artistas'
import { salvarArquivo } from '../../db/files'
import { Visor } from '../../ui/GaleriaFotos'
import { Relacoes } from '../../ui/Relacoes'
import { Menu, type ItemMenu } from '../../ui/Menu'
import { Foto, Tags } from '../../ui/form'
import { ArtistasParecidos } from './ArtistasParecidos'
import { AdicionarRefs, Situacao } from './NovaObra'
import { desligarRef, useRefsDasPecas } from './refsObra'
import { ImgRef } from '../ref/ImgRef'
import { VisorRefs } from '../ref/VisorRefs'
import { MATERIALIDADE, CampoLivre, CampoTitulo, Diario, NOME_TIPO, TextoArtista, comSeries, normPeca, normSerie, resumoAcontecimento, seriesDa, tituloDe } from './comum'

/** Campos simples da Materialidade, na ordem em que aparecem. */
const temMaterialidade = (p: Peca) => MATERIALIDADE.some(([k]) => (p[k] as string | undefined)?.trim()) || !!p.queimas?.length || !!p.obsTecnicas?.trim() || !!p.camposExtras?.some((c) => c.valor.trim())

/** Página de uma obra, estudo ou fragmento: leitura editorial, com edição separada no menu. */
export default function PecaDetalhe() {
  const { id } = useParams()
  const [sp, setSp] = useSearchParams()
  const nav = useNavigate()
  const bruto = useLiveQuery(() => db.entrada.get(id!), [id])
  const series = useLiveQuery(async () => vivos(await db.projetos.toArray()).map(normSerie).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR')), [], [] as Serie[])
  const recem = sp.get('novo') === '1'
  const editando = sp.get('editar') === '1' || recem
  const [registrar, setRegistrar] = useState(false)

  // peça criada e abandonada sem nada preenchido: não fica sobrando na lista
  const atual = useRef<Peca | undefined>(undefined)
  useEffect(() => { atual.current = bruto ? normPeca(bruto) : undefined }, [bruto])
  const nasceuAgora = useRef(recem)
  useEffect(() => () => {
    const p = atual.current
    if (nasceuAgora.current && p && !p.excluido && Date.now() - p.criadoEm > 1500 && !p.titulo.trim() && !p.fotos.length && !p.observacoes.length && !p.descricao) void excluir('entrada', p.id) // exclusão marcada: apagada só aqui, voltaria da nuvem na sincronização
  }, [])

  if (bruto === undefined) return null
  if (!bruto || bruto.excluido) return <div className="page"><p>Não encontrada.</p></div>
  const p = normPeca(bruto)
  // grava junto a situação que estava só deduzida: pôr a primeira foto não manda a obra sozinha para o acervo
  const salvar = (x: Partial<Peca>) => db.entrada.update(p.id, { ...(p.tipo === 'obra' && bruto.emCriacao === undefined ? { emCriacao: p.emCriacao } : {}), ...x, atualizadoEm: Date.now() })
  const minhas = series.filter((s) => seriesDa(p).includes(s.id))
  const editar = (on: boolean) => setSp(on ? { editar: '1' } : {}, { replace: true })
  const nome = NOME_TIPO[p.tipo]

  async function criarObraDoEstudo() {
    const n = novo({ titulo: p.titulo ? p.titulo : '', tipo: 'obra' as const, emCriacao: 1 as const, fotos: [...p.fotos], legendas: p.legendas, observacoes: [], tags: [...p.tags], ...comSeries(seriesDa(p)) } as Omit<Peca, keyof Base>)
    await db.entrada.add(n)
    await db.relacoes.add({ id: uid(), aTipo: 'entrada', aId: p.id, bTipo: 'entrada', bId: n.id, criadoEm: Date.now(), atualizadoEm: Date.now(), excluido: 0 })
    nav(`/obras/peca/${n.id}?editar=1`)
  }
  const menu: ItemMenu[] = [
    { l: editando ? 'Fechar edição' : 'Editar', icon: editando ? <Check size={16} /> : <Pencil size={16} />, onClick: () => editar(!editando) },
    ...(p.tipo === 'obra' ? [{ l: p.emCriacao ? 'Obra pronta: levar ao acervo' : 'Voltar para Em criação', onClick: () => salvar({ emCriacao: p.emCriacao ? 0 : 1 }) } as ItemMenu] : []),
    { l: p.favorito ? 'Tirar dos destaques' : 'Destacar', icon: <Heart size={16} />, onClick: () => alternarFavorito('entrada', p.id, p.favorito) },
    { sep: true, l: '' },
    ...(p.tipo === 'estudo' ? [
      { l: 'Transformar em obra', icon: <Sparkles size={16} />, onClick: () => { if (confirm('Transformar este estudo em obra? Fotos, textos e diário continuam os mesmos.')) void salvar({ tipo: 'obra', emCriacao: 1 }) } },
      { l: 'Criar obra a partir deste estudo', icon: <Copy size={16} />, onClick: criarObraDoEstudo },
    ] as ItemMenu[] : []),
    ...(p.tipo === 'obra' ? [{ l: 'Tratar como estudo', onClick: () => { if (confirm('Passar esta obra para Estudos?')) void salvar({ tipo: 'estudo', emCriacao: 0 }) } } as ItemMenu] : []),
    ...(p.tipo === 'fragmento' ? [
      { l: 'Transformar em obra', onClick: () => salvar({ tipo: 'obra', emCriacao: 1 }) },
      { l: 'Transformar em estudo', onClick: () => salvar({ tipo: 'estudo' }) },
    ] as ItemMenu[] : []),
    { sep: true, l: '' },
    { l: 'Excluir', icon: <Trash2 size={16} />, onClick: async () => { if (confirm(`Excluir ${p.tipo === 'estudo' ? 'este estudo' : p.tipo === 'fragmento' ? 'este fragmento' : 'esta obra'}?`)) { await excluir('entrada', p.id); nav('/obras') } } },
  ]
  const voltar = minhas[0] ? { to: `/obras/serie/${minhas[0].id}`, l: minhas[0].nome || 'Série' } : { to: p.tipo === 'estudo' ? '/obras?aba=estudos' : p.tipo === 'fragmento' ? '/obras?aba=fragmentos' : '/obras', l: 'Minhas obras' }

  return (
    <div className={'page peca-pagina' + (editando ? ' editando' : '')}>
      <div className="peca-topo">
        <Voltar to={voltar.to}>{voltar.l}</Voltar>
        <div style={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {editando
            ? <button className="btn sm primary" onClick={() => editar(false)}><Check size={14} />Pronto</button>
            : p.favorito ? <span className="peca-destaque" aria-label="Em destaque"><Heart size={15} fill="currentColor" /></span> : null}
          <Menu itens={menu} />
        </div>
      </div>

      {editando ? <EdicaoPeca p={p} series={series} salvar={salvar} recem={recem} /> : <>
        {p.fotos.length || p.tipo === 'fragmento' ? <GaleriaObra p={p} /> : <PrimeiraFoto p={p} salvar={salvar} />}

        <header className="peca-id">
          <p className="eyebrow">{[nome, p.ano].filter(Boolean).join(' · ')}{p.emCriacao ? ' · em criação' : ''}</p>
          {(p.titulo.trim() || p.tipo !== 'fragmento') && <h1>{tituloDe(p)}</h1>}
          {minhas.length > 0 && <p className="peca-series">{minhas.map((s, i) => <span key={s.id}>{i > 0 && ', '}<Link to={`/obras/serie/${s.id}`}>{s.nome || 'Série sem nome'}</Link></span>)}</p>}
          {p.tags.length > 0 && <p className="peca-tags">{p.tags.map((t) => '#' + t).join('  ')}</p>}
        </header>

        {p.tipo !== 'fragmento' && (!!p.emCriacao || !p.fotos.length) && <RefsDaObra p={p} />}

        {p.descricao?.trim() && <section className="peca-sec"><h2 className="peca-h">{p.tipo === 'fragmento' ? 'Anotação' : `Sobre ${p.tipo === 'obra' ? 'a obra' : 'o estudo'}`}</h2><TextoArtista texto={p.descricao} /></section>}

        {temMaterialidade(p) && <Materialidade p={p} />}

        <section className="peca-sec">
          <div className="peca-sec-h"><h2 className="peca-h">{p.tipo === 'obra' ? 'Diário da obra' : 'Diário'}</h2>{!p.observacoes.length && !registrar && <button className="link-sutil" onClick={() => setRegistrar(true)}>+ registrar</button>}</div>
          {(p.observacoes.length > 0 || registrar) && <Diario itens={p.observacoes} aberto={registrar && !p.observacoes.length} onChange={(v) => salvar({ observacoes: v })} vazio="" />}
        </section>

        {!!p.trajetoria?.length && <Trajetoria itens={p.trajetoria} />}

        {(p.tipo === 'fragmento' || (!p.emCriacao && p.fotos.length > 0)) && <RefsDaObra p={p} />}

        <section className="peca-sec">
          <Relacoes tipo="entrada" id={p.id} jaMostrado="referencia" />
        </section>

        <ArtistasParecidos key={p.id} ctx={'peca:' + p.id} fotos={p.fotos} titulo="Diálogos artísticos" />
      </>}
    </div>
  )
}

/** Fotos em destaque: a capa na proporção original e as outras abaixo. Tocar amplia em tela cheia. */
function GaleriaObra({ p }: { p: Peca }) {
  const [visor, setVisor] = useState<number>()
  if (!p.fotos.length) return null
  return (
    <div className="obra-galeria">
      <button className="obra-capa" onClick={() => setVisor(0)} aria-label="Ampliar foto"><Foto id={p.fotos[0]} alt={tituloDe(p)} style={{ objectFit: 'contain', height: 'auto', maxHeight: '78vh' }} /></button>
      {p.legendas?.[p.fotos[0]] && <p className="obra-legenda">{p.legendas[p.fotos[0]]}</p>}
      {p.fotos.length > 1 && <div className="obra-thumbs">{p.fotos.slice(1).map((f, i) => <button key={f} onClick={() => setVisor(i + 1)} aria-label={`Foto ${i + 2}`}><Foto id={f} tam="p" /></button>)}</div>}
      {visor != null && <Visor fotos={p.fotos} inicio={visor} legendas={p.legendas} onClose={() => setVisor(undefined)} />}
    </div>
  )
}

/** Materialidade: fechada por padrão, mostra só o que foi preenchido. */
function Materialidade({ p }: { p: Peca }) {
  const [aberta, setAberta] = useState(false)
  const linhas: [string, string][] = [
    ...MATERIALIDADE.map(([k, l]) => [l, (p[k] as string | undefined)?.trim() ?? ''] as [string, string]),
    ...(p.camposExtras ?? []).map((c) => [c.rotulo || 'Outro', c.valor] as [string, string]),
  ].filter(([, v]) => v)
  return (
    <section className="peca-sec">
      <button className="peca-sec-h peca-abrir" onClick={() => setAberta(!aberta)} aria-expanded={aberta}><h2 className="peca-h">Materialidade</h2><ChevronDown size={18} style={{ transform: aberta ? 'rotate(180deg)' : undefined }} /></button>
      {aberta && <>
        {linhas.length > 0 && <dl className="art-ficha">{linhas.map(([l, v]) => <div key={l} style={{ display: 'contents' }}><dt>{l}</dt><dd>{v}</dd></div>)}</dl>}
        {!!p.queimas?.length && <div className="peca-queimas">{p.queimas.map((q, i) => <p key={q.id}><span className="eyebrow">Queima {i + 1}{q.data ? ` · ${q.data}` : ''}</span><br />{[q.temperatura, q.atmosfera, q.cones].filter(Boolean).join(' · ')}{q.obs && <><br /><span className="faint">{q.obs}</span></>}</p>)}</div>}
        {p.obsTecnicas?.trim() && <TextoArtista texto={p.obsTecnicas} limite={500} />}
      </>}
    </section>
  )
}

/** Trajetória: a vida da obra depois de criada. */
function Trajetoria({ itens }: { itens: Acontecimento[] }) {
  return (
    <section className="peca-sec">
      <h2 className="peca-h">Trajetória</h2>
      <div className="trajetoria">{itens.map((a) => (
        <p key={a.id}><span className="eyebrow">{a.tipo}{a.data ? ` · ${a.data}` : ''}</span><br />{resumoAcontecimento({ ...a, data: undefined }) || a.texto}{resumoAcontecimento({ ...a, data: undefined }) && a.texto && <><br /><span className="faint">{a.texto}</span></>}</p>
      ))}</div>
    </section>
  )
}

/** Modo de edição: todos os campos, nenhum obrigatório. */
function EdicaoPeca({ p, series, salvar, recem }: { p: Peca; series: Serie[]; salvar: (x: Partial<Peca>) => unknown; recem: boolean }) {
  const ids = seriesDa(p)
  const [maisMat, setMaisMat] = useState(temMaterialidade(p))
  return (
    <div className="peca-edicao">
      <div className="ed-campo">
        <label>Título</label>
        <h1 style={{ margin: 0 }}><CampoTitulo valor={p.titulo} placeholder="Sem título" autoFocus={recem && !p.titulo} onSalvar={(v) => salvar({ titulo: v })} /></h1>
      </div>
      {p.tipo === 'obra' && <div className="ed-campo"><label>Situação</label><Situacao emCriacao={!!p.emCriacao} onChange={(v) => salvar({ emCriacao: v ? 1 : 0 })} /></div>}
      {p.tipo !== 'fragmento' && <div className="ed-campo"><label>Referências visuais</label><GradeRefs p={p} editar /></div>}
      <div className="ed-campo"><label>{p.tipo === 'obra' ? 'Fotos da obra' : 'Fotos'}</label><EditarFotos p={p} salvar={salvar} /></div>
      <div className="ed-grade">
        <div className="ed-campo"><label>Ano</label><CampoLivre valor={p.ano} placeholder="Ex.: 2024" onSalvar={(v) => salvar({ ano: v })} /></div>
      </div>

      {series.length > 0 && <div className="ed-campo">
        <label>Séries</label>
        <div className="chips wrap">{series.map((s) => {
          const on = ids.includes(s.id)
          return <button key={s.id} className={'chip' + (on ? ' on' : '')} onClick={() => salvar(comSeries(on ? ids.filter((x) => x !== s.id) : [...ids, s.id]))}>{s.nome || 'Série sem nome'}</button>
        })}</div>
      </div>}

      <div className="ed-campo"><label>Etiquetas</label><Tags value={p.tags} onChange={(v) => salvar({ tags: v })} /></div>

      <div className="ed-campo">
        <label>{p.tipo === 'fragmento' ? 'Anotação' : 'Sobre'}</label>
        <CampoLivre valor={p.descricao} multilinha rows={8} placeholder="Texto livre: descrição, poema, reflexão, história, palavras soltas… (**negrito**, *itálico*)" onSalvar={(v) => salvar({ descricao: v })} />
      </div>

      <section className="ed-bloco">
        <button className="peca-sec-h peca-abrir" onClick={() => setMaisMat(!maisMat)} aria-expanded={maisMat}><h2 className="peca-h">Materialidade</h2><ChevronDown size={18} style={{ transform: maisMat ? 'rotate(180deg)' : undefined }} /></button>
        {maisMat && <>
          <div className="ed-grade">{MATERIALIDADE.map(([k, l, ph]) => <div key={k} className="ed-campo"><label>{l}</label><CampoLivre valor={p[k] as string | undefined} placeholder={ph} onSalvar={(v) => salvar({ [k]: v })} /></div>)}</div>
          <Queimas itens={p.queimas ?? []} onChange={(v) => salvar({ queimas: v })} />
          <CamposExtras itens={p.camposExtras ?? []} onChange={(v) => salvar({ camposExtras: v })} />
          <div className="ed-campo"><label>Observações técnicas</label><CampoLivre valor={p.obsTecnicas} multilinha rows={3} onSalvar={(v) => salvar({ obsTecnicas: v })} /></div>
          <p className="faint" style={{ fontSize: 12.5 }}>Para ligar esmaltes, materiais e guias da Esmaltaria e da Biblioteca, use Conexões na página.</p>
        </>}
      </section>

      {p.tipo !== 'fragmento' && <EditarTrajetoria p={p} salvar={salvar} />}
    </div>
  )
}

/** Envio de fotos da peça, usado na leitura e na edição. */
function useEnvioFotos(p: Peca, salvar: (x: Partial<Peca>) => unknown) {
  const arq = useRef<HTMLInputElement>(null)
  const [enviando, setEnviando] = useState(false)
  async function enviar(e: ChangeEvent<HTMLInputElement>) {
    const fs = Array.from(e.target.files ?? []); e.target.value = ''
    if (!fs.length) return
    setEnviando(true)
    const ids: string[] = []
    for (const f of fs) { try { ids.push(await salvarArquivo(f, { tipo: 'entrada', id: p.id })) } catch { /* ignora a que falhar */ } }
    setEnviando(false)
    if (ids.length) await salvar({ fotos: [...p.fotos, ...ids] })
  }
  return { arq, enviando, enviar }
}

/** Obra que ainda não tem foto: um convite discreto, sem ocupar a página. */
function PrimeiraFoto({ p, salvar }: { p: Peca; salvar: (x: Partial<Peca>) => unknown }) {
  const { arq, enviando, enviar } = useEnvioFotos(p, salvar)
  return <>
    <button type="button" className="peca-sem-foto" disabled={enviando} onClick={() => arq.current?.click()}><ImagePlus size={17} strokeWidth={1.4} />{enviando ? 'Salvando…' : `Ainda sem foto ${p.tipo === 'obra' ? 'da obra' : 'do estudo'}. Adicionar`}</button>
    <input ref={arq} type="file" accept="image/*" multiple hidden onChange={enviar} />
  </>
}

/** Fotos: escolher a capa, reorganizar, legendar, tirar e adicionar. */
function EditarFotos({ p, salvar }: { p: Peca; salvar: (x: Partial<Peca>) => unknown }) {
  const { arq, enviando, enviar } = useEnvioFotos(p, salvar)
  const fotos = p.fotos
  const trocar = (i: number, j: number) => { const n = [...fotos]; [n[i], n[j]] = [n[j], n[i]]; return salvar({ fotos: n }) }
  return (
    <div className="ed-fotos">
      {fotos.map((f, i) => (
        <div key={f} className={'ed-foto' + (i === 0 ? ' e-capa' : '')}>
          <span className="ph"><Foto id={f} tam="p" /></span>
          {i === 0 ? <span className="ed-capa-selo"><Star size={12} fill="currentColor" />capa</span> : null}
          <div className="ed-foto-acoes">
            {i > 0 && <button className="iconbtn" aria-label="Usar como capa" onClick={() => salvar({ fotos: [f, ...fotos.filter((x) => x !== f)] })}><Star size={14} /></button>}
            <button className="iconbtn" aria-label="Mover para trás" disabled={!i} onClick={() => trocar(i, i - 1)}><ArrowLeft size={14} /></button>
            <button className="iconbtn" aria-label="Mover para frente" disabled={i === fotos.length - 1} onClick={() => trocar(i, i + 1)}><ArrowRight size={14} /></button>
            <button className="iconbtn" aria-label="Tirar foto" onClick={() => { if (confirm('Tirar esta foto da obra? (o arquivo continua guardado se for usado em outro lugar)')) void salvar({ fotos: fotos.filter((x) => x !== f) }) }}><X size={14} /></button>
          </div>
          <CampoLivre valor={p.legendas?.[f]} placeholder="Legenda (opcional)" rotulo={`Legenda da foto ${i + 1}`} onSalvar={(v) => { const l = { ...(p.legendas ?? {}) }; if (v) l[f] = v; else delete l[f]; return salvar({ legendas: l }) }} />
        </div>
      ))}
      <button className="ed-foto ed-add" disabled={enviando} onClick={() => arq.current?.click()}><ImagePlus size={20} strokeWidth={1.3} /><span>{enviando ? 'Salvando…' : 'Adicionar fotos'}</span></button>
      <input ref={arq} type="file" accept="image/*" multiple hidden onChange={enviar} />
    </div>
  )
}

function Queimas({ itens, onChange }: { itens: QueimaPeca[]; onChange: (v: QueimaPeca[]) => unknown }) {
  const mudar = (id: string, x: Partial<QueimaPeca>) => onChange(itens.map((q) => (q.id === id ? { ...q, ...x } : q)))
  return (
    <div className="ed-campo">
      <label>Registros de queima</label>
      {itens.map((q, i) => (
        <div key={q.id} className="ed-item">
          <span className="eyebrow">Queima {i + 1}</span>
          <div className="ed-grade">
            <CampoLivre valor={q.temperatura} placeholder="Temperatura" onSalvar={(v) => mudar(q.id, { temperatura: v })} />
            <CampoLivre valor={q.atmosfera} placeholder="Atmosfera" onSalvar={(v) => mudar(q.id, { atmosfera: v })} />
            <CampoLivre valor={q.cones} placeholder="Cones" onSalvar={(v) => mudar(q.id, { cones: v })} />
            <CampoLivre valor={q.data} placeholder="Quando" onSalvar={(v) => mudar(q.id, { data: v })} />
          </div>
          <CampoLivre valor={q.obs} placeholder="Observação" onSalvar={(v) => mudar(q.id, { obs: v })} />
          <button className="link-sutil" onClick={() => onChange(itens.filter((x) => x.id !== q.id))}>tirar esta queima</button>
        </div>
      ))}
      <button className="btn sm" onClick={() => onChange([...itens, { id: uid() }])}><Plus size={14} />Queima</button>
    </div>
  )
}

function CamposExtras({ itens, onChange }: { itens: { rotulo: string; valor: string }[]; onChange: (v: { rotulo: string; valor: string }[]) => unknown }) {
  const mudar = (i: number, x: Partial<{ rotulo: string; valor: string }>) => onChange(itens.map((c, k) => (k === i ? { ...c, ...x } : c)))
  return (
    <div className="ed-campo">
      <label>Campos seus</label>
      {itens.map((c, i) => (
        <div key={i} className="ed-extra">
          <CampoLivre valor={c.rotulo} placeholder="Nome do campo" onSalvar={(v) => mudar(i, { rotulo: v ?? '' })} />
          <CampoLivre valor={c.valor} placeholder="Valor" onSalvar={(v) => mudar(i, { valor: v ?? '' })} />
          <button className="iconbtn" aria-label="Tirar campo" onClick={() => onChange(itens.filter((_, k) => k !== i))}><X size={14} /></button>
        </div>
      ))}
      <button className="btn sm" onClick={() => onChange([...itens, { rotulo: '', valor: '' }])}><Plus size={14} />Campo</button>
    </div>
  )
}

/** Trajetória editável. O "Destino" antigo já aparece aqui como um acontecimento. */
function EditarTrajetoria({ p, salvar }: { p: Peca; salvar: (x: Partial<Peca>) => unknown }) {
  const itens = p.trajetoria ?? []
  const gravar = (v: Acontecimento[]) => salvar({ trajetoria: v })
  const mudar = (id: string, x: Partial<Acontecimento>) => gravar(itens.map((a) => (a.id === id ? { ...a, ...x } : a)))
  return (
    <section className="ed-bloco">
      <h2 className="peca-h">Trajetória</h2>
      <p className="faint" style={{ fontSize: 12.5, marginTop: 0 }}>Exposições, publicações, onde a obra está, coleções, doações, restaurações…</p>
      {itens.map((a) => (
        <div key={a.id} className="ed-item">
          <div className="chips wrap">{TIPOS_ACONTECIMENTO.map((t) => <button key={t} className={'chip' + (a.tipo === t ? ' on' : '')} onClick={() => mudar(a.id, { tipo: t })}>{t}</button>)}</div>
          <div className="ed-grade">
            <CampoLivre valor={a.titulo} placeholder="Nome (ex.: título da exposição)" onSalvar={(v) => mudar(a.id, { titulo: v })} />
            <CampoLivre valor={a.local} placeholder="Onde" onSalvar={(v) => mudar(a.id, { local: v })} />
            <CampoLivre valor={a.data} placeholder="Quando" onSalvar={(v) => mudar(a.id, { data: v })} />
          </div>
          <CampoLivre valor={a.texto} multilinha rows={2} placeholder="Observação" onSalvar={(v) => mudar(a.id, { texto: v })} />
          <button className="link-sutil" onClick={() => { if (confirm('Tirar este acontecimento?')) void gravar(itens.filter((x) => x.id !== a.id)) }}>tirar</button>
        </div>
      ))}
      <button className="btn sm" onClick={() => gravar([...itens, { id: uid(), tipo: 'Exposição' }])}><Plus size={14} />Acontecimento</button>
    </section>
  )
}

/** Referências visuais da peça (escolhidas aqui, levadas do Acervo de Referências ou por Conexões). */
function RefsDaObra({ p }: { p: Peca }) {
  return (
    <section className="peca-sec">
      <h2 className="peca-h">Referências visuais</h2>
      <GradeRefs p={p} />
    </section>
  )
}
function GradeRefs({ p, editar }: { p: Peca; editar?: boolean }) {
  const [visor, setVisor] = useState<number>()
  const [add, setAdd] = useState(false)
  const mapa = useRefsDasPecas([p.id])
  if (!mapa) return null
  const refs = mapa.get(p.id) ?? []
  return (
    <>
      {refs.length > 0 && <div className="peca-refs" style={{ marginBottom: 10 }}>
        {refs.map((r, i) => (
          <div key={r.id} className="peca-ref">
            <button type="button" aria-label={`Ampliar ${r.titulo || 'referência'}`} onClick={() => setVisor(i)}><ImgRef r={r} /></button>
            {editar && <button type="button" className="iconbtn" aria-label="Tirar referência da obra" onClick={() => { if (confirm('Tirar esta referência daqui? Ela continua guardada em Referências.')) void desligarRef(p.id, r.id) }}><X size={14} /></button>}
          </div>
        ))}
      </div>}
      <button type="button" className="btn sm" onClick={() => setAdd(true)}><Plus size={14} />Adicionar referências</button>
      {add && <AdicionarRefs pecaId={p.id} titulo={p.titulo} ja={refs.map((r) => r.id)} onClose={() => setAdd(false)} />}
      {visor != null && <VisorRefs lista={refs} inicio={visor} onClose={() => setVisor(undefined)} />}
    </>
  )
}

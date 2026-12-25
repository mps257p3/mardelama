import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, ImagePlus, Images, Search, X } from 'lucide-react'
import { db } from '../../db/schema'
import { vivos } from '../../lib/artistas'
import { salvarArquivo } from '../../db/files'
import { Foto } from '../../ui/form'
import { Sheet } from '../../ui/Sheet'
import { ImgRef, temImagem } from '../ref/ImgRef'
import { comSeries, novaPeca } from './comum'
import { ligarRefs } from './refsObra'

interface Escolha { refs: string[]; fotos: string[] }
const VAZIA: Escolha = { refs: [], fotos: [] }
const LEVA = 30
const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Escolha de referências visuais: das já guardadas em Referências ou fotos enviadas agora. */
function EscolhaRefs({ valor, onChange, ignorar = [], aberta = false, onOcupado }: { valor: Escolha; onChange: (f: (v: Escolha) => Escolha) => void; ignorar?: string[]; aberta?: boolean; onOcupado: (v: boolean) => void }) {
  const [ver, setVer] = useState(aberta)
  const [q, setQ] = useState('')
  const [n, setN] = useState(LEVA)
  const [enviando, setEnviando] = useState(false)
  const [falhas, setFalhas] = useState(0)
  const arq = useRef<HTMLInputElement>(null)
  const todas = useLiveQuery(async () => vivos(await db.referencias.toArray()).filter(temImagem).sort((a, b) => b.criadoEm - a.criadoEm), [], undefined)
  const grupos = useLiveQuery(async () => new Map((await db.grupos.toArray()).map((g) => [g.id, g.nome])), [], new Map<string, string>())
  const porId = useMemo(() => new Map((todas ?? []).map((r) => [r.id, r])), [todas])
  const termo = semAcento(q.trim())
  const lista = useMemo(() => (todas ?? []).filter((r) => !ignorar.includes(r.id) && (!termo || semAcento([r.titulo, r.autor, ...(r.tags ?? []), ...(r.grupos ?? []).map((g) => grupos.get(g))].filter(Boolean).join(' ')).includes(termo))),
    [todas, termo, grupos, ignorar.join()]) // eslint-disable-line react-hooks/exhaustive-deps
  const alternar = (id: string) => onChange((v) => ({ ...v, refs: v.refs.includes(id) ? v.refs.filter((x) => x !== id) : [...v.refs, id] }))

  return (
    <div className="esc-refs">
      {(valor.refs.length > 0 || valor.fotos.length > 0) && <div className="diario-fotos">
        {valor.refs.map((id) => { const r = porId.get(id); return r && <span key={id} className="diario-foto"><ImgRef r={r} /><button type="button" aria-label="Tirar referência" onClick={() => alternar(id)}><X size={12} /></button></span> })}
        {valor.fotos.map((f) => <span key={f} className="diario-foto"><Foto id={f} tam="p" /><button type="button" aria-label="Tirar referência" onClick={() => onChange((v) => ({ ...v, fotos: v.fotos.filter((x) => x !== f) }))}><X size={12} /></button></span>)}
      </div>}
      <div className="esc-refs-botoes">
        <button type="button" className="btn sm" disabled={enviando} onClick={() => arq.current?.click()}><ImagePlus size={15} />{enviando ? 'Salvando…' : 'Enviar imagens'}</button>
        <button type="button" className="btn sm" aria-expanded={ver} onClick={() => setVer(!ver)}><Images size={15} />{ver ? 'Fechar Referências' : 'Minhas Referências'}</button>
      </div>
      {falhas > 0 && <p className="faint esc-refs-nota">{falhas === 1 ? 'Uma imagem não pôde ser salva.' : `${falhas} imagens não puderam ser salvas.`} Tente enviar de novo.</p>}
      <input ref={arq} type="file" accept="image/*" multiple hidden onChange={async (e) => {
        const fs = Array.from(e.target.files ?? []); e.target.value = ''
        if (!fs.length) return
        setEnviando(true); onOcupado(true); setFalhas(0)
        const ids: string[] = []; let ruins = 0
        for (const f of fs) { try { ids.push(await salvarArquivo(f)) } catch { ruins++ } }
        onChange((v) => ({ ...v, fotos: [...new Set([...v.fotos, ...ids])] }))
        setFalhas(ruins); setEnviando(false); onOcupado(false)
      }} />
      {ver && todas && <>
        <div className="search esc-refs-busca"><Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} /><input className="input" style={{ paddingLeft: 40 }} placeholder="Título, autor, etiqueta ou grupo" value={q} onChange={(e) => { setQ(e.target.value); setN(LEVA) }} /></div>
        {!lista.length && <p className="faint esc-refs-nota">{termo ? `Nenhuma referência para “${q}”.` : 'Nenhuma referência com imagem para escolher.'}</p>}
        <div className="esc-refs-grade">{lista.slice(0, n).map((r) => {
          const on = valor.refs.includes(r.id)
          return <button key={r.id} type="button" className={'trazer-item' + (on ? ' on' : '')} aria-pressed={on} aria-label={r.titulo || 'Referência'} onClick={() => alternar(r.id)}>
            <span className="ph"><ImgRef r={r} />{on && <span className="marca"><Check size={16} strokeWidth={3} /></span>}</span>
          </button>
        })}</div>
        {lista.length > n && <button type="button" className="link-sutil" onClick={() => setN(n + LEVA)}>ver mais</button>}
      </>}
    </div>
  )
}

/** Começar uma obra antes de ela existir: um nome, as referências visuais, ou os dois. */
export function NovaObra({ serieId, onClose }: { serieId?: string; onClose: () => void }) {
  const nav = useNavigate()
  const [titulo, setTitulo] = useState('')
  const [escolha, setEscolha] = useState<Escolha>(VAZIA)
  const [pronta, setPronta] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const pode = !!titulo.trim() || escolha.refs.length > 0 || escolha.fotos.length > 0
  async function criar() {
    if (!pode || ocupado || salvando) return
    setSalvando(true)
    try {
      const id = await novaPeca({ tipo: 'obra', titulo: titulo.trim(), emCriacao: pronta ? 0 : 1, ...(serieId ? comSeries([serieId]) : {}) })
      await ligarRefs(id, escolha.refs, escolha.fotos, titulo)
      onClose()
      nav(`/obras/peca/${id}${pronta ? '?editar=1' : ''}`)
    } finally { setSalvando(false) }
  }
  return (
    <Sheet label="Nova obra" alto onClose={onClose}>
      <h3 style={{ margin: '4px 0 14px' }}>Nova obra</h3>
      <div className="nova-obra">
        <div className="ed-campo"><label htmlFor="nova-obra-nome">Nome</label>
          <input id="nova-obra-nome" className="input" autoFocus placeholder="Pode ser provisório" value={titulo} onChange={(e) => setTitulo(e.target.value)} /></div>
        <div className="ed-campo"><label>Situação</label><Situacao emCriacao={!pronta} onChange={(v) => setPronta(!v)} /></div>
        <div className="ed-campo"><label>Referências visuais</label><EscolhaRefs valor={escolha} onChange={setEscolha} onOcupado={setOcupado} /></div>
      </div>
      <div className="trazer-rodape">
        <button className="btn" onClick={onClose}>Cancelar</button>
        <button className="btn primary" disabled={!pode || ocupado || salvando} onClick={criar}>{pronta ? 'Criar obra' : 'Começar obra'}</button>
      </div>
    </Sheet>
  )
}

/** Acrescentar referências visuais a uma peça que já existe. */
export function AdicionarRefs({ pecaId, titulo, ja, onClose }: { pecaId: string; titulo: string; ja: string[]; onClose: () => void }) {
  const [escolha, setEscolha] = useState<Escolha>(VAZIA)
  const [ocupado, setOcupado] = useState(false)
  const nada = !escolha.refs.length && !escolha.fotos.length
  return (
    <Sheet label="Adicionar referências" alto onClose={onClose}>
      <h3 style={{ margin: '4px 0 14px' }}>Adicionar referências</h3>
      <EscolhaRefs valor={escolha} onChange={setEscolha} ignorar={ja} aberta onOcupado={setOcupado} />
      <div className="trazer-rodape">
        <button className="btn" onClick={onClose}>Cancelar</button>
        <button className="btn primary" disabled={nada || ocupado} onClick={async () => { setOcupado(true); try { await ligarRefs(pecaId, escolha.refs, escolha.fotos, titulo); onClose() } finally { setOcupado(false) } }}>Adicionar</button>
      </div>
    </Sheet>
  )
}

/** Em criação ou no acervo: as duas opções à vista, sem precisar adivinhar o que o botão faz. */
export function Situacao({ emCriacao, onChange }: { emCriacao: boolean; onChange: (emCriacao: boolean) => unknown }) {
  return (
    <div className="chips" role="group" aria-label="Situação">
      <button type="button" className={'chip' + (emCriacao ? ' on' : '')} aria-pressed={emCriacao} onClick={() => onChange(true)}>Em criação</button>
      <button type="button" className={'chip' + (emCriacao ? '' : ' on')} aria-pressed={!emCriacao} onClick={() => onChange(false)}>Pronta, no acervo</button>
    </div>
  )
}

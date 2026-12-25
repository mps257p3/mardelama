import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { CalendarDays, ImagePlus, Pencil, Trash2, X } from 'lucide-react'
import { db, novo, uid, type Acontecimento, type Base, type Observacao, type Peca, type Serie } from '../../db/schema'
import { emCriacaoDe } from '../../lib/emCriacao'
import { salvarArquivo } from '../../db/files'
import { Foto } from '../../ui/form'
import { Visor } from '../../ui/GaleriaFotos'

/** Campos de materialidade: chave, rótulo e exemplo. */
export const MATERIALIDADE: [keyof Peca, string, string][] = [
  ['argila', 'Argila ou massa', 'Ex.: terracota, grês branco'],
  ['dimensoes', 'Dimensões', 'Ex.: 32 × 18 × 12 cm'],
  ['peso', 'Peso', 'Ex.: 1,2 kg'],
  ['tecnica', 'Técnica de construção', 'Ex.: placas, torno, acordelado'],
  ['superficie', 'Tratamento de superfície', 'Ex.: brunido, texturizado'],
  ['esmaltes', 'Esmaltes', ''],
  ['engobes', 'Engobes', ''],
  ['pigmentos', 'Pigmentos e óxidos', ''],
  ['outrosMateriais', 'Outros materiais', 'Ex.: ouro, madeira, fio'],
  ['queima', 'Temperatura de queima', 'Ex.: 1240 °C'],
  ['atmosfera', 'Atmosfera de queima', 'Ex.: oxidação, redução'],
  ['cones', 'Cones pirométricos', 'Ex.: cone 6'],
]

export type TipoPeca = Peca['tipo']
export const NOME_TIPO: Record<TipoPeca, string> = { obra: 'Obra', estudo: 'Estudo', fragmento: 'Fragmento' }

/** Séries de uma peça (várias, ou a única das versões antigas). */
export const seriesDa = (p: Pick<Peca, 'serieIds' | 'serieId'>): string[] => p.serieIds ?? (p.serieId ? [p.serieId] : [])
/** Grava as séries mantendo o campo antigo (primeira série) para as versões anteriores do app. */
export const comSeries = (ids: string[]): Partial<Peca> => ({ serieIds: ids, serieId: ids[0] })

/**
 * Registros vindos de versões antigas podem não ter todos os campos: completa sem alterar o que foi gravado.
 * "Em criação" e "Trajetória" nascem das etapas e do destino antigos quando ainda não foram escolhidos.
 */
export const normPeca = (p: Peca): Peca => ({
  ...p,
  titulo: p.titulo ?? '',
  tipo: p.tipo ?? 'obra',
  fotos: p.fotos ?? [],
  observacoes: p.observacoes ?? [],
  tags: p.tags ?? [],
  serieIds: seriesDa(p),
  emCriacao: emCriacaoDe(p),
  trajetoria: p.trajetoria ?? (p.destino?.trim() ? [{ id: 'destino', tipo: 'Outro', texto: p.destino.trim() }] : []),
})
export const normSerie = (s: Serie): Serie => ({ ...s, nome: s.nome ?? '', observacoes: s.observacoes ?? [], tags: s.tags ?? [], fotos: s.fotos ?? [] })
export const tituloDe = (p: { titulo?: string }) => p.titulo?.trim() || 'Sem título'

/** Obra nova nasce em criação; só vai para o acervo quando o artista disser. */
export async function novaPeca(dados: Partial<Peca> = {}) {
  const p = novo({ titulo: '', tipo: 'obra', fotos: [], observacoes: [], tags: [], ...((dados.tipo ?? 'obra') === 'obra' ? { emCriacao: 1 } : {}), ...dados } as Omit<Peca, keyof Base>)
  await db.entrada.add(p)
  return p.id
}
export async function novaSerie(nome = '') {
  const s = novo({ nome, observacoes: [], tags: [], fotos: [] } as Omit<Serie, keyof Base>)
  await db.projetos.add(s)
  return s.id
}

/** Título que se edita direto: grava ao sair do campo ou ao apertar Enter. */
export function CampoTitulo({ valor, onSalvar, placeholder, autoFocus }: { valor: string; onSalvar: (v: string) => unknown; placeholder: string; autoFocus?: boolean }) {
  const [v, setV] = useState(valor)
  const editando = useRef(false)
  useEffect(() => { if (!editando.current) setV(valor) }, [valor])
  const gravar = () => { editando.current = false; if (v.trim() !== valor) void onSalvar(v.trim()) }
  return <input className="campo-titulo" value={v} placeholder={placeholder} autoFocus={autoFocus} aria-label={placeholder}
    onFocus={() => { editando.current = true }} onChange={(e) => setV(e.target.value)} onBlur={gravar}
    onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
}

/** Campo de texto que grava ao sair (para os formulários de edição). */
export function CampoLivre({ valor, onSalvar, placeholder, multilinha, rows = 3, rotulo }: { valor?: string; onSalvar: (v: string | undefined) => unknown; placeholder?: string; multilinha?: boolean; rows?: number; rotulo?: string }) {
  const [v, setV] = useState(valor ?? '')
  const editando = useRef(false)
  useEffect(() => { if (!editando.current) setV(valor ?? '') }, [valor])
  const gravar = () => { editando.current = false; const t = multilinha ? v.replace(/\s+$/, '') : v.trim(); if (t !== (valor ?? '')) void onSalvar(t || undefined) }
  const comum = { className: 'input', value: v, placeholder, 'aria-label': rotulo ?? placeholder, onFocus: () => { editando.current = true }, onBlur: gravar }
  return multilinha
    ? <textarea {...comum} rows={rows} onChange={(e) => setV(e.target.value)} />
    : <input {...comum} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }} />
}

/** Negrito (**texto**) e itálico (*texto* ou _texto_) dentro de uma linha; o resto fica exatamente como foi escrito. */
function enfase(linha: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /(\*\*[^*\n]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/g
  let i = 0, m: RegExpExecArray | null, k = 0
  while ((m = re.exec(linha))) {
    if (m.index > i) out.push(linha.slice(i, m.index))
    const t = m[0]
    out.push(t.startsWith('**') ? <strong key={k++}>{t.slice(2, -2)}</strong> : <em key={k++}>{t.slice(1, -1)}</em>)
    i = m.index + t.length
  }
  if (i < linha.length) out.push(linha.slice(i))
  return out
}

/** Texto do artista, preservando parágrafos, quebras de linha e espaços. Longo: mostra o começo e abre por inteiro. */
export function TextoArtista({ texto, limite = 900 }: { texto: string; limite?: number }) {
  const [aberto, setAberto] = useState(false)
  const longo = texto.length > limite * 1.2
  const mostrar = longo && !aberto ? texto.slice(0, texto.lastIndexOf('\n', limite) > limite * 0.5 ? texto.lastIndexOf('\n', limite) : limite) : texto
  return (
    <div className="texto-artista">
      {mostrar.split('\n').map((l, i, xs) => <Fragment key={i}>{enfase(l)}{i < xs.length - 1 && <br />}</Fragment>)}
      {longo && !aberto && <>… <button className="link-sutil" onClick={() => setAberto(true)}>continuar lendo</button></>}
    </div>
  )
}

const quando = (t: number) => new Date(t).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })
const quandoAprox = (t: number) => new Date(t).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
export const dataRegistro = (o: Observacao) => (o.semData ? 'por volta de ' + quandoAprox(o.data) : quando(o.data))
const paraInput = (t: number) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const deInput = (s: string) => (s ? Date.parse(s + 'T12:00:00') : NaN)

/** Diário: memória livre da relação com a obra. Registros com data editável, retroativos ou sem data precisa. */
export function Diario({ itens, onChange, vazio = 'Nada registrado ainda.', aberto = true }: { itens: Observacao[]; onChange: (v: Observacao[]) => unknown; vazio?: string; aberto?: boolean }) {
  const [novoAberto, setNovoAberto] = useState(aberto)
  const [texto, setTexto] = useState('')
  const [fotos, setFotos] = useState<string[]>([])
  const [data, setData] = useState('')
  const [semData, setSemData] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [editar, setEditar] = useState<string>()
  const [visor, setVisor] = useState<{ fotos: string[]; i: number }>()
  const arq = useRef<HTMLInputElement>(null)
  const ordem = [...itens].sort((a, b) => b.data - a.data)
  async function registrar() {
    if (!texto.trim() && !fotos.length) return
    const t = deInput(data)
    await onChange([...itens, { id: uid(), data: Number.isNaN(t) ? Date.now() : t, texto: texto.trim(), fotos, ...(semData ? { semData: true } : {}) }])
    setTexto(''); setFotos([]); setData(''); setSemData(false)
    if (!aberto) setNovoAberto(false)
  }
  const mudar = (id: string, x: Partial<Observacao>) => onChange(itens.map((o) => (o.id === id ? { ...o, ...x } : o)))
  return (
    <div className="diario">
      {novoAberto ? (
        <div className="diario-novo">
          <textarea className="input" rows={2} placeholder="O que aconteceu, o que observei, o que descobri…" value={texto} onChange={(e) => setTexto(e.target.value)} />
          {fotos.length > 0 && <div className="diario-fotos">{fotos.map((f) => <span key={f} className="diario-foto"><Foto id={f} tam="p" /><button aria-label="Tirar foto" onClick={() => setFotos(fotos.filter((x) => x !== f))}><X size={12} /></button></span>)}</div>}
          <div className="diario-quando">
            <CalendarDays size={14} />
            <input type="date" className="input" value={data} onChange={(e) => setData(e.target.value)} aria-label="Data do registro (vazio: hoje)" />
            <label><input type="checkbox" checked={semData} onChange={(e) => setSemData(e.target.checked)} /> sem data precisa</label>
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            {!aberto && <button className="btn sm" onClick={() => setNovoAberto(false)}>Cancelar</button>}
            <button className="btn sm" disabled={salvando} onClick={() => arq.current?.click()}><ImagePlus size={14} />{salvando ? 'Salvando…' : 'Foto'}</button>
            <button className="btn sm primary" disabled={!texto.trim() && !fotos.length} onClick={registrar}>Registrar</button>
          </div>
          <input ref={arq} type="file" accept="image/*" multiple hidden onChange={async (e) => {
            const fs = Array.from(e.target.files ?? []); e.target.value = ''
            if (!fs.length) return
            setSalvando(true)
            const ids: string[] = []
            for (const f of fs) { try { ids.push(await salvarArquivo(f)) } catch { /* ignora a que falhar */ } }
            setFotos((x) => [...x, ...ids]); setSalvando(false)
          }} />
        </div>
      ) : <button className="link-sutil" onClick={() => setNovoAberto(true)}>+ Novo registro</button>}
      {ordem.length === 0 && aberto && <p className="faint" style={{ fontSize: 13.5 }}>{vazio}</p>}
      {ordem.map((o) => (
        <article key={o.id} className="diario-item">
          {editar === o.id ? (
            <div className="diario-quando">
              <CalendarDays size={14} />
              <input type="date" className="input" defaultValue={paraInput(o.data)} onChange={(e) => { const t = deInput(e.target.value); if (!Number.isNaN(t)) void mudar(o.id, { data: t }) }} aria-label="Data do registro" />
              <label><input type="checkbox" checked={!!o.semData} onChange={(e) => mudar(o.id, { semData: e.target.checked || undefined })} /> sem data precisa</label>
              <button className="btn sm" onClick={() => setEditar(undefined)}>Pronto</button>
            </div>
          ) : (
            <div className="diario-data">{dataRegistro(o)}
              <span style={{ display: 'flex', gap: 2 }}>
                <button className="iconbtn" aria-label="Mudar a data" onClick={() => setEditar(o.id)}><Pencil size={12} /></button>
                <button className="iconbtn" aria-label="Apagar registro" onClick={async () => { if (confirm('Apagar este registro?')) await onChange(itens.filter((x) => x.id !== o.id)) }}><Trash2 size={13} /></button>
              </span>
            </div>
          )}
          {editar === o.id
            ? <CampoLivre valor={o.texto} multilinha rows={3} rotulo="Texto do registro" onSalvar={(v) => mudar(o.id, { texto: v ?? '' })} />
            : o.texto && <TextoArtista texto={o.texto} limite={600} />}
          {!!o.fotos?.length && <div className="diario-fotos">{o.fotos.map((f, i) => <button key={f} className="diario-foto" onClick={() => setVisor({ fotos: o.fotos!, i })}><Foto id={f} tam="p" /></button>)}</div>}
        </article>
      ))}
      {visor && <Visor fotos={visor.fotos} inicio={visor.i} onClose={() => setVisor(undefined)} />}
    </div>
  )
}

/** Cartão das grades: só a foto, o título, o ano e a série. */
export function CartaoPeca({ p, series }: { p: Peca; series?: Map<string, Serie> }) {
  const nomes = seriesDa(p).map((id) => series?.get(id)?.nome).filter(Boolean)
  const texto = !p.fotos[0] && p.tipo === 'fragmento' ? (p.descricao ?? p.observacoes[0]?.texto ?? '') : ''
  return (
    <>
      <span className={'ph' + (texto ? ' ph-texto' : '')}>{p.fotos[0] ? <Foto id={p.fotos[0]} tam="p" /> : texto ? <span className="frag-texto">{texto.slice(0, 220)}</span> : <span className="obra-sem"><span>Sem foto</span></span>}</span>
      {(p.titulo?.trim() || p.tipo !== 'fragmento') && <span className="t">{tituloDe(p)}</span>}
      {(p.ano || nomes.length > 0) && <span className="s">{[p.ano, nomes.join(', ')].filter(Boolean).join(' · ')}</span>}
    </>
  )
}

/** Texto curto de um acontecimento da Trajetória. */
export const resumoAcontecimento = (a: Acontecimento) => [a.titulo, a.local, a.data].filter(Boolean).join(' · ')

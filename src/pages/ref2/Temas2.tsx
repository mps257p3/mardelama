import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUp, Check, Eye, EyeOff, Images, Merge, Pencil, Pin, Plus, SlidersHorizontal, Trash2, X } from 'lucide-react'
import { useGrupos, useReferencias } from '../../db/hooks'
import type { Grupo, Referencia } from '../../db/schema'
import { definirAjuste, useAjuste } from '../../db/settings'
import { CHAVE_ORDEM_PASTAS } from '../../lib/pinterestConta'
import { normaliza } from '../../lib/filtros'
import type { Nivel } from '../../lib/ref2'
import {
  aceitarSugestao, analisarConteudo, ancorasDoTema, apagarTema, colecoesDoPinterest, colecoesDoTema, combinarTemas, criarTema, editarTema, esteticaDo,
  ignorarSugestao, interesseDo, moverTema, ordenarTemas, ordenarTemasPor, refsDoTema, CHAVE_ORDEM_TEMAS, type OrdemTemas, sincronizarTemas, subtemasDe, useTemas, type Tema,
} from '../../lib/temas2'
import { Sheet } from '../../ui/Sheet'
import { useToast } from '../../ui/toast'
import { ImgRef, temImagem } from '../ref/ImgRef'
import { BASE2 } from './Topo2'

export const NIVEIS_EST: [Nivel, string][] = [[0, 'Nenhuma'], [1, 'Baixa'], [2, 'Média'], [3, 'Alta']]
export const NIVEIS_INT: [Nivel, string][] = [[0, 'Nenhum'], [1, 'Baixo'], [2, 'Médio'], [3, 'Alto']]

/** Seletor de quatro níveis (Nenhum, Baixo, Médio, Alto). */
export function SeletorNivel({ valor, niveis, onMudar }: { valor: Nivel; niveis: [Nivel, string][]; onMudar: (n: Nivel) => void }) {
  return <div className="seg ref2-nivel">{niveis.map(([n, nl]) => <button key={n} className={valor === n ? 'on' : ''} onClick={() => onMudar(n)}>{nl}</button>)}</div>
}

/** Capa do tema: a escolhida à mão ou o pin mais recente das coleções do tema. */
export function capaDoTema(t: Tema, rs: Referencia[]) {
  const escolhida = t.capa ? rs.find((r) => r.id === t.capa && temImagem(r)) : undefined
  return escolhida ?? [...rs].filter(temImagem).sort((a, b) => b.atualizadoEm - a.atualizadoEm)[0]
}

/** Dados de todos os temas de uma vez, só com o que já está no aparelho (contagem e capa; nenhuma leitura de imagem). */
export function useDadosTemas() {
  const e = useTemas()
  const grupos = useGrupos()
  const refs = useReferencias()
  return useMemo(() => {
    if (!e || !refs) return undefined
    const nomeG = new Map(grupos.map((g) => [g.id, g.nome]))
    const cache = new Map<string, ReturnType<typeof calc>>()
    const calc = (t: Tema) => {
      const cols = colecoesDoTema(t, e.lista)
      const ancoras = ancorasDoTema(t, cols.map((c) => nomeG.get(c) ?? ''))
      const { daColecao, doAssunto } = refsDoTema({ ...t, colecoes: cols }, refs, ancoras)
      return { cols, ancoras, daColecao, doAssunto, capa: capaDoTema(t, daColecao.length ? daColecao : doAssunto) }
    }
    const dados = (t: Tema) => { let x = cache.get(t.id); if (!x) { x = calc(t); cache.set(t.id, x) } return x }
    return { e, grupos, refs, nomeG, dados }
  }, [e, grupos, refs])
}

/** Sugestões de classificação pelo conteúdo: coleções que falam de um assunto cujo tema ainda não as inclui. */
export function useSugestoes() {
  const d = useDadosTemas()
  return useMemo(() => {
    if (!d) return []
    const ign = new Set(d.e.ignoradas ?? [])
    const usados = new Set(d.e.lista.flatMap((t) => t.colecoes))
    const porGrupo = new Map<string, Referencia[]>()
    for (const r of d.refs) if (!r.excluido) for (const g of r.grupos) porGrupo.set(g, [...(porGrupo.get(g) ?? []), r])
    const out: { grupo: Grupo; assunto: string; nome: string; n: number; tot: number }[] = []
    for (const g of colecoesDoPinterest(d.grupos, d.refs)) {
      if (!usados.has(g.id)) continue // só coleções que já estão em temas (as outras entram sozinhas)
      const rs = porGrupo.get(g.id) ?? []
      for (const a of analisarConteudo(g.nome, rs)) {
        if (a.frac < .2 || a.n < 2 || ign.has(g.id + ':' + a.assunto)) continue
        const t = d.e.lista.find((x) => x.assunto === a.assunto)
        if (t?.colecoes.includes(g.id)) continue
        out.push({ grupo: g, assunto: a.assunto, nome: a.nome, n: a.n, tot: rs.length })
      }
    }
    return out.sort((a, b) => b.n / b.tot - a.n / a.tot).slice(0, 12)
  }, [d])
}

/** Grade dos temas (modo Temas do Descobrir): só dados locais, 2 colunas, capas quadradas. */
export function GradeTemas() {
  const d = useDadosTemas()
  const [organizar, setOrganizar] = useState(false)
  const [novo, setNovo] = useState(false)
  const ordem = useAjuste<OrdemTemas>(CHAVE_ORDEM_TEMAS, 'nome')
  const ordemPastas = useAjuste<string[]>(CHAVE_ORDEM_PASTAS, [])
  // pastas novas do Pinterest entram sozinhas num tema (uma vez), classificadas pelo conteúdo; as que você tirar não voltam
  useEffect(() => { sincronizarTemas().catch(() => undefined) }, [])
  if (!d) return null
  const quantidade = (t: Tema) => { const x = d.dados(t); return x.daColecao.length + x.doAssunto.length }
  const principais = ordenarTemasPor(d.e.lista.filter((t) => !t.pai), ordem, ordemPastas, quantidade)
  const visiveis = principais.filter((t) => !t.oculto)
  const ORDENS: [OrdemTemas, string][] = [['nome', 'A–Z'], ['quantidade', 'Mais referências'], ...(ordemPastas.length ? [['pinterest', 'Como no Pinterest'] as [OrdemTemas, string]] : []), ['manual', 'Minha ordem']]
  return <section className="ref2-temas">
    <div className="ref2-temas-acoes">
      {d.e.lista.length > 1 && <div className="chips ref2-temas-ordem" role="radiogroup" aria-label="Ordem dos temas">
        {ORDENS.map(([k, l]) => <button key={k} role="radio" aria-checked={ordem === k} className={'chip' + (ordem === k ? ' on' : '')} onClick={() => definirAjuste(CHAVE_ORDEM_TEMAS, k)}>{l}</button>)}
      </div>}
      <button className="iconbtn" aria-label="Novo tema" title="Novo tema" onClick={() => setNovo(true)}><Plus size={17} /></button>
      {d.e.lista.length > 0 && <button className="iconbtn" aria-label="Organizar temas" title="Organizar temas" onClick={() => setOrganizar(true)}><SlidersHorizontal size={16} /></button>}
    </div>
    {visiveis.length === 0 ? <div className="empty"><Images size={26} strokeWidth={1.1} />
      <span className="serif">{d.e.lista.length ? 'Todos os temas estão ocultos.' : 'Nenhum tema ainda.'}</span>
      <span>{d.e.lista.length ? 'Toque no ícone de organizar para mostrá-los de novo.' : 'Os temas nascem das suas pastas do Pinterest. Conecte a conta em Acervo › Importações › Pinterest, ou crie um tema com as suas coleções.'}</span>
    </div> : <div className="ref2-temas-grade">
      {visiveis.map((t) => {
        const x = d.dados(t); const n = x.daColecao.length + x.doAssunto.length
        return <Link key={t.id} to={`${BASE2}/temas/${t.id}`} className="ref2-tema">
          <span className="ref2-tema-capa">{x.capa ? <ImgRef r={x.capa} /> : <Images size={26} strokeWidth={1.1} />}{t.fixado && <Pin size={12} className="ref2-tema-fix" aria-label="Fixado" />}</span>
          <span className="t">{t.nome}</span>
          <span className="s">{n} {n === 1 ? 'referência' : 'referências'}</span>
        </Link>
      })}
    </div>}
    {organizar && <OrganizarTemas onClose={() => setOrganizar(false)} />}
    {novo && <EditarColecoesTema onClose={() => setNovo(false)} />}
  </section>
}

/** Criar, renomear, reordenar, fixar, ocultar, combinar, subtemas e apagar. Nada disso mexe nas coleções nem nas pastas do Pinterest. */
function OrganizarTemas({ onClose }: { onClose: () => void }) {
  const d = useDadosTemas()
  const sug = useSugestoes()
  const toast = useToast()
  const [combinar, setCombinar] = useState<Tema>()
  const [editar, setEditar] = useState<Tema>()
  if (!d) return null
  const l = d.e.lista
  const principais = ordenarTemas(l.filter((t) => !t.pai))
  const linha = (t: Tema, sub: boolean) => {
    const i = l.indexOf(t)
    return <div key={t.id} className={'ref2-ger-linha' + (t.oculto ? ' off' : '') + (sub ? ' sub' : '')}>
      <div className="ref2-ger-topo">
        <span className="t">{t.nome}<span className="s">{t.colecoes.length} {t.colecoes.length === 1 ? 'coleção' : 'coleções'}{t.provisorio ? ' · provisório' : ''}</span></span>
        <span className="ref2-cat-acoes">
          {!sub && <button className={'iconbtn' + (t.fixado ? ' on' : '')} aria-label={t.fixado ? 'Desafixar' : 'Fixar no topo'} aria-pressed={!!t.fixado} onClick={() => editarTema(t.id, { fixado: !t.fixado })}><Pin size={15} /></button>}
          <button className="iconbtn" aria-label="Subir" disabled={i === 0} onClick={() => moverTema(t.id, -1)}><ArrowUp size={15} /></button>
          <button className="iconbtn" aria-label="Descer" disabled={i === l.length - 1} onClick={() => moverTema(t.id, 1)}><ArrowDown size={15} /></button>
          <button className="iconbtn" aria-label={t.oculto ? 'Mostrar' : 'Ocultar'} onClick={() => editarTema(t.id, { oculto: !t.oculto })}>{t.oculto ? <EyeOff size={15} /> : <Eye size={15} />}</button>
        </span>
      </div>
      <p className="faint ref2-ger-par">Estética {NIVEIS_EST[esteticaDo(t)][1].toLowerCase()} · interesse {NIVEIS_INT[interesseDo(t)][1].toLowerCase()}</p>
      <div className="chips wrap">
        <button className="chip" onClick={() => setEditar(t)}><Pencil size={13} />Editar</button>
        {l.length > 1 && <button className="chip" onClick={() => setCombinar(combinar?.id === t.id ? undefined : t)}><Merge size={13} />Combinar</button>}
        <button className="chip" onClick={async () => { await apagarTema(t.id); toast(`Tema “${t.nome}” apagado. As coleções continuam no Acervo.`) }}><Trash2 size={13} />Apagar</button>
      </div>
      {combinar?.id === t.id && <div className="ref2-combinar">
        <span className="faint" style={{ fontSize: 12.5 }}>Juntar “{t.nome}” a:</span>
        <div className="chips wrap">{l.filter((x) => x.id !== t.id).map((x) => <button key={x.id} className="chip" onClick={async () => { await combinarTemas(x.id, t.id); setCombinar(undefined); toast(`“${t.nome}” agora faz parte de “${x.nome}”`) }}>{x.nome}</button>)}</div>
      </div>}
    </div>
  }
  return <Sheet label="Organizar temas" onClose={onClose} alto>
    <h3>Organizar temas</h3>
    <p className="faint" style={{ fontSize: 12.5, margin: '4px 0 10px' }}>Mexer num tema nunca altera nem apaga as coleções, as referências ou as pastas do Pinterest.</p>
    <div className="ref2-gerenciar">{principais.map((t) => [linha(t, false), ...subtemasDe(t, l).map((s) => linha(s, true))])}</div>
    {sug.length > 0 && <div className="filtro-sec" style={{ marginTop: 16 }}>
      <div className="filtro-tit"><span>Sugestões pelo conteúdo</span></div>
      <p className="faint" style={{ fontSize: 12, margin: '0 0 8px' }}>Lidas nos títulos, tags e descrições das referências, não no nome da pasta. Nada muda sem o seu toque.</p>
      <div className="ref2-sugestoes">{sug.map((s) => <div key={s.grupo.id + s.assunto} className="ref2-sug">
        <span className="t">“{s.grupo.nome}” também fala de <b>{s.nome}</b><span className="s">{s.n} de {s.tot} referências</span></span>
        <span className="ref2-cat-acoes">
          <button className="iconbtn" aria-label="Aceitar" onClick={async () => { await aceitarSugestao(s.grupo.id, s.assunto); toast(`“${s.grupo.nome}” agora alimenta ${s.nome}`) }}><Check size={15} /></button>
          <button className="iconbtn" aria-label="Ignorar" onClick={() => ignorarSugestao(s.grupo.id, s.assunto)}><X size={15} /></button>
        </span>
      </div>)}</div>
    </div>}
    {editar && <EditarColecoesTema tema={editar} onClose={() => setEditar(undefined)} />}
  </Sheet>
}

/** Novo tema ou edição: nome, palavras, subtema de, os dois parâmetros e quais coleções alimentam o tema. */
export function EditarColecoesTema({ tema, onClose }: { tema?: Tema; onClose: () => void }) {
  const grupos = useGrupos()
  const refs = useReferencias()
  const e = useTemas()
  const toast = useToast()
  const [nome, setNome] = useState(tema?.nome ?? '')
  const [termos, setTermos] = useState((tema?.termos ?? []).join(', '))
  const [cols, setCols] = useState<string[]>(tema?.colecoes ?? [])
  const [pai, setPai] = useState(tema?.pai ?? '')
  const [est, setEst] = useState<Nivel>(tema ? esteticaDo(tema) : 2)
  const [int, setInt] = useState<Nivel>(tema ? interesseDo(tema) : 2)
  const [q, setQ] = useState('')
  const [todas, setTodas] = useState(false)
  const pin = useMemo(() => new Set(colecoesDoPinterest(grupos, refs ?? []).map((g) => g.id)), [grupos, refs])
  const n = useMemo(() => { const m = new Map<string, number>(); for (const r of refs ?? []) if (!r.excluido) for (const g of r.grupos) m.set(g, (m.get(g) ?? 0) + 1); return m }, [refs])
  const lista = grupos.filter((g: Grupo) => (todas || pin.has(g.id) || cols.includes(g.id)) && (!q || normaliza(g.nome).includes(normaliza(q))))
    .sort((a, b) => Number(cols.includes(b.id)) - Number(cols.includes(a.id)) || a.nome.localeCompare(b.nome, 'pt-BR'))
  // um tema com subtemas não vira subtema (só dois níveis)
  const podePai = (e?.lista ?? []).filter((t) => !t.pai && t.id !== tema?.id && !(tema && subtemasDe(tema, e?.lista ?? []).length))
  async function salvar() {
    const ts = termos.split(',').map((x) => x.trim()).filter(Boolean)
    const mud: Partial<Tema> = { nome: nome.trim(), colecoes: cols, termos: ts, pai: pai || undefined, estetica: est, interesse: int, provisorio: false }
    if (tema) await editarTema(tema.id, mud)
    else await criarTema(nome.trim(), cols, mud)
    toast(tema ? 'Tema salvo' : 'Tema criado'); onClose()
  }
  return <Sheet label={tema ? `Editar ${tema.nome}` : 'Novo tema'} onClose={onClose} alto>
    <h3>{tema ? 'Editar tema' : 'Novo tema'}</h3>
    <div className="filtro-sec"><div className="filtro-tit"><span>Nome</span></div>
      <input className="input" autoFocus={!tema} placeholder="Ex.: Luminárias" value={nome} onChange={(ev) => setNome(ev.target.value)} /></div>
    <div className="filtro-sec"><div className="filtro-tit"><span>Influência estética</span></div>
      <SeletorNivel valor={est} niveis={NIVEIS_EST} onMudar={setEst} />
      <p className="faint" style={{ fontSize: 12, marginTop: 6 }}>Quanto as imagens deste tema ensinam o seu olhar: formas, cores, texturas.</p></div>
    <div className="filtro-sec"><div className="filtro-tit"><span>Interesse temático</span></div>
      <SeletorNivel valor={int} niveis={NIVEIS_INT} onMudar={setInt} />
      <p className="faint" style={{ fontSize: 12, marginTop: 6 }}>Quanto o assunto deste tema aparece nas recomendações.{tema?.provisorio ? ' Os valores atuais são provisórios: o tema ainda não foi reconhecido pelo conteúdo.' : ''}</p></div>
    {podePai.length > 0 && <div className="filtro-sec"><div className="filtro-tit"><span>Subtema de</span></div>
      <select className="input" value={pai} onChange={(ev) => setPai(ev.target.value)}>
        <option value="">Nenhum (tema principal)</option>
        {podePai.map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}
      </select></div>}
    <div className="filtro-sec"><div className="filtro-tit"><span>Palavras do assunto (opcional)</span></div>
      <input className="input" placeholder="Ex.: abajur, pendente, arandela" value={termos} onChange={(ev) => setTermos(ev.target.value)} />
      <p className="faint" style={{ fontSize: 12, marginTop: 6 }}>Ajudam a reconhecer o que é deste tema nas buscas e no Acervo.</p></div>
    <div className="filtro-sec"><div className="filtro-tit"><span>Coleções do tema · {cols.length}</span>
      <button className="btn sm ghost" onClick={() => setTodas(!todas)}>{todas ? 'Só Pinterest' : 'Todas as coleções'}</button></div>
      <input className="input" placeholder="Buscar coleção..." value={q} onChange={(ev) => setQ(ev.target.value)} style={{ marginBottom: 8 }} />
      <div className="ref2-fontes" style={{ margin: 0, flexDirection: 'column', gap: 8 }}>{lista.map((g) => <label key={g.id} className="ref2-fonte">
        <input type="checkbox" checked={cols.includes(g.id)} onChange={() => setCols((c) => (c.includes(g.id) ? c.filter((x) => x !== g.id) : [...c, g.id]))} />
        {g.nome}<span className="faint">{n.get(g.id) ?? 0}{pin.has(g.id) ? ' · Pinterest' : ''}</span></label>)}
        {!lista.length && <span className="faint" style={{ fontSize: 12.5 }}>{todas ? 'Nenhuma coleção.' : 'Nenhuma pasta do Pinterest encontrada. Toque em “Todas as coleções”.'}</span>}
      </div></div>
    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
      <button className="btn primary" disabled={!nome.trim()} onClick={salvar}><Check size={15} />{tema ? 'Salvar' : 'Criar tema'}</button>
      <button className="btn ghost" onClick={onClose}>Cancelar</button>
    </div>
  </Sheet>
}

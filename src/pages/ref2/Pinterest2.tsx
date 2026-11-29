import { Link } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import { FolderInput } from 'lucide-react'
import { db } from '../../db/schema'
import { useAjuste } from '../../db/settings'
import { ehPin } from '../../lib/ref2'
import { colecoesDoPinterest } from '../../lib/temas2'
import { Voltar } from '../../ui/Voltar'
import { ContaPinterest } from '../ref/ContaPinterest'
import { PastasRss } from '../ref/PastasRss'
import { HISTORICO_PIN, NovidadesPinterest, type Sincronia } from './NovidadesPinterest'
import { BASE2 } from './Topo2'

const data = (t: number) => new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

/**
 * Acervo › Importações › Pinterest: conta, pastas vinculadas, pastas por RSS, sincronização, histórico, erros e limites num lugar só.
 * Só lê as suas pastas; nada aqui altera as pastas no Pinterest.
 */
export default function Pinterest2() {
  const resumo = useLiveQuery(async () => {
    const [grupos, refs] = await Promise.all([db.grupos.toArray(), db.referencias.toArray()])
    const pins = refs.filter((r) => ehPin(r) && !r.excluido)
    const pastas = colecoesDoPinterest(grupos, refs)
    const porPasta = new Map<string, number>()
    for (const r of pins) for (const g of r.grupos) porPasta.set(g, (porPasta.get(g) ?? 0) + 1)
    return { pins: pins.length, pastas: pastas.map((g) => ({ g, n: porPasta.get(g.id) ?? 0 })).sort((a, b) => b.n - a.n), rss: pastas.filter((g) => g.rss).length }
  }, [])
  const ultimoRss = useAjuste<{ quando: number; novos: number; falhas: { nome: string; erro: string }[] } | undefined>('pinterest.rss.ultimo', undefined)
  const ultimoApi = useAjuste<{ quando: number; novos: number; pedidos?: number; erro?: string } | undefined>('pinterest.ultimo', undefined)
  const historico = useAjuste<Sincronia[]>(HISTORICO_PIN, [])
  const erros = [...(ultimoApi?.erro ? [`Conta: ${ultimoApi.erro}`] : []), ...(ultimoRss?.falhas ?? []).map((f) => `${f.nome}: ${f.erro}`)]
  return <div className="page ref2 ref2-pin-pag" style={{ maxWidth: 760 }}>
    <Voltar to={`${BASE2}/acervo`}>Acervo</Voltar>
    <p className="eyebrow">Importações</p>
    <h1 style={{ marginTop: 6 }}>Pinterest</h1>
    <div className="ref2-pin-resumo">
      <div><b>{resumo?.pins ?? '…'}</b><span>pins no Acervo</span></div>
      <div><b>{resumo?.pastas.length ?? '…'}</b><span>pastas vinculadas</span></div>
      <div><b>{resumo?.rss ?? '…'}</b><span>por RSS</span></div>
    </div>
    <p className="faint" style={{ fontSize: 12.5, margin: '8px 0 0' }}>
      {ultimoApi?.quando ? `Conta lida em ${data(ultimoApi.quando)}` : 'Conta ainda não lida'} · {ultimoRss?.quando ? `RSS lido em ${data(ultimoRss.quando)}` : 'RSS ainda não lido'}
    </p>
    <NovidadesPinterest />
    {erros.length > 0 && <section className="rep-sec"><h3>Erros da última leitura</h3><ul className="ref2-pin-erros">{erros.slice(0, 8).map((e) => <li key={e} className="faint">{e}</li>)}</ul></section>}
    {historico.length > 0 && <section className="rep-sec"><h3>Histórico</h3><ul className="ref2-pin-hist">{historico.map((h) => <li key={h.quando}><span>{data(h.quando)}</span><span className="faint">{h.novos} {h.novos === 1 ? 'pin novo' : 'pins novos'}{h.erros.length ? ` · ${h.erros[0]}` : ''}</span></li>)}</ul></section>}
    {!!resumo?.pastas.length && <section className="rep-sec"><h3>Pastas vinculadas</h3>
      <div className="ref2-pin-pastas">{resumo.pastas.map(({ g, n }) => <span key={g.id} className="chip">{g.nome} · {n}{g.rss ? ' · RSS' : ''}</span>)}</div></section>}
    <PastasRss />
    <ContaPinterest />
    <section className="rep-sec"><h3>Exportação</h3>
      <p className="faint" style={{ fontSize: 13 }}>Sem conexão, dá para importar a exportação oficial do Pinterest. Importar de novo não duplica.</p>
      <Link className="btn sm" to={`${BASE2}/acervo/pinterest/exportacao`}><FolderInput size={14} />Importar a exportação</Link>
    </section>
    <section className="rep-sec"><h3>Limites</h3>
      <p className="faint" style={{ fontSize: 13 }}>O app lê só as suas pastas: as da conta conectada (API oficial) e as públicas que você acompanha por RSS. O Pinterest não libera busca no site inteiro para este app, então não há busca global aqui. O RSS traz só os pins mais recentes de cada pasta. Nada daqui altera as pastas no Pinterest.{ultimoApi?.pedidos ? ` Última leitura da conta: ${ultimoApi.pedidos} pedidos à API.` : ''}</p>
    </section>
  </div>
}

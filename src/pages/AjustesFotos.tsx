import { useEffect, useState } from 'react'
import { Download, ImageDown, Trash2 } from 'lucide-react'
import { AJ_FOTOS, LIMITE_PADRAO_MB, medirEspaco, otimizar, type Espaco, type Progresso, type Relatorio } from '../db/fotos'
import { definirAjuste, useAjuste } from '../db/settings'
import { usuario } from '../db/sync'
import { baixar } from '../db/backup'
import { Voltar } from '../ui/Voltar'
import { useToast } from '../ui/toast'

const mb = (b: number) => (b >= 1e9 ? `${(b / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} GB` : `${Math.round(b / 1e6).toLocaleString('pt-BR')} MB`)
const LIMITES = [100, 150, 300, 500, 1000, 0]

/** Ajustes › Fotos: quanto ocupam, onde ficam e como liberar espaço sem perder nada. */
export default function AjustesFotos() {
  const toast = useToast()
  const [esp, setEsp] = useState<Espaco>()
  const [logado, setLogado] = useState<boolean>()
  const [prog, setProg] = useState<Progresso>()
  const [exportando, setExportando] = useState<string>()
  const limite = useAjuste<number>(AJ_FOTOS.limiteMB, LIMITE_PADRAO_MB)
  const leve = useAjuste<boolean>(AJ_FOTOS.leve, false)
  const originais = useAjuste<boolean>(AJ_FOTOS.originais, false)
  const qualidade = useAjuste<string>(AJ_FOTOS.qualidade, 'normal')
  const relatorio = useAjuste<Relatorio | undefined>(AJ_FOTOS.relatorio, undefined)
  const medir = () => medirEspaco().then(setEsp)
  useEffect(() => { void medir(); void usuario().then((u) => setLogado(!!u)) }, [])

  async function rodar(liberar: boolean, tudo = false) {
    if (prog) return
    if (tudo && !confirm('Tirar deste aparelho todas as fotos grandes que já estão na nuvem? As versões leves ficam aqui, e a grande volta da nuvem quando você ampliar a foto. Nada é apagado da nuvem.')) return
    setProg({ feitas: 0, total: 0, fase: 'Começando' })
    try {
      const r = await otimizar({ liberar, tudo, onProgresso: setProg })
      if (liberar) await definirAjuste(AJ_FOTOS.leve, true)
      toast(liberar ? `Pronto: ${r.liberadas} fotos grandes agora só na nuvem` : 'Versões leves prontas')
    } catch (e) { toast((e as Error).message || 'Não foi possível terminar; nada foi perdido') }
    finally { setProg(undefined); void medir() }
  }

  async function exportar() {
    setExportando('Preparando…')
    try {
      const { exportarAcervo } = await import('./obras/exportar')
      const { zip, faltaram } = await exportarAcervo((n, t) => setExportando(`${n} de ${t}`))
      baixar(zip, `mar-de-lama-acervo-${new Date().toISOString().slice(0, 10)}.zip`)
      toast(faltaram ? `Exportado. ${faltaram} fotos não vieram (sem internet?)` : 'Acervo exportado')
    } catch (e) { toast((e as Error).message || 'Não foi possível exportar') }
    finally { setExportando(undefined) }
  }

  return (
    <div className="page ajustes-fotos" style={{ maxWidth: 760 }}>
      <Voltar to="/ajustes">Ajustes</Voltar>
      <h1 style={{ marginTop: 8 }}>Fotos</h1>
      <p className="muted">Cada foto tem versões leves guardadas aqui (para listas e páginas) e a versão grande na nuvem, privada. Ao ampliar, a grande vem da nuvem e fica guardada por um tempo.</p>

      <section className="af-bloco">
        <h3>Espaço</h3>
        {!esp ? <p className="faint">Medindo…</p> : <dl className="art-ficha">
          <dt>Fotos</dt><dd>{esp.fotos.toLocaleString('pt-BR')}</dd>
          <dt>Grandes neste aparelho</dt><dd>{mb(esp.grandesAqui)} ({esp.nGrandesAqui})</dd>
          <dt>Grandes só na nuvem</dt><dd>{esp.soNaNuvem}</dd>
          <dt>Versões leves</dt><dd>{mb(esp.leves)}</dd>
          {esp.outros > 0 && <><dt>PDFs, áudios e outros</dt><dd>{mb(esp.outros)}</dd></>}
          <dt>Na nuvem (estimado)</dt><dd>{mb(esp.nuvem)}</dd>
          {esp.originaisPendentes > 0 && <><dt>Originais esperando subir</dt><dd>{esp.originaisPendentes}</dd></>}
        </dl>}
      </section>

      <section className="af-bloco">
        <h3>Limite do cache de fotos grandes</h3>
        <p className="faint" style={{ fontSize: 13 }}>Quando passar disso, as fotos grandes menos vistas saem deste aparelho, mas só as que já estão conferidas na nuvem.</p>
        <div className="chips wrap" style={{ marginTop: 8 }}>
          {LIMITES.map((l) => <button key={l} className={'chip' + (limite === l ? ' on' : '')} onClick={() => definirAjuste(AJ_FOTOS.limiteMB, l)}>{l ? (l >= 1000 ? '1 GB' : `${l} MB`) : 'Sem limite'}</button>)}
        </div>
        <label className="af-opcao"><input type="checkbox" checked={leve} onChange={(e) => definirAjuste(AJ_FOTOS.leve, e.target.checked)} /> Manter dentro do limite sozinho, depois de cada sincronização</label>
      </section>

      <section className="af-bloco">
        <h3>Otimizar as fotos que já existem</h3>
        <p className="faint" style={{ fontSize: 13 }}>Cria as versões leves de todas as fotos do app, de 20 em 20. Depois, se você quiser, libera espaço até caber no limite. Não mexe nas fotos da nuvem nem nas da galeria do celular.</p>
        {logado === false && <p className="aviso" style={{ fontSize: 13 }}>Entre na sua conta (Ajustes › Sincronização) para poder liberar espaço: só fotos já guardadas na nuvem saem do aparelho.</p>}
        {prog ? <p className="af-prog">{prog.fase}{prog.total ? `: ${prog.feitas} de ${prog.total}` : '…'}</p> : <div className="af-botoes">
          <button className="btn" onClick={() => rodar(false)}><ImageDown size={15} />Só criar versões leves</button>
          <button className="btn primary" disabled={!logado} onClick={() => rodar(true)}><ImageDown size={15} />Otimizar e liberar espaço</button>
          <button className="btn ghost" disabled={!logado} onClick={() => rodar(true, true)}><Trash2 size={15} />Limpar cache de fotos grandes</button>
        </div>}
        {relatorio && <div className="af-relatorio">
          <p className="eyebrow">Último relatório · {new Date(relatorio.quando).toLocaleString('pt-BR')}</p>
          <table>
            <thead><tr><th /><th>Antes</th><th>Depois</th></tr></thead>
            <tbody>
              <tr><td>Grandes neste aparelho</td><td>{mb(relatorio.antes.grandesAqui)}</td><td>{mb(relatorio.depois.grandesAqui)}</td></tr>
              <tr><td>Versões leves</td><td>{mb(relatorio.antes.leves)}</td><td>{mb(relatorio.depois.leves)}</td></tr>
              <tr><td>Total neste aparelho</td><td>{mb(relatorio.antes.grandesAqui + relatorio.antes.leves + relatorio.antes.outros)}</td><td>{mb(relatorio.depois.grandesAqui + relatorio.depois.leves + relatorio.depois.outros)}</td></tr>
              <tr><td>Na nuvem</td><td>{mb(relatorio.antes.nuvem)}</td><td>{mb(relatorio.depois.nuvem)}</td></tr>
              <tr><td>Fotos só na nuvem</td><td>{relatorio.antes.soNaNuvem}</td><td>{relatorio.depois.soNaNuvem}</td></tr>
            </tbody>
          </table>
        </div>}
      </section>

      <section className="af-bloco">
        <h3>Fotos novas</h3>
        <p className="faint" style={{ fontSize: 13 }}>A versão grande tem até 2400 px, sem aumentar fotos pequenas e sem filtros. A mesma foto enviada duas vezes é guardada uma vez só.</p>
        <div className="chips" style={{ marginTop: 8 }}>
          <button className={'chip' + (qualidade !== 'alta' ? ' on' : '')} onClick={() => definirAjuste(AJ_FOTOS.qualidade, 'normal')}>Qualidade normal (mais leve)</button>
          <button className={'chip' + (qualidade === 'alta' ? ' on' : '')} onClick={() => definirAjuste(AJ_FOTOS.qualidade, 'alta')}>Qualidade alta</button>
        </div>
        <label className="af-opcao"><input type="checkbox" checked={originais} onChange={(e) => definirAjuste(AJ_FOTOS.originais, e.target.checked)} /> Preservar fotografias originais na nuvem (o arquivo da câmera, sem redução; ocupa mais espaço na nuvem)</label>
      </section>

      <section className="af-bloco">
        <h3>Exportar Minhas obras</h3>
        <p className="faint" style={{ fontSize: 13 }}>Um arquivo ZIP com uma pasta por obra, estudo, fragmento e série: as fotos grandes e uma ficha com textos, materialidade, diário e trajetória. Fotos que estão só na nuvem são baixadas para entrar.</p>
        <button className="btn" style={{ marginTop: 10 }} disabled={!!exportando} onClick={exportar}><Download size={15} />{exportando ? `Exportando ${exportando}` : 'Exportar acervo'}</button>
      </section>
    </div>
  )
}

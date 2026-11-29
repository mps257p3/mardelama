import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CapaArea } from '../../ui/FotoEditavel'
import { CabecalhoPagina } from '../../ui/Pagina'

export const BASE2 = '/referencias'
export type Aba2 = 'descobrir' | 'acervo' | 'colecoes' | 'paineis'
const ABAS: [Aba2, string][] = [['descobrir', 'Descobrir'], ['acervo', 'Acervo'], ['colecoes', 'Coleções'], ['paineis', 'Painéis']]

/**
 * Cabeçalho de Referências: título com ícones, capa (só no Descobrir),
 * as quatro abas e, abaixo delas, a busca da aba. A capa tem foto própria (troca pelo botãozinho nela).
 */
export function Topo2({ aba, icones, capa, children }: { aba: Aba2; icones?: ReactNode; capa?: boolean; children?: ReactNode }) {
  return <div className="ref2-topo">
    <CabecalhoPagina titulo="Referências">{icones}</CabecalhoPagina>
    {capa && <CapaArea slug="referencias" nome="Referências" className="ref2-capa" />}
    <nav className="abas-t ref2-abas">
      {ABAS.map(([k, l]) => <Link key={k} to={`${BASE2}/${k}`} replace className={aba === k ? 'on' : ''}>{l}</Link>)}
    </nav>
    {children}
  </div>
}

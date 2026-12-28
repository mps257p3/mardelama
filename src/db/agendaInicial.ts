import { db, type Exposicao } from './schema'

/**
 * Exposições de cerâmica na cidade de São Paulo. Ids fixos: não duplicam entre aparelhos.
 * Atualizada toda segunda-feira pela tarefa agendada "Agenda de exposições SP":
 * a cada atualização, troque AGENDA_VERSAO e CONF pela data do dia, tire da lista o que já encerrou
 * (continua no aparelho, em "Encerradas") e acrescente as novas com foto de divulgação e fonte.
 */
export const AGENDA_VERSAO = '2026-12-28'
const T = Date.UTC(2026, 11, 28, 12)
const CONF = '28/12/2026'
type E = Omit<Exposicao, 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'origem' | 'conferidoEm'>

const EXPOSICOES: E[] = [
  {
    id: 'expo-japan-house-ceramica-em-curso', titulo: 'Cerâmica em curso', local: 'Japan House São Paulo', endereco: 'Avenida Paulista, 52, 2º andar, Bela Vista',
    inicio: '2026-10-06', fim: '2027-05-30', gratuita: true,
    curadoria: 'Natasha Barzaghi Geenen e Carolina De Angelis',
    descricao: 'Mostra sobre os seis fornos antigos do Japão (Bizen, Echizen, Seto, Shigaraki, Tamba e Tokoname), conhecidos juntos como Rokkoyō, com produção contínua desde o século XII. Terça a sexta, 10h às 18h; sábados, domingos e feriados, 10h às 19h.',
    url: 'https://japanhousesp.com.br/en/exhibition/ceramics-in-progress/',
    imagem: 'https://i0.wp.com/quegostoso.tur.br/wp-content/uploads/2026/10/Ceramica-japonesa-ganha-mostra-na-Japan-House-3-Foto-Estevam-Romera-Divulgacao-Japan-House-Sao-Paulo.jpg?fit=852%2C564&ssl=1', fonte: 'https://quegostoso.tur.br/2026/10/11/ceramica-japonesa-ganha-mostra-na-japan-house/',
  },
  {
    id: 'expo-mendes-wood-kansai-noguchi-syotatsu', titulo: 'Kansai Noguchi & Syotatsu', local: 'Mendes Wood DM', endereco: 'Rua Barra Funda, 216, Barra Funda',
    inicio: '2026-11-28', fim: '2027-01-29',
    artistas: 'Kansai Noguchi e Syotatsu',
    imagem: 'https://images.elle.com.br/2026/11/exposicoes-em-sao-paulo-6-620x783.jpg', // Circle of the sun (2026), de Syotatsu; divulgação
    descricao: 'Exposição em dupla: a cerâmica de Kansai Noguchi, com técnicas da cerâmica Jomon e da queima yakishime, e a pintura de Syotatsu com terra, fuligem e outros materiais naturais.',
    url: 'https://mendeswooddm.com/exhibitions', fonte: 'https://ocula.com/art-galleries/mendes-wood-dm/exhibitions/syotatsu-and-kansai-noguchi/',
  },
  {
    id: 'expo-paco-das-artes-florian-raiss', titulo: '(entre parênteses: a arte de Florian Raiss)', local: 'Paço das Artes', endereco: 'Rua Dr. Albuquerque Lins, 1.345, Higienópolis',
    inicio: '2026-12-03', fim: '2027-02-14', gratuita: true,
    artistas: 'Florian Raiss (1955–2018)', curadoria: 'Tadeu Chiarelli',
    imagem: 'https://ncnews.com.br/app/uploads/2026/12/15221800105aba9faa8cc12_1522180010_3x2_xl.webp',
    descricao: 'Antológica do artista carioca radicado em São Paulo, com escultura e cerâmica em diálogo com a Grécia Antiga e o modernismo. Realização da Galeria Lume. Terça a sábado, 11h às 19h; domingos e feriados, 12h às 18h.',
    fonte: 'https://ncnews.com.br/2026/12/03/oito-anos-apos-sua-morte-florian-raiss-ganha-exposicao-gratuita-no-paco-das-artes-em-sao-paulo/',
  },
  {
    id: 'expo-sesc-avenida-paulista-cosmo-chao', titulo: 'Cosmo/Chão', local: 'Sesc Avenida Paulista', endereco: 'Avenida Paulista, 119, Bela Vista',
    inicio: '2026-11-19', fim: '2027-07-25', gratuita: true,
    artistas: 'Francisco Brennand, Ceramistas de Itamatatiua, Conceição dos Bugres, Solange Pessoa, Mestre Guarany, Castiel Vitorino Brasileiro, Thiago Martins de Melo e outros (14 artistas)', curadoria: 'Germano Dushá e Gleyce Kelly Heitor',
    imagem: 'https://www.semanapop.com.br/wp-content/uploads/2026/11/Cosmo.jpg', // obra das ceramistas de Itamatatiua na montagem do Recife, foto Fred Jordão
    descricao: 'Cerca de 80 obras, em parceria com a Oficina Francisco Brennand (Recife), onde a mostra estreou. Tem cerâmica de Brennand e das ceramistas do quilombo de Itamatatiua (Alcântara, MA). Terça a sexta, 10h às 21h30; sábados, domingos e feriados, 10h às 18h30.',
    fonte: 'https://www.semanapop.com.br/cosmo-chao-leva-80-obras-ao-sesc-avenida-paulista/',
  },
]

/** Campos que vêm da curadoria; favorito, visitada, notas, foto enviada e exclusão continuam sendo do Marcelo. */
const CAMPOS: (keyof E)[] = ['titulo', 'local', 'endereco', 'inicio', 'fim', 'fimAprox', 'artistas', 'curadoria', 'descricao', 'url', 'fonte', 'gratuita', 'imagem']

export async function semearAgenda() {
  const feito = await db.ajustes.get('seed-agenda-versao')
  if (feito?.valor === AGENDA_VERSAO) return
  const agora = Date.now()
  const existentes = new Map((await db.exposicoes.toArray()).map((x) => [x.id, x]))
  const novas: Exposicao[] = []
  for (const e of EXPOSICOES) {
    const x = existentes.get(e.id)
    if (!x) { novas.push({ ...e, criadoEm: T, atualizadoEm: T, excluido: 0, favorito: 0, origem: 'curadoria', conferidoEm: CONF }); continue }
    if (x.origem !== 'curadoria' || x.excluido) continue
    const mud: Partial<Exposicao> = {}
    for (const c of CAMPOS) {
      if (c === 'imagem' && x.arquivo) continue
      if (e[c] !== undefined && e[c] !== x[c]) (mud as Record<string, unknown>)[c] = e[c]
    }
    if (Object.keys(mud).length) await db.exposicoes.update(e.id, { ...mud, conferidoEm: CONF, atualizadoEm: agora })
  }
  if (novas.length) await db.exposicoes.bulkAdd(novas)
  await db.ajustes.put({ chave: 'seed-agenda-versao', valor: AGENDA_VERSAO })
}

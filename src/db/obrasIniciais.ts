import { db, type Arquivo, type Etapa, type Observacao, type Peca } from './schema'

/**
 * Obras do Marcelo trazidas da pasta do Google Drive (pedido de 04/12/2026).
 * Ids fixos (peça, fotos e registros): em cada aparelho a peça é criada uma vez só
 * e, pela sincronização, não duplica. Se a peça for apagada, não volta.
 */
interface Registro { id: string; data: string; texto: string; fotos?: string[] }
interface Semente {
  id: string
  titulo: string
  etapa: Etapa
  fotos: string[]
  dados: Partial<Peca>
  registros: Registro[]
}

const PASTA = '/seed/obras/'
const CAIXA: Registro = {
  id: 'caixa',
  data: '2025-09-09',
  texto: 'Embalada na caixa de madeira, junto com a outra peça, para enviar à exposição (fotos da pasta "Enviar para exposição" do Drive; a data é a do envio dos arquivos).',
  fotos: ['caixa-exposicao.jpg'],
}

export const OBRAS: Semente[] = [
  {
    id: 'peca-drive-raposa',
    titulo: 'Raposa',
    etapa: 'pronta',
    fotos: ['raposa-01.jpg', 'raposa-02.jpg', 'raposa-03.jpg', 'raposa-04.jpg', 'raposa-05.jpg', 'raposa-06.jpg'],
    dados: {
      ano: '2024',
      argila: 'Terracota (argila vermelha)',
      tecnica: 'Forma iniciada no torno e modelada à mão: máscara de raposa com juba de espinhos aplicados',
      superficie: 'Esmalte branco na máscara, nas pontas das orelhas e nos pontos da testa; espinhos em esmalte lilás e azul-cobalto; focinho e orelhas em argila aparente. Retoques em dourado a pincel nos espinhos (jan/2025).',
      destino: 'Exposição',
      descricao: [
        'No alvorecer do mundo, os deuses moldaram,',
        'Da lama e do sopro, a vida formaram.',
        'Raposa das estrelas, divindade esquecida,',
        'Nasceu no torno, para ser funcional e comprometida.',
        '',
        'Do torno veio à luz, forma ainda incerta,',
        'Girando com o barro, a raposa desperta.',
        'Na roda da criação, seu contorno se achou,',
        'E na dança das mãos, a si mesma se moldou.',
        '',
        'Com juba dos astros, olhos de mistério,',
        'Guardiã dos segredos, do reino etéreo.',
        'Sem visão pintada, mas com sabedoria,',
        'Ela vê o invisível, a noite e o dia.',
        '',
        'Ela, a raposa, deidade da criação,',
        'Com pelagem de mitos, e coração de canção.',
        'Entre pirâmides e cones, sua juba se ergue,',
        'Em cada linha branca, um legado emerge.',
        '',
        'Enquanto o tempo flui, sem jamais cessar,',
        'Resta a escultura, o que o mundo não quis levar.',
      ].join('\n'),
      tags: ['raposa', 'animal', 'máscara', 'terracota', 'exposição'],
    },
    registros: [
      { id: 'pronta', data: '2024-03-07', texto: 'Peça pronta, fotografada no ateliê e no jardim. Por dentro, o carimbo "Mar de Lama" e o furo para pendurar na parede.' },
      { id: 'dourado', data: '2025-01-30', texto: 'Retoques em dourado a pincel nos espinhos azuis.', fotos: ['raposa-dourado-01.jpg', 'raposa-dourado-02.jpg', 'raposa-dourado-03.jpg'] },
      CAIXA,
    ],
  },
  {
    id: 'peca-drive-peito-aberto',
    titulo: 'De peito aberto na sombra encarna',
    etapa: 'pronta',
    fotos: ['peito-aberto-01.jpg', 'peito-aberto-02.jpg', 'peito-aberto-03.jpg', 'peito-aberto-04.jpg', 'peito-aberto-05.jpg'],
    dados: {
      ano: '2024',
      argila: 'Terracota (argila vermelha)',
      tecnica: 'Trípode modelado à mão: corpo de vaso sobre três pés longos, um deles curvo como um rabo',
      superficie: 'Por fora, esmalte preto fosco de textura granulada ("couro de sílica"); por dentro, argila vermelha sem esmalte. Pequenos filetes dourados no pé curvo.',
      destino: 'Exposição',
      descricao: [
        'Nasce do barro, a vida em terracota,',
        'Trípode de pés, com um rabo que desata.',
        'Não é vaso, nem prato que se nota,',
        'Mas criatura em forma se retrata.',
        '',
        'No coração da peça, argila vermelha se mostra,',
        'Sem esmalte, sem brilho, corpo que se rasga.',
        'Queda interior pela ferida ainda exposta,',
        'De peito aberto na sombra encarna.',
        '',
        'Por fora, preto da noite, o esmalte é posto,',
        'Pele de animal, aspecto quase hostil.',
        'Couro de sílica que cobre e protege,',
        'Um manto de noite que a era não fere.',
        '',
        'Ergue-se da terra, estranha e natural',
        '',
        'Outros nomes pensados: Queda interior; Couro de sílica.',
      ].join('\n'),
      tags: ['trípode', 'criatura', 'esmalte preto', 'terracota', 'exposição', 'Couro de sílica', 'Queda interior'],
    },
    registros: [
      { id: 'estudio', data: '2024-06-14', texto: 'Peça pronta, fotografada sobre a mesa contra a parede branca.' },
      { id: 'jardim', data: '2024-06-26', texto: 'Fotos no jardim que viraram as imagens enviadas para a exposição.' },
      CAIXA,
    ],
  },
  {
    id: 'peca-drive-nuvens-fulvo',
    titulo: 'Nuvens de fulvo',
    etapa: 'pronta',
    fotos: ['nuvens-fulvo-01.jpg', 'nuvens-fulvo-02.jpg'],
    dados: {
      ano: '2024',
      argila: 'Terracota (argila vermelha)',
      tecnica: 'Cabeça e pescoço de girafa modelados à mão, apoiados num suporte de madeira',
      superficie: 'Engobe rosado pulverizado sobre máscara de fita crepe; as manchas ficam na cor da argila. Focinho, orelhas por dentro e chifres em argila aparente.',
      descricao: [
        'Nomes pensados para a peça (arquivo "Perspectiva Girafa"):',
        'Perspectiva Girafa; Céu e confete; Dourado; Folia; Coluna; O Pierrot Girafal; O Estandarte Listrado; A Girafa Arlequina; Saltimbanco; Pés Atados em Fantasia; O Bailarino das Nuvens; Desfile dourado; Folia Dourada; Céu de fulvo; Nuvens de fulvo.',
      ].join('\n'),
      tags: ['girafa', 'animal', 'engobe', 'máscara de fita', 'terracota'],
    },
    registros: [
      { id: 'desenho', data: '2024-03-07', texto: 'Manchas desenhadas a lápis na peça já modelada.', fotos: ['nuvens-fulvo-processo-01.jpg'] },
      { id: 'fita', data: '2024-06-03', texto: 'Manchas, chifres e testa cobertos com fita crepe, servindo de máscara para o engobe.', fotos: ['nuvens-fulvo-processo-02.jpg', 'nuvens-fulvo-processo-03.jpg'] },
      { id: 'engobe', data: '2024-06-26', texto: 'Engobe rosado pulverizado sobre a máscara. Sem a fita, as manchas aparecem na cor da argila.', fotos: ['nuvens-fulvo-processo-04.jpg'] },
      { id: 'registro', data: '2024-06-28', texto: 'Fotos finais da obra estão no Drive (pasta "Registro de obra" e fotos de 28/06), mas são grandes demais para virem por aqui: acrescente as melhores pelo botão de fotos.' },
    ],
  },
]

const quando = (d: string) => Date.parse(d + 'T12:00:00-03:00')

async function foto(nome: string, id: string, dono: string): Promise<string | undefined> {
  if (await db.arquivos.get(id)) return id
  try {
    const r = await fetch(PASTA + nome)
    const blob = r.ok ? await r.blob() : undefined
    if (!blob?.type.startsWith('image/')) return undefined
    const t = Date.now()
    const a: Arquivo = { id, criadoEm: t, atualizadoEm: t, excluido: 0, favorito: 0, nome, mime: blob.type, tamanho: blob.size, blob, donoTipo: 'entrada', donoId: dono }
    await db.arquivos.put(a)
    return id
  } catch { return undefined }
}

/** Cria as obras da pasta do Drive em Minhas obras (uma vez por aparelho). */
export async function semearObras() {
  for (const s of OBRAS) {
    const chave = 'seed-obras-drive:' + s.id
    if (await db.ajustes.get(chave)) continue
    if (await db.entrada.get(s.id)) { await db.ajustes.put({ chave, valor: true }); continue }
    const fotos: string[] = []
    for (const [i, f] of s.fotos.entries()) {
      const id = await foto(f, `arq-${s.id}-${i + 1}`, s.id)
      if (id) fotos.push(id)
    }
    // sem conseguir baixar (offline): tenta de novo na próxima abertura
    if (!fotos.length) continue
    const observacoes: Observacao[] = []
    for (const r of s.registros) {
      const ids: string[] = []
      for (const [i, f] of (r.fotos ?? []).entries()) {
        const id = await foto(f, `arq-${s.id}-${r.id}-${i + 1}`, s.id)
        if (id) ids.push(id)
      }
      observacoes.push({ id: `obs-${s.id}-${r.id}`, data: quando(r.data), texto: r.texto, ...(ids.length ? { fotos: ids } : {}) })
    }
    const em = quando(s.registros[0]?.data ?? '2024-01-01')
    const p: Peca = { id: s.id, criadoEm: em, atualizadoEm: Date.now(), excluido: 0, favorito: 0, titulo: s.titulo, tipo: 'obra', etapa: s.etapa, fotos, observacoes, tags: [], ...s.dados }
    await db.entrada.add(p)
    await db.ajustes.put({ chave, valor: true })
  }
}

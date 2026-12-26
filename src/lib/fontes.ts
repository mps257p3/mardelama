import { SITES } from './revistasSites.js'
import { db } from '../db/schema'
import { prepararPonte } from './sessaoPonte'

/**
 * Fontes abertas para o Descobrir. Cada fonte é um módulo com a mesma interface,
 * para que novas (Europeana, Pinterest, sites de artistas) entrem sem mexer no feed.
 * Só usamos APIs públicas e oficiais, sem scraping.
 */

export interface ItemDescoberta {
  id: string                // 'aic:123', 'met:456', 'wm:Arquivo.jpg'
  fonte: FonteId
  titulo: string
  autor?: string
  data?: string
  imagem: string            // miniatura para o mural
  imagemGrande: string      // para tela cheia e para salvar
  link: string              // página original
  licenca: string
  termos: string[]          // classificação, técnica, cultura, temas (minúsculas)
  universo?: string         // universo criativo de onde veio a consulta
  consulta?: string
  motivo?: string           // por que a obra apareceu (mostrado no visor)
  artista?: string          // busca por um artista (Seus artistas, Na mesma linha): o nome pedido
  cat?: string              // Referências 2: categoria de fonte que trouxe a obra (para medir a relevância)
  tema2?: string            // Referências 2: tema que pediu a consulta (para diversificar e pesar o interesse)
}

export type FonteId = 'aic' | 'met' | 'wm' | 'cma' | 'vam' | 'smk' | 'rijks' | 'eu' | 'mia' | 'si' | 'ov' | 'loc' | 'rev' | 'nga' | 'arena'
/** Faixa de anos pedida pelo filtro de época. As fontes que aceitam filtram na origem; as outras são filtradas depois. */
export interface Periodo { de?: number; ate?: number }
export interface Fonte { id: FonteId; nome: string; site: string; buscar: (q: string, n: number, pagina: number, periodo?: Periodo, universo?: string) => Promise<ItemDescoberta[]> }

/** Ano aproximado a partir do texto de data das fontes ("1890", "ca. 1750", "19th century", "século XIX", "1960s"). */
export function anoDe(data?: string): number | undefined {
  if (!data) return undefined
  const s = String(data).toLowerCase()
  const seculo = /(\d{1,2})(st|nd|rd|th)\s+century/.exec(s)
  if (seculo) return (Number(seculo[1]) - 1) * 100 + 50
  const rom = /s[ée]culo\s+([ivxl]+)/.exec(s)
  if (rom) { const v: Record<string, number> = { i: 1, v: 5, x: 10, l: 50 }; let t = 0; const c = rom[1]; for (let k = 0; k < c.length; k++) { const a = v[c[k]], b = v[c[k + 1]] ?? 0; t += a < b ? -a : a } return (t - 1) * 100 + 50 }
  const ac = /(\d{1,4})\s*(bce?|a\.\s?c\.)/.exec(s)
  if (ac) return -Number(ac[1])
  const ano = /(?:^|[^\d])(\d{4})(?!\d)/.exec(s)
  if (ano) { const n = Number(ano[1]); if (n > 0 && n <= new Date().getFullYear() + 1) return n }
  return undefined
}

/** Hosts que recusam pedidos do navegador: passam pela ponte do próprio app (/api/fonte). */
const PELA_PONTE = /^https:\/\/(api\.artic\.edu|www\.artic\.edu|collectionapi\.metmuseum\.org|images\.metmuseum\.org|openaccess-cdn\.clevelandart\.org|api\.europeana\.eu\/record|api\.si\.edu\/openaccess|ids\.si\.edu|www\.loc\.gov|tile\.loc\.gov|[0-9]\.api\.artsmia\.org|[a-z0-9.-]+\.cdninstagram\.com|[a-z0-9.-]+\.fbcdn\.net)\//
/** Esses dois recusam a rede edge da Vercel: vão pela mesma ponte rodando em Node. */
const PONTE_NODE = /^https:\/\/(api\.si\.edu|ids\.si\.edu|www\.loc\.gov|tile\.loc\.gov)\//
export const viaPonte = (url: string) => (PELA_PONTE.test(url) ? (PONTE_NODE.test(url) ? '/api/fonte-node?u=' : '/api/fonte?u=') + encodeURIComponent(url) : url)
const comTempo = async (url: string, init?: RequestInit, ms = 12000) => {
  const alvo = viaPonte(url)
  if (alvo.startsWith('/api/')) await prepararPonte()
  const c = new AbortController(); const t = setTimeout(() => c.abort(), ms)
  try { const r = await fetch(alvo, { ...init, signal: c.signal }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return await r.json() } finally { clearTimeout(t) }
}
const limpa = (s?: string) => (s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const palavras = (...xs: (string | undefined | null)[]) =>
  [...new Set(xs.filter(Boolean).flatMap((x) => String(x).toLowerCase().split(/[;,/()|]+/).map((p) => p.trim())).filter((p) => p.length > 2 && p.length < 40))]

/** Art Institute of Chicago — API pública, imagens IIIF (inclui obras com direitos, para uso pessoal). */
const aic: Fonte = {
  id: 'aic', nome: 'Art Institute of Chicago', site: 'https://www.artic.edu',
  async buscar(q, n, pagina, periodo) {
    const campos = 'id,title,artist_title,date_display,image_id,classification_title,medium_display,place_of_origin,style_title,subject_titles,is_public_domain'
    const faixa = (periodo?.de != null ? `&query[range][date_end][gte]=${periodo.de}` : '') + (periodo?.ate != null ? `&query[range][date_start][lte]=${periodo.ate}` : '')
    const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(q)}&limit=${n}&page=${pagina}&fields=${campos}${faixa}`
    const j = await comTempo(url)
    const iiif = j.config?.iiif_url ?? 'https://www.artic.edu/iiif/2'
    return (j.data ?? []).filter((d: { image_id?: string }) => d.image_id).map((d: Record<string, any>) => ({
      id: 'aic:' + d.id, fonte: 'aic', titulo: limpa(d.title) || 'Sem título', autor: d.artist_title || undefined, data: d.date_display || undefined,
      imagem: `${iiif}/${d.image_id}/full/400,/0/default.jpg`, imagemGrande: `${iiif}/${d.image_id}/full/843,/0/default.jpg`,
      link: `https://www.artic.edu/artworks/${d.id}`, licenca: d.is_public_domain ? 'Domínio público (CC0)' : 'Uso pessoal · direitos do autor (Art Institute of Chicago)',
      termos: palavras(d.classification_title, d.medium_display, d.place_of_origin, d.style_title, ...(d.subject_titles ?? []).slice(0, 5)),
    }))
  },
}

/** The Metropolitan Museum of Art — Open Access (busca devolve ids; cada objeto é uma chamada). */
const met: Fonte = {
  id: 'met', nome: 'The Met', site: 'https://www.metmuseum.org',
  async buscar(q, n, pagina) {
    const j = await comTempo(`https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(q)}`)
    const ids: number[] = (j.objectIDs ?? []).slice((pagina - 1) * n * 2, pagina * n * 2)
    const objs = await Promise.all(ids.map((id) => comTempo(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`, undefined, 9000).catch(() => null)))
    return objs.filter((o) => o?.primaryImageSmall).slice(0, n).map((o: Record<string, any>) => ({
      id: 'met:' + o.objectID, fonte: 'met', titulo: limpa(o.title) || 'Sem título', autor: o.artistDisplayName || undefined, data: o.objectDate || undefined,
      imagem: o.primaryImageSmall, imagemGrande: o.primaryImageSmall, link: o.objectURL || `https://www.metmuseum.org/art/collection/search/${o.objectID}`,
      licenca: o.isPublicDomain ? 'Domínio público (Open Access, CC0)' : 'Uso pessoal · direitos do autor (The Met)',
      termos: palavras(o.classification, o.medium, o.culture, o.department, o.objectName, ...(o.tags ?? []).map((t: { term: string }) => t.term).slice(0, 5)),
    }))
  },
}

/** Wikimedia Commons — arquivos de mídia livres, com autoria e licença de cada um. */
const wm: Fonte = {
  id: 'wm', nome: 'Wikimedia Commons', site: 'https://commons.wikimedia.org',
  async buscar(q, n, pagina) {
    const url = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6' +
      `&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrlimit=${n}&gsroffset=${(pagina - 1) * n}` +
      '&prop=imageinfo|categories&clshow=!hidden&cllimit=8&iiprop=url|extmetadata|mime&iiurlwidth=500&iiextmetadatafilter=Artist|LicenseShortName|ObjectName|ImageDescription|DateTimeOriginal'
    const j = await comTempo(url)
    const ps = Object.values(j.query?.pages ?? {}) as Record<string, any>[]
    return ps.filter((p) => p.imageinfo?.[0]?.thumburl && /jpe?g|png|webp/.test(p.imageinfo[0].mime ?? '')).map((p) => {
      const ii = p.imageinfo[0]; const m = ii.extmetadata ?? {}
      const titulo = limpa(m.ObjectName?.value) || p.title.replace(/^File:/, '').replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' ')
      return {
        id: 'wm:' + p.title, fonte: 'wm' as const, titulo: titulo.slice(0, 140), autor: limpa(m.Artist?.value).slice(0, 80) || undefined, data: limpa(m.DateTimeOriginal?.value).slice(0, 20) || undefined,
        imagem: ii.thumburl, imagemGrande: ii.thumburl, link: ii.descriptionurl, licenca: limpa(m.LicenseShortName?.value) || 'Ver licença na fonte',
        termos: palavras(...(p.categories ?? []).map((c: { title: string }) => c.title.replace(/^Category:/, ''))),
      }
    })
  },
}

/** Cleveland Museum of Art — Open Access, só obras CC0, com imagem. Forte em cerâmica asiática e europeia. */
const cma: Fonte = {
  id: 'cma', nome: 'Cleveland Museum of Art', site: 'https://www.clevelandart.org',
  async buscar(q, n, pagina) {
    const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(q)}&has_image=1&limit=${n}&skip=${(pagina - 1) * n}` +
      '&fields=id,title,creators,creation_date,images,url,type,technique,culture,department,share_license_status'
    const j = await comTempo(url)
    return (j.data ?? []).filter((d: Record<string, any>) => d.images?.web?.url).map((d: Record<string, any>) => ({
      id: 'cma:' + d.id, fonte: 'cma' as const, titulo: limpa(d.title) || 'Sem título',
      autor: limpa(d.creators?.[0]?.description).replace(/\s*\(.*$/, '') || undefined, data: d.creation_date || undefined,
      imagem: d.images.web.url, imagemGrande: d.images.web.url, link: d.url || `https://www.clevelandart.org/art/${d.id}`,
      licenca: d.share_license_status === 'CC0' ? 'Domínio público (CC0)' : 'Uso pessoal · direitos do autor (Cleveland)',
      termos: palavras(d.type, d.technique, ...(d.culture ?? []).slice(0, 2), d.department),
    }))
  },
}

/** Victoria and Albert Museum (Londres) — um dos maiores acervos de cerâmica do mundo. Imagens IIIF para uso pessoal e de estudo. */
const vam: Fonte = {
  id: 'vam', nome: 'Victoria and Albert Museum', site: 'https://collections.vam.ac.uk',
  async buscar(q, n, pagina, periodo) {
    const faixa = (periodo?.de != null ? `&year_made_from=${periodo.de}` : '') + (periodo?.ate != null ? `&year_made_to=${periodo.ate}` : '')
    const j = await comTempo(`https://api.vam.ac.uk/v2/objects/search?q=${encodeURIComponent(q)}&images_exist=1&page_size=${n}&page=${pagina}${faixa}`)
    return (j.records ?? []).filter((r: Record<string, any>) => r._images?._iiif_image_base_url).map((r: Record<string, any>) => {
      const base = r._images._iiif_image_base_url
      const autor = r._primaryMaker?.name && !/^unknown$/i.test(r._primaryMaker.name) ? r._primaryMaker.name : undefined
      return {
        id: 'vam:' + r.systemNumber, fonte: 'vam' as const, titulo: limpa(r._primaryTitle) || r.objectType || 'Sem título', autor, data: r._primaryDate || undefined,
        imagem: `${base}full/!500,500/0/default.jpg`, imagemGrande: `${base}full/!1200,1200/0/default.jpg`,
        link: `https://collections.vam.ac.uk/item/${r.systemNumber}/`, licenca: '© Victoria and Albert Museum, uso pessoal e de estudo',
        termos: palavras(r.objectType, r._primaryPlace),
      }
    })
  },
}

/** SMK, Galeria Nacional da Dinamarca — API aberta (inclui obras com direitos, para uso pessoal). */
const smk: Fonte = {
  id: 'smk', nome: 'SMK (Dinamarca)', site: 'https://open.smk.dk',
  async buscar(q, n, pagina) {
    const url = `https://api.smk.dk/api/v1/art/search/?keys=${encodeURIComponent(q)}&offset=${(pagina - 1) * n}&rows=${n}` +
      '&filters=' + encodeURIComponent('[has_image:true]') + '&lang=en'
    const j = await comTempo(url)
    return (j.items ?? []).filter((i: Record<string, any>) => i.image_thumbnail).map((i: Record<string, any>) => ({
      id: 'smk:' + i.object_number, fonte: 'smk' as const, titulo: limpa(i.titles?.[0]?.title) || 'Sem título',
      autor: i.artist?.[0] || undefined, data: i.production_date?.[0]?.period || undefined,
      imagem: i.image_thumbnail, imagemGrande: i.image_iiif_id ? `${i.image_iiif_id}/full/!1200,1200/0/default.jpg` : i.image_thumbnail,
      link: i.frontend_url || `https://open.smk.dk/artwork/image/${i.object_number}`, licenca: i.public_domain ? 'Domínio público (SMK Open)' : 'Uso pessoal · direitos do autor (SMK)',
      termos: palavras(...(i.object_names ?? []).map((o: { name: string }) => o.name), ...(i.techniques ?? []), ...(i.materials ?? [])),
    }))
  },
}

/** Rijksmuseum (Amsterdam) — API de dados aberta (Linked Art), sem chave. A busca devolve endereços; cada obra é uma chamada. */
const RIJKS_VAZIAS = new Set(['the', 'and', 'with', 'of', 'for', 'figure', 'design', 'art', 'object'])
const rijks: Fonte = {
  id: 'rijks', nome: 'Rijksmuseum', site: 'https://www.rijksmuseum.nl',
  async buscar(q, n, pagina) {
    // a busca do Rijks é por campo e por palavra: tenta tipo, material, técnica e descrição com as palavras da consulta
    const ws = q.toLowerCase().split(/\s+/).filter((w) => w.length > 2 && !RIJKS_VAZIAS.has(w))
    if (!ws.length) return []
    const ult = ws[ws.length - 1], pri = ws[0]
    const pedidos = [`type=${ult}`, `material=${pri}`, `technique=${pri}`, `description=${ult}`]
    const listas = await Promise.all(pedidos.map((p) => comTempo(`https://data.rijksmuseum.nl/search/collection?${p.replace(/=(.*)$/, (_, v) => '=' + encodeURIComponent(v))}&imageAvailable=true`).catch(() => null)))
    const ids = [...new Set(listas.flatMap((l) => (l?.orderedItems ?? []).map((x: { id: string }) => x.id)))]
    const fatia = ids.slice((pagina - 1) * n, pagina * n)
    const objs = await Promise.all(fatia.map((id) => comTempo(id, { headers: { Accept: 'application/ld+json' } }, 9000).catch(() => null)))
    return objs.filter(Boolean).map((o: Record<string, any>) => {
      const txt = JSON.stringify(o)
      const img = txt.match(/https:\/\/iiif\.micr\.io\/[A-Za-z0-9]+/)?.[0]
      if (!img) return null
      const nomes = (o.identified_by ?? []).filter((x: { type: string }) => x.type === 'Name').map((x: { content: string }) => x.content)
      const pag = txt.match(/https:\/\/www\.rijksmuseum\.nl\/[a-z]{2}\/collectie\/object\/[^"]+/)?.[0]
      const autor = txt.match(/"notation":\[\{"@language":"en","@value":"([^"]+)"/)?.[1]
      const data = o.produced_by?.timespan?.identified_by?.[0]?.content
      const id = String(o.id).split('/').pop()
      return {
        id: 'rijks:' + id, fonte: 'rijks' as const, titulo: limpa(nomes[0]) || 'Sem título', autor: autor && !/^anonymous$/i.test(autor) ? autor : undefined, data,
        imagem: `${img}/full/!500,500/0/default.jpg`, imagemGrande: `${img}/full/!1200,1200/0/default.jpg`,
        link: pag || String(o.id), licenca: 'Domínio público (Rijksmuseum)', termos: palavras(...ws),
      }
    }).filter(Boolean) as ItemDescoberta[]
  },
}

/** Europeana — reúne milhares de museus europeus. A chave gratuita fica só na Vercel (EUROPEANA_KEY); a ponte a acrescenta. */
const licencaEu = (u?: string) => !u ? 'Uso pessoal · ver direitos na fonte' : /publicdomain/.test(u) ? 'Domínio público' : /creativecommons\.org\/licenses\/([a-z-]+)/.test(u) ? 'CC ' + u.match(/licenses\/([a-z-]+)/)![1].toUpperCase() : 'Uso pessoal · ver direitos na fonte'
const eu: Fonte = {
  id: 'eu', nome: 'Europeana', site: 'https://www.europeana.eu',
  async buscar(q, n, pagina, periodo) {
    const url = `https://api.europeana.eu/record/v2/search.json?query=${encodeURIComponent(q)}&rows=${n}&start=${(pagina - 1) * n + 1}` +
      '&media=true&thumbnail=true&qf=TYPE:IMAGE&profile=standard' +
      (periodo?.de != null || periodo?.ate != null ? '&qf=' + encodeURIComponent(`YEAR:[${periodo?.de ?? '*'} TO ${periodo?.ate ?? '*'}]`) : '')
    const j = await comTempo(url).catch((e: Error) => { throw /HTTP 503/.test(e.message) ? new Error('falta a chave gratuita EUROPEANA_KEY na Vercel') : e })
    return (j.items ?? []).filter((i: Record<string, any>) => i.edmPreview?.[0]).map((i: Record<string, any>) => {
      const prev = i.edmPreview[0] + '&size=w400'
      const grande = i.edmIsShownBy?.[0]?.startsWith('https://') ? i.edmIsShownBy[0] : prev
      const autor = (i.dcCreator ?? []).find((c: string) => !/^https?:|_person$|^\d/.test(c))
      return {
        id: 'eu:' + i.id, fonte: 'eu' as const, titulo: limpa(i.title?.[0]).slice(0, 140) || 'Sem título', autor, data: i.year?.[0],
        imagem: prev, imagemGrande: grande, link: String(i.guid ?? '').replace(/\?utm_.*$/, '') || `https://www.europeana.eu/item${i.id}`,
        licenca: licencaEu(i.rights?.[0]) + (i.dataProvider?.[0] ? ' · ' + i.dataProvider[0] : ''),
        termos: palavras(...(i.dcSubjectLangAware?.en ?? []).slice(0, 4), ...(i.dcTypeLangAware?.en ?? []).slice(0, 2)),
      }
    })
  },
}

/** Minneapolis Institute of Art (Mia) — busca aberta, sem chave. Forte em Artes das Américas (pré-colombiana, andina, mesoamericana). */
const mia: Fonte = {
  id: 'mia', nome: 'Minneapolis Institute of Art', site: 'https://collections.artsmia.org',
  async buscar(q, n, pagina) {
    const j = await comTempo(`https://search.artsmia.org/${encodeURIComponent(q + ' image:valid public_access:1')}?size=${n * 2}&from=${(pagina - 1) * n * 2}`)
    return (j.hits?.hits ?? []).map((h: { _source: Record<string, any> }) => h._source)
      .filter((s: Record<string, any>) => s.image === 'valid').slice(0, n)
      .map((s: Record<string, any>) => ({
        id: 'mia:' + s.id, fonte: 'mia' as const, titulo: limpa(s.title) || 'Sem título',
        autor: s.artist && !/artist$/i.test(s.artist) ? s.artist : (s.culture || undefined), data: s.dated || undefined,
        imagem: `https://${s.id % 7}.api.artsmia.org/400/${s.id}.jpg`, imagemGrande: s.Rights_Image_Display === 'Thumbnail' ? `https://${s.id % 7}.api.artsmia.org/400/${s.id}.jpg` : `https://${s.id % 7}.api.artsmia.org/800/${s.id}.jpg`,
        link: `https://collections.artsmia.org/art/${s.id}`, licenca: s.rights_type === 'Public Domain' ? 'Domínio público (Mia)' : 'Uso pessoal · direitos do autor (Mia)',
        termos: palavras(s.classification, s.medium, s.culture, s.country, s.object_name, s.continent),
      }))
  },
}

/** Smithsonian Open Access (Cooper Hewitt, Freer|Sackler, SAAM…): só imagens CC0 da categoria arte e design. A chave fica na Vercel. */
const si: Fonte = {
  id: 'si', nome: 'Smithsonian', site: 'https://www.si.edu/openaccess',
  async buscar(q, n, pagina) {
    const j = await comTempo(`https://api.si.edu/openaccess/api/v1.0/category/art_design/search?q=${encodeURIComponent(q)}&rows=${n * 2}&start=${(pagina - 1) * n * 2}`)
    return (j.response?.rows ?? []).map((r: Record<string, any>) => {
      const d = r.content?.descriptiveNonRepeating ?? {}; const m = (d.online_media?.media ?? []).find((x: Record<string, any>) => x.type === 'Images')
      if (!m?.thumbnail) return null
      const ind = r.content?.indexedStructured ?? {}
      const nome = (r.content?.freetext?.name ?? []).find((x: { label: string }) => /artist|maker|manufacturer|designer|potter/i.test(x.label))?.content
      return {
        id: 'si:' + r.id, fonte: 'si' as const, titulo: limpa(r.title) || 'Sem título', autor: nome ? String(nome).replace(/,\s*(American|English|French|Japanese|Chinese|German|born|active).*$/i, '').slice(0, 80) : undefined,
        data: ind.date?.[0], imagem: m.thumbnail + '&max=500', imagemGrande: m.thumbnail + '&max=1200',
        link: d.record_link || d.guid || 'https://www.si.edu/openaccess', licenca: (m.usage?.access === 'CC0' ? 'Domínio público (CC0) · ' : 'Uso pessoal · direitos do autor · ') + (d.data_source || r.unitCode || 'Smithsonian'),
        termos: palavras(...(ind.object_type ?? []).slice(0, 4), ...(ind.place ?? []).slice(0, 2), ...(ind.topic ?? []).slice(0, 3)),
      }
    }).filter(Boolean).slice(0, n) as ItemDescoberta[]
  },
}

/** Openverse — imagens com licença Creative Commons (muitas fotos de peças, ateliês e exposições contemporâneas). */
const ov: Fonte = {
  id: 'ov', nome: 'Openverse', site: 'https://openverse.org',
  async buscar(q, n, pagina) {
    const j = await comTempo(`https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=${n}&page=${pagina}&mature=false`)
    return (j.results ?? []).filter((r: Record<string, any>) => r.thumbnail && r.url).map((r: Record<string, any>) => ({
      id: 'ov:' + r.id, fonte: 'ov' as const, titulo: limpa(r.title).slice(0, 140) || 'Sem título', autor: undefined,
      imagem: r.thumbnail, imagemGrande: r.url, link: r.foreign_landing_url || r.url,
      licenca: `CC ${String(r.license ?? '').toUpperCase()}${r.creator ? ' · imagem de ' + String(r.creator).slice(0, 60) : ''}`,
      termos: palavras(...(r.tags ?? []).slice(0, 8).map((t: { name: string }) => t.name)),
    }))
  },
}

/** Library of Congress (Prints & Photographs) — gravuras, cartazes, ilustrações, caricaturas e estampas japonesas. API oficial, sem chave. */
const loc: Fonte = {
  id: 'loc', nome: 'Library of Congress', site: 'https://www.loc.gov/pictures/',
  async buscar(q, n, pagina) {
    // a API da LoC costuma levar 5 a 15 s na primeira vez (depois a ponte guarda em cache); por isso o prazo maior
    const j = await comTempo(`https://www.loc.gov/photos/?q=${encodeURIComponent(q)}&fo=json&at=results&c=${n * 2}&sp=${pagina}&fa=online-format:image`, undefined, 25000)
    // as imagens da LoC só abrem pela ponte (o Cloudflare deles barra o navegador); a versão grande vem do IIIF
    const ponte = (u: string) => '/api/fonte-node?u=' + encodeURIComponent(u)
    const iiif = (u: string, lado: number) => u.replace(/^https:\/\/tile\.loc\.gov\/storage-services\/service\/(.+)\.(jpg|gif)(#.*)?$/, (_, c) => `https://tile.loc.gov/image-services/iiif/service:${c.replace(/\//g, ':')}/full/!${lado},${lado}/0/default.jpg`)
    return (j.results ?? []).map((r: Record<string, any>) => {
      // a versão "r" (640 px) é a base mais confiável do IIIF; sem ela, só há miniatura e a obra fica de fora
      const base = (r.image_url ?? []).find((u: string) => /^https:\/\/tile\.loc\.gov\/storage-services\/service\/.+r\.jpg(#|$)/.test(u))
      if (!base) return null
      const autor = (r.contributor ?? [])[0]
      return {
        id: 'loc:' + String(r.id ?? r.url).replace(/^https?:\/\/www\.loc\.gov\//, '').replace(/\/$/, ''), fonte: 'loc' as const,
        titulo: limpa(r.title).slice(0, 140) || 'Sem título', autor: autor ? String(autor).replace(/\b\w/g, (c) => c.toUpperCase()).slice(0, 80) : undefined,
        data: r.date ? String(r.date).slice(0, 4) : undefined, imagem: ponte(iiif(base, 500)), imagemGrande: ponte(iiif(base, 1400)),
        link: r.url || r.id, licenca: (/no known restrictions/i.test(String(r.rights ?? '')) ? 'Sem restrições conhecidas' : 'Uso pessoal · confira os direitos') + ' (Library of Congress)',
        termos: palavras(...(r.subject ?? []).slice(0, 6), ...(r.original_format ?? []).slice(0, 2)),
      }
    }).filter(Boolean).slice(0, n) as ItemDescoberta[]
  },
}

/**
 * Revistas e blogs de arte e ilustração atuais (Colossal, BOOOOOOOM!, Artaxis, Ceramics Now…), pelo RSS público de cada site
 * (api/revistas.js). Cada post vira até 3 imagens. Só tem obra recente: em épocas antigas a fonte fica quieta.
 */
const IDS = Object.keys(SITES)
const doTipo = (...t: string[]) => IDS.filter((id) => t.includes(SITES[id].tipo))
const SITES_CERAMICA = [...doTipo('ceramica'), 'colossal']
const SITES_ILUSTRACAO = doTipo('ilustracao')
/** Revistas que você desligou no painel Fontes (ajuste sincronizado entre aparelhos). */
export const CHAVE_REVISTAS_OFF = 'descobrir.revistasDesligadas'
/** Site que falhou (sem feed, bloqueio) descansa 24 h neste aparelho, para não gastar consultas. */
const PAUSA_REV = 'rev.pausa'
const lerPausas = (): Record<string, number> => { try { return JSON.parse(localStorage.getItem(PAUSA_REV) ?? '{}') } catch { return {} } }
export const sitePausado = (s: string) => (lerPausas()[s] ?? 0) > Date.now()
export const retomarSite = (s: string) => { try { const p = lerPausas(); delete p[s]; localStorage.setItem(PAUSA_REV, JSON.stringify(p)) } catch { /* sem armazenamento */ } }
const pausarSite = (s: string) => { try { const p = lerPausas(); p[s] = Date.now() + 86400000; localStorage.setItem(PAUSA_REV, JSON.stringify(p)) } catch { /* sem armazenamento */ } }
const UNIV_ILUSTRACAO = /ilustracao|gravura|pintura|literatura|design|fotografia/
const UNIV_CERAMICA = /ceramica|escultura|esmalte|americas/
const rev: Fonte = {
  id: 'rev', nome: 'Revistas de arte', site: 'https://www.thisiscolossal.com',
  async buscar(q, n, pagina, periodo, universo) {
    if (periodo?.ate != null && periodo.ate < 1990) return []
    const desligadas = new Set(((await db.ajustes.get(CHAVE_REVISTAS_OFF))?.valor as string[] | undefined) ?? [])
    const ligadas = (xs: string[]) => xs.filter((s) => !desligadas.has(s))
    let base = ligadas(universo && UNIV_ILUSTRACAO.test(universo) ? SITES_ILUSTRACAO : universo && UNIV_CERAMICA.test(universo) ? SITES_CERAMICA : IDS)
    if (!base.length) base = ligadas(IDS)
    if (!base.length) return []
    const pausas = lerPausas(); const agora = Date.now()
    const lista = base.filter((s) => !(pausas[s] > agora))
    // cada consulta vai a 3 sites sorteados (todos de uma vez pesaria demais); às vezes um deles é brasileiro
    const sorteio = [...(lista.length ? lista : base)].sort(() => Math.random() - .5).slice(0, 3)
    // às vezes uma das três é brasileira ou japonesa, mesmo nos temas
    const fora = ligadas(IDS.filter((s) => (SITES[s].secao === 'brasil' || SITES[s].secao === 'japao') && !(pausas[s] > agora) && !sorteio.includes(s)))
    if (sorteio.length === 3 && fora.length && Math.random() < .35) sorteio[2] = fora[Math.floor(Math.random() * fora.length)]
    await prepararPonte()
    const res = await Promise.allSettled(sorteio.map(async (s) => {
      const c = new AbortController(); const t = setTimeout(() => c.abort(), 15000)
      try {
        const r = await fetch(`/api/revistas?s=${s}&q=${encodeURIComponent(q)}&p=${pagina}`, { signal: c.signal })
        const j = await r.json().catch(() => ({}))
        if (!r.ok) { if (r.status === 502 || r.status === 400) pausarSite(s); throw new Error(j.erro ?? `HTTP ${r.status}`) }
        return (j.itens ?? []).map((x: Record<string, any>) => ({
          id: `rev:${x.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}#${x.k}`, fonte: 'rev' as const,
          titulo: limpa(x.titulo).slice(0, 140) || 'Sem título', data: x.data, imagem: x.imagem, imagemGrande: x.imagemGrande, link: x.link,
          licenca: `© do artista · uso pessoal (via ${j.site})`, termos: palavras(...(x.termos ?? [])),
        })) as ItemDescoberta[]
      } finally { clearTimeout(t) }
    }))
    const ok = res.filter((r) => r.status === 'fulfilled').map((r) => (r as PromiseFulfilledResult<ItemDescoberta[]>).value)
    if (!ok.length) throw new Error((res[0] as PromiseRejectedResult).reason?.message ?? 'Os sites não responderam')
    // intercala os sites
    const out: ItemDescoberta[] = []
    for (let k = 0; out.length < n && k < 40; k++) for (const xs of ok) if (xs[k] && out.length < n) out.push(xs[k])
    return out
  },
}

/**
 * National Gallery of Art (Washington) — acesso aberto (CC0). Sem API de busca: o app guarda um índice dos dados abertos
 * da NGA e busca nele pelo servidor (api/nga.js). Imagens pelo IIIF oficial (api.nga.gov). Forte em gravura, desenho
 * (Index of American Design: aquarelas de cerâmica e arte popular americana), escultura e porcelana chinesa.
 */
const nga: Fonte = {
  id: 'nga', nome: 'National Gallery of Art (Washington)', site: 'https://www.nga.gov/artworks/free-images-and-open-access',
  async buscar(q, n, pagina, periodo) {
    const faixa = (periodo?.de != null ? `&de=${periodo.de}` : '') + (periodo?.ate != null ? `&ate=${periodo.ate}` : '')
    const j = await comTempo(`/api/nga?q=${encodeURIComponent(q)}&n=${n}&p=${pagina}${faixa}`)
    return (j.itens ?? []).map((x: Record<string, any>) => ({
      id: 'nga:' + x.id, fonte: 'nga' as const, titulo: limpa(x.titulo) || 'Sem título', autor: x.autor || undefined, data: x.data || (x.ano ? String(x.ano) : undefined),
      imagem: x.imagem, imagemGrande: x.imagemGrande, link: x.link, licenca: 'Domínio público (NGA Open Access, CC0)', termos: palavras(...(x.termos ?? [])),
    }))
  },
}

/**
 * Are.na — blocos de imagem dos canais públicos (moodboards de artistas, designers e pesquisadores).
 * API oficial v2, busca pública sem login; responde direto ao navegador. Sem data: entra como material atual.
 */
const arena: Fonte = {
  id: 'arena', nome: 'Are.na', site: 'https://www.are.na',
  async buscar(q, n, pagina, periodo) {
    if (periodo?.ate != null && periodo.ate < 1990) return []
    const j = await comTempo(`https://api.are.na/v2/search?q=${encodeURIComponent(q)}&per=${Math.min(40, n * 2)}&page=${pagina}`)
    return (j.blocks ?? []).filter((b: Record<string, any>) => b.class === 'Image' && b.image?.display?.url).slice(0, n).map((b: Record<string, any>) => {
      // muitos blocos têm só o nome do arquivo como título: tira extensão; código ou número vira "Sem título"
      const bruto = limpa(b.title || b.generated_title).replace(/\.(jpe?g|png|webp|gif)(\?.*)?$/i, '')
      const titulo = /\s/.test(bruto) ? bruto : /\d{3}|^[a-f0-9-]{16,}$/i.test(bruto) ? '' : bruto.replace(/[-_]+/g, ' ')
      const prov = String(b.source?.provider?.name ?? '')
      const fonteOrig = /^https?:/.test(prov) ? (/instagram|fbcdn/.test(prov) ? 'Instagram' : /twimg/.test(prov) ? 'X' : /pinimg|pinterest/.test(prov) ? 'Pinterest' : '') : prov
      return {
        id: 'arena:' + b.id, fonte: 'arena' as const, titulo: titulo.slice(0, 140) || 'Sem título',
        imagem: b.image.display.url, imagemGrande: b.image.large?.url || b.image.original?.url || b.image.display.url,
        link: `https://www.are.na/block/${b.id}`,
        licenca: `© do autor · uso pessoal (via Are.na${b.user?.full_name ? ', salvo por ' + String(b.user.full_name).slice(0, 40) : ''}${fonteOrig ? ', origem ' + fonteOrig : ''})`,
        termos: palavras(...q.split(/\s+/), limpa(b.description).slice(0, 120)),
      }
    })
  },
}

export const FONTES: Fonte[] = [aic, met, wm, cma, vam, smk, rijks, eu, mia, si, ov, loc, nga, rev, arena]
export const FONTE: Record<FonteId, Fonte> = { aic, met, wm, cma, vam, smk, rijks, eu, mia, si, ov, loc, rev, nga, arena }

/** Fontes que dependem de configuração: mostradas com o estado real, nunca simuladas. */
export const FONTES_PENDENTES = [
  { nome: 'Artsy, Glazy, Digitalfire', estado: 'Artsy não tem API aberta para buscar obras. Glazy (receitas de esmalte) e Digitalfire (técnica) são texto e receitas, não um feed de imagens.' },
  { nome: 'Behance, Dribbble, ArtStation, Carbonmade', estado: 'Sem API aberta para buscar trabalhos de outras pessoas. Salve o que gostar pelo Recortes ou pelo Pinterest.' },
  { nome: 'Cosmos (cosmos.so)', estado: 'Sem API pública nem RSS, e o site proíbe leitura automática do /api. Salve o que gostar pelo Recortes.' },
  { nome: 'Savee (savee.com)', estado: 'Sem API pública nem RSS; o feed e a API são fechados para leitura automática. Salve o que gostar pelo Recortes.' },
  { nome: 'Archello', estado: 'Sem API nem RSS, e o site barra qualquer leitura automática (Cloudflare). Fica de fora para não fazer scraping.' },
  { nome: 'Pinterest', estado: 'Não conectado. A API oficial só dá acesso às suas pastas e pins salvos (etapa 4).' },
]

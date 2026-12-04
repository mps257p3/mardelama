/** ZIP simples, sem compressão (fotos já são comprimidas): monta o arquivo em partes, sem juntar tudo na memória. */
const TABELA = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 }
  return t
})()
function crc32(b: Uint8Array) {
  let c = 0xffffffff
  for (let i = 0; i < b.length; i++) c = TABELA[(c ^ b[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

export class Zip {
  private partes: BlobPart[] = []
  private central: Uint8Array[] = []
  private pos = 0
  private n = 0
  private usados = new Set<string>()

  /** Nome único dentro do ZIP (repete com " (2)", " (3)"…). */
  nome(caminho: string) {
    let c = caminho, i = 2
    const m = caminho.match(/^(.*?)(\.[^./]+)?$/)!
    while (this.usados.has(c)) c = `${m[1]} (${i++})${m[2] ?? ''}`
    this.usados.add(c)
    return c
  }

  async add(caminho: string, dado: Blob | string) {
    const bytes = typeof dado === 'string' ? new TextEncoder().encode(dado) : new Uint8Array(await dado.arrayBuffer())
    const nome = new TextEncoder().encode(this.nome(caminho))
    const crc = crc32(bytes)
    const d = new Date()
    const hora = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)
    const data = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()
    const loc = new DataView(new ArrayBuffer(30))
    loc.setUint32(0, 0x04034b50, true); loc.setUint16(4, 20, true); loc.setUint16(6, 0x0800, true) // UTF-8
    loc.setUint16(8, 0, true); loc.setUint16(10, hora, true); loc.setUint16(12, data, true)
    loc.setUint32(14, crc, true); loc.setUint32(18, bytes.length, true); loc.setUint32(22, bytes.length, true)
    loc.setUint16(26, nome.length, true); loc.setUint16(28, 0, true)
    const cen = new DataView(new ArrayBuffer(46))
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true)
    cen.setUint16(10, 0, true); cen.setUint16(12, hora, true); cen.setUint16(14, data, true)
    cen.setUint32(16, crc, true); cen.setUint32(20, bytes.length, true); cen.setUint32(24, bytes.length, true)
    cen.setUint16(28, nome.length, true); cen.setUint32(42, this.pos, true)
    this.partes.push(loc.buffer, nome, typeof dado === 'string' ? bytes : dado)
    this.central.push(new Uint8Array(cen.buffer), nome)
    this.pos += 30 + nome.length + bytes.length
    this.n++
  }

  fechar() {
    const tam = this.central.reduce((s, x) => s + x.length, 0)
    const fim = new DataView(new ArrayBuffer(22))
    fim.setUint32(0, 0x06054b50, true); fim.setUint16(8, this.n, true); fim.setUint16(10, this.n, true)
    fim.setUint32(12, tam, true); fim.setUint32(16, this.pos, true)
    return new Blob([...this.partes, ...this.central as BlobPart[], fim.buffer], { type: 'application/zip' })
  }
}

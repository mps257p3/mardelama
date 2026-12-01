import type { Obra } from './schema'

/**
 * Mais obras para os estudos (pedido de 01/12/2026: até 20 obras por artista no mural de Referências › Artistas › Obras).
 * Primeira leva. Fontes: sites oficiais, galerias e museus, conferidos em 01/12/2026.
 */
type O = Omit<Obra, 'id' | 'criadoEm' | 'atualizadoEm' | 'excluido' | 'favorito' | 'tags'> & { tags?: string[] }

const KW = 'https://www.takurokuwata.com/'
const kw = (n: string, titulo: string, ano: string, dimensoes: string | undefined, materiais: string): [string, O] =>
  [`obra-kuwata-site-${n}`, { artistaId: 'art-kuwata', titulo, ano, dimensoes, materiais, imagem: `${KW}assets/images/home/${n}/main.jpg`, fonte: KW, credito: 'Takuro Kuwata (site oficial)' }]

export const OBRAS_EXTRAS1: [string, O][] = [
  kw('001', 'Tea bowl', '2009', '22 × 19 × 19 cm', 'Porcelana, esmalte, pigmento, platina'),
  kw('008', 'Tea bowl', '2009', '22 × 19 × 19 cm', 'Porcelana, esmalte, pigmento'),
  kw('004', 'Tea bowl', '2012', undefined, 'Porcelana, pedra, esmalte, pigmento, ouro'),
  kw('003', 'Tea bowl', '2013', '13,5 × 16 × 14 cm', 'Porcelana, pedra, esmalte, pigmento, ouro'),
  kw('007', 'Platinum decorated stone-burst ball', '2013', '11 × 27,5 × 17,5 cm', 'Porcelana, pedra, esmalte, platina'),
  kw('009', 'Bowl', '2014', '30 × 39 × 38 cm', 'Porcelana, esmalte, pigmento, aço'),
  kw('006', 'Untitled', '2014', '14,5 × 15,5 × 14 cm', 'Porcelana, pedra, esmalte, pigmento'),
  kw('016', 'Tea bowl', '2016', '185 × 50 × 50 cm', 'Porcelana, esmalte, pigmento, aço'),
  kw('011', 'Tea bowl', '2017', '17,5 × 17,6 × 17,5 cm', 'Porcelana, pedra, esmalte, pigmento'),
  kw('002', 'Untitled', '2017', '21,7 × 20,2 × 13,5 cm', 'Porcelana, esmalte, pigmento'),
  kw('005', 'Tea bowl', '2017', '23,5 × 24,5 × 20,5 cm', 'Porcelana, esmalte, pigmento, ouro'),
  kw('017', 'Untitled', '2017', '110 × 110 × 7,5 cm', 'Porcelana, esmalte, pigmento, aço, ouro'),
  kw('012', 'Tea bowl', '2017', '39 × 42,7 × 42,5 cm', 'Porcelana, esmalte, pigmento, aço, ouro'),
  kw('010', 'Tea bowl', '2017', '14,5 × 15,3 × 15,3 cm', 'Porcelana, pedra, esmalte, pigmento, ouro, platina'),
  kw('013', 'Tea bowl', '2018', '15,9 × 19,2 × 18,1 cm', 'Porcelana, esmalte, pigmento, ouro, platina'),
  kw('018', 'Untitled', '2020', '23,5 × 32,3 × 31,7 cm', 'Porcelana, esmalte, pigmento, ouro, platina'),
  kw('015', 'Tea bowl', '2021', '55 × 53,5 × 51 cm', 'Porcelana, esmalte, pigmento, aço, platina'),

  ['obra-segawa-sm20', { artistaId: 'art-segawa', titulo: 'Small Mug #SM20', dimensoes: '8 cm de altura; 8 oz', materiais: 'Porcelana, colagem, esmalte à mão', imagem: 'https://www.saranyc.com/cdn/shop/files/DSC09823_8171a74a-d644-4c66-97c9-af64f84a13af_600x.jpg?v=1793815750', fonte: 'https://www.saranyc.com/products/small-mug-sm20', credito: 'Yuta Segawa, via Sara Japanese Pottery' }],
  ['obra-segawa-sm8', { artistaId: 'art-segawa', titulo: 'Small Mug #SM8', dimensoes: '8 cm de altura; 8 oz', materiais: 'Porcelana, colagem, esmalte à mão', imagem: 'https://www.saranyc.com/cdn/shop/files/DSC09765_2a53b4a0-ba2f-43eb-bb75-0a546760eee8_600x.jpg?v=1793815189', fonte: 'https://www.saranyc.com/products/small-mug-sm8', credito: 'Yuta Segawa, via Sara Japanese Pottery' }],

  ['obra-andreetta-cilindro-cru', { artistaId: 'art-andreetta', titulo: 'Vaso cilindro cru', dimensoes: '26,5 × 9 cm', materiais: 'Grés de alta temperatura, esmaltado à mão', imagem: 'https://images.tcdn.com.br/img/img_prod/1273355/vaso_cilindro_cru_201_1_a4d303da908096bd18ab0e8eaa0dcf28.jpg', fonte: 'https://www.nataliaandreetta.com/vasos/vaso-cilindro-cru', credito: 'Natália Andreetta (loja oficial)' }],

  ['obra-odundo-met-1997', { artistaId: 'art-odundo', titulo: 'Untitled', ano: '1997', dimensoes: '50,2 × 33 × 26,7 cm', materiais: 'Argila vermelha, redução parcial', imagem: 'https://images.metmuseum.org/CRDImages/ma/web-additional/DP-21309-001.jpg', fonte: 'https://www.metmuseum.org/art/collection/search/487064', credito: 'The Metropolitan Museum of Art (1998.328)' }],

  ['obra-westerlund-citrus', { artistaId: 'art-westerlund', titulo: 'Citrus sculptural bowl', dimensoes: '18 cm de altura, 33 cm de diâmetro', materiais: 'Grés em biscoito com tecido, ráfia e contas; esmaltado por dentro', imagem: 'https://static1.squarespace.com/static/59ee0805bff200ece07d71e1/59ee202c85ede16879a7dafd/6726b734c0339a6e589e05ee/1795811727389/ALX_4735-Edit-Edit_low_res.jpg?format=1500w', fonte: 'https://www.annawesterlund.com/shop/p/daylight', credito: 'Anna Westerlund (loja oficial)' }],
  ['obra-westerlund-parede-1', { artistaId: 'art-westerlund', titulo: 'Peça de parede (porcelana bordada)', materiais: 'Porcelana com bordado em linha preta', imagem: 'https://images.squarespace-cdn.com/content/v1/59ee0805bff200ece07d71e1/c57d7b1c-efd6-4413-84da-4fd69a9fc374/FPM_2667-3-Edit_med_res.jpg', fonte: 'https://www.annawesterlund.com/art-pieces', credito: 'Anna Westerlund (site oficial)' }],
  ['obra-westerlund-parede-2', { artistaId: 'art-westerlund', titulo: 'Peça de parede (detalhe)', materiais: 'Porcelana com bordado em linha preta', imagem: 'https://images.squarespace-cdn.com/content/v1/59ee0805bff200ece07d71e1/d0e18425-51f9-43f0-a1a8-fa5dd414d43e/FPM_2659-3-Edit_med_res.JPG', fonte: 'https://www.annawesterlund.com/art-pieces', credito: 'Anna Westerlund (site oficial)' }],

  ['obra-englund-jaca19', { artistaId: 'art-englund', titulo: 'Jaca Vase No.19', serie: 'Jaca', dimensoes: '25 × 18 cm', materiais: 'Grés cru off-white por fora, esmalte brilhante por dentro', imagem: 'https://static1.squarespace.com/static/5c2d184b36099b1bd5f49412/61f70292fd22fc7156693f07/6a1071423fda827df9cad1c2/1782085355980/4B8887CE-98EB-4FE4-AC56-E96E12BFECA7.png?format=1500w', fonte: 'https://www.hannaenglundceramics.com/jaca-collection/jaca-vase-no19', credito: 'Hanna Englund (site oficial)' }],

  ['obra-crittenden-pinkskies', { artistaId: 'art-crittenden', titulo: 'Pink Skies', ano: '2026', dimensoes: '28 × 21,5 cm', materiais: 'Cianotipia e azulejos de cerâmica sobre painel de madeira', imagem: 'https://static1.squarespace.com/static/65ea08eeebf59a1ea1f2d35b/65ea09d9e223992e9a187a4f/6a74cdc998f72327f79c82a5/1788256653130/IMG_7689.jpg?format=1500w', fonte: 'https://camillacrittenden.com/artwork/p/pink-skies', credito: 'Camilla Crittenden (site oficial)' }],
  ['obra-crittenden-tethered', { artistaId: 'art-crittenden', titulo: 'Tethered', ano: '2026', dimensoes: '32 × 25,5 cm', materiais: 'Cianotipia e azulejos de cerâmica sobre painel de madeira', imagem: 'https://static1.squarespace.com/static/65ea08eeebf59a1ea1f2d35b/65ea09d9e223992e9a187a4f/6a74d7de5828ec49617def88/1788256675698/tethered.jpg?format=1500w', fonte: 'https://camillacrittenden.com/artwork/p/pink-skies-yfhca', credito: 'Camilla Crittenden (site oficial)' }],
]

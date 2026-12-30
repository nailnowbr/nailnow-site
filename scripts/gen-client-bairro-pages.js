// Gera páginas de cliente por bairro (manicure-a-domicilio-*.html)
// seguindo a estrutura de manicure-a-domicilio-moema.html.
//
// Rodar: node scripts/gen-client-bairro-pages.js
//
// Irmão de gen-bairro-pages.js (que gera páginas de recrutamento).
// Preposição por bairro: "em" (default), "no" (masculino com artigo),
// "na" (feminino com artigo). Checar cada bairro antes de adicionar.
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, '..');

const bairros = [
  // ---- Lote 1 (29/12/2026): 2 POA classe A/B + 3 SP classe A ----
  {
    slug: 'manicure-a-domicilio-independencia',
    bairro: 'Independência',
    prep: 'na',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.016,
    lng: -51.207,
    landmarks: 'rua 24 de Outubro, parque Moinhos de Vento e rua Comendador Caminha',
    landmarksShort: 'parque Moinhos de Vento',
    landmarksOg: 'região da rua 24 de Outubro, parque Moinhos de Vento e rua Comendador Caminha',
    keywordsExtras: 'manicure independencia poa, manicure centro poa, manicure moinhos de vento, esmaltacao em gel independencia',
    faqQ1: 'Vocês atendem perto do parque Moinhos de Vento ou da rua 24 de Outubro?',
    vizinhos: [
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['auxiliadora', 'Auxiliadora'],
      ['bom-fim', 'Bom Fim'],
      ['cidade-baixa', 'Cidade Baixa'],
      ['passo-dareia', "Passo d'Areia"],
      ['petropolis', 'Petrópolis'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-jardim-botanico',
    bairro: 'Jardim Botânico',
    prep: 'no',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.057,
    lng: -51.175,
    landmarks: 'Jardim Botânico de Porto Alegre, av. Protásio Alves e rua Dr. Salvador França',
    landmarksShort: 'Jardim Botânico',
    landmarksOg: 'região do Jardim Botânico, av. Protásio Alves e rua Dr. Salvador França',
    keywordsExtras: 'manicure jardim botanico poa, manicure zona leste poa, manicure petropolis, esmaltacao em gel jardim botanico',
    faqQ1: 'Vocês atendem perto do Jardim Botânico ou da av. Protásio Alves?',
    vizinhos: [
      ['petropolis', 'Petrópolis'],
      ['cristo-redentor', 'Cristo Redentor'],
      ['menino-deus', 'Menino Deus'],
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['ipanema', 'Ipanema (POA)'],
      ['bom-fim', 'Bom Fim'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-vila-nova-conceicao',
    bairro: 'Vila Nova Conceição',
    prep: 'na',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.593,
    lng: -46.671,
    landmarks: 'parque Ibirapuera, av. República do Líbano e rua Atílio Innocenti',
    landmarksShort: 'parque Ibirapuera',
    landmarksOg: 'região do parque Ibirapuera, av. República do Líbano e rua Atílio Innocenti',
    keywordsExtras: 'manicure vila nova conceicao, manicure ibirapuera sp, manicure itaim, esmaltacao em gel vila nova conceicao',
    faqQ1: 'Vocês atendem perto do parque Ibirapuera ou da av. República do Líbano?',
    vizinhos: [
      ['itaim-bibi', 'Itaim Bibi'],
      ['vila-olimpia', 'Vila Olímpia'],
      ['moema', 'Moema'],
      ['jardins', 'Jardins'],
      ['brooklin', 'Brooklin'],
      ['morumbi', 'Morumbi'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-campo-belo',
    bairro: 'Campo Belo',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.620,
    lng: -46.671,
    landmarks: 'av. Vereador José Diniz, aeroporto de Congonhas e av. Washington Luís',
    landmarksShort: 'aeroporto de Congonhas',
    landmarksOg: 'região da av. Vereador José Diniz, aeroporto de Congonhas e av. Washington Luís',
    keywordsExtras: 'manicure campo belo sp, manicure brooklin, manicure congonhas, esmaltacao em gel campo belo',
    faqQ1: 'Vocês atendem perto do aeroporto de Congonhas ou av. Vereador José Diniz?',
    vizinhos: [
      ['brooklin', 'Brooklin'],
      ['vila-olimpia', 'Vila Olímpia'],
      ['moema', 'Moema'],
      ['morumbi', 'Morumbi'],
      ['vila-mariana', 'Vila Mariana'],
      ['itaim-bibi', 'Itaim Bibi'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-jardim-paulista',
    bairro: 'Jardim Paulista',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.566,
    lng: -46.669,
    landmarks: 'av. Paulista, rua Oscar Freire, parque Trianon e rua Bela Cintra',
    landmarksShort: 'av. Paulista',
    landmarksOg: 'região da av. Paulista, rua Oscar Freire e parque Trianon',
    keywordsExtras: 'manicure jardim paulista, manicure av paulista sp, manicure jardins, esmaltacao em gel jardim paulista',
    faqQ1: 'Vocês atendem perto da av. Paulista ou da rua Oscar Freire?',
    vizinhos: [
      ['jardins', 'Jardins'],
      ['pinheiros', 'Pinheiros'],
      ['vila-madalena', 'Vila Madalena'],
      ['higienopolis', 'Higienópolis'],
      ['perdizes', 'Perdizes'],
      ['itaim-bibi', 'Itaim Bibi'],
    ],
  },
  // ---- Lote 2 (29/12/2026): 6 POA + 9 SP restantes ----
  {
    slug: 'manicure-a-domicilio-tres-figueiras',
    bairro: 'Três Figueiras',
    prep: 'em',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.021,
    lng: -51.173,
    landmarks: 'Shopping Iguatemi, av. Nilo Peçanha e rua Dr. Vale',
    landmarksShort: 'Shopping Iguatemi',
    landmarksOg: 'região do Shopping Iguatemi, av. Nilo Peçanha e rua Dr. Vale',
    keywordsExtras: 'manicure tres figueiras poa, manicure zona norte poa, manicure iguatemi, esmaltacao em gel tres figueiras',
    faqQ1: 'Vocês atendem perto do Shopping Iguatemi ou da av. Nilo Peçanha?',
    vizinhos: [
      ['chacara-das-pedras', 'Chácara das Pedras'],
      ['mont-serrat', "Mont'Serrat"],
      ['bela-vista-poa', 'Bela Vista'],
      ['petropolis', 'Petrópolis'],
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['auxiliadora', 'Auxiliadora'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-mont-serrat',
    bairro: "Mont'Serrat",
    prep: 'no',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.019,
    lng: -51.202,
    landmarks: 'av. Carlos Gomes, Hospital Moinhos de Vento e rua Dr. Flores da Cunha',
    landmarksShort: 'Hospital Moinhos de Vento',
    landmarksOg: 'região da av. Carlos Gomes, Hospital Moinhos de Vento e rua Dr. Flores da Cunha',
    keywordsExtras: 'manicure mont serrat poa, manicure moinhos de vento, manicure av carlos gomes, esmaltacao em gel mont serrat',
    faqQ1: 'Vocês atendem perto do Hospital Moinhos de Vento ou da av. Carlos Gomes?',
    vizinhos: [
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['auxiliadora', 'Auxiliadora'],
      ['bela-vista-poa', 'Bela Vista'],
      ['independencia', 'Independência'],
      ['petropolis', 'Petrópolis'],
      ['tres-figueiras', 'Três Figueiras'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-chacara-das-pedras',
    bairro: 'Chácara das Pedras',
    prep: 'na',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.028,
    lng: -51.172,
    landmarks: 'av. Nilo Peçanha, Shopping Iguatemi e rua Juvenal Miguel Bianchini',
    landmarksShort: 'Shopping Iguatemi',
    landmarksOg: 'região da av. Nilo Peçanha, Shopping Iguatemi e rua Juvenal Miguel Bianchini',
    keywordsExtras: 'manicure chacara das pedras poa, manicure zona norte poa, manicure tres figueiras, esmaltacao em gel chacara das pedras',
    faqQ1: 'Vocês atendem perto do Shopping Iguatemi ou da av. Nilo Peçanha?',
    vizinhos: [
      ['tres-figueiras', 'Três Figueiras'],
      ['bela-vista-poa', 'Bela Vista'],
      ['petropolis', 'Petrópolis'],
      ['jardim-lindoia', 'Jardim Lindóia'],
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['auxiliadora', 'Auxiliadora'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-praia-de-belas',
    bairro: 'Praia de Belas',
    prep: 'na',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.051,
    lng: -51.225,
    landmarks: 'Shopping Praia de Belas, parque Marinha do Brasil e av. Praia de Belas',
    landmarksShort: 'Shopping Praia de Belas',
    landmarksOg: 'região do Shopping Praia de Belas, parque Marinha do Brasil e av. Praia de Belas',
    keywordsExtras: 'manicure praia de belas, manicure zona central poa, manicure menino deus, esmaltacao em gel praia de belas',
    faqQ1: 'Vocês atendem perto do Shopping Praia de Belas ou do parque Marinha do Brasil?',
    vizinhos: [
      ['menino-deus', 'Menino Deus'],
      ['cidade-baixa', 'Cidade Baixa'],
      ['cristo-redentor', 'Cristo Redentor'],
      ['moinhos-de-vento', 'Moinhos de Vento'],
      ['auxiliadora', 'Auxiliadora'],
      ['bom-fim', 'Bom Fim'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-partenon',
    bairro: 'Partenon',
    prep: 'no',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.056,
    lng: -51.187,
    landmarks: 'PUCRS, av. Ipiranga e av. Bento Gonçalves',
    landmarksShort: 'PUCRS',
    landmarksOg: 'região da PUCRS, av. Ipiranga e av. Bento Gonçalves',
    keywordsExtras: 'manicure partenon poa, manicure zona leste poa, manicure pucrs, esmaltacao em gel partenon',
    faqQ1: 'Vocês atendem perto da PUCRS ou da av. Bento Gonçalves?',
    vizinhos: [
      ['jardim-botanico', 'Jardim Botânico'],
      ['petropolis', 'Petrópolis'],
      ['menino-deus', 'Menino Deus'],
      ['cristo-redentor', 'Cristo Redentor'],
      ['cidade-baixa', 'Cidade Baixa'],
      ['bom-fim', 'Bom Fim'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-tristeza',
    bairro: 'Tristeza',
    prep: 'na',
    cidade: 'Porto Alegre',
    cidadeSlug: 'porto-alegre',
    uf: 'RS',
    cidadeAbbr: 'POA',
    geoRegion: 'BR-RS',
    lat: -30.104,
    lng: -51.238,
    landmarks: 'av. Guaíba, parque Chico Mendes e av. Wenceslau Escobar',
    landmarksShort: 'av. Guaíba',
    landmarksOg: 'região da av. Guaíba, parque Chico Mendes e av. Wenceslau Escobar',
    keywordsExtras: 'manicure tristeza poa, manicure zona sul poa, manicure ipanema, esmaltacao em gel tristeza',
    faqQ1: 'Vocês atendem perto da av. Guaíba ou do parque Chico Mendes?',
    vizinhos: [
      ['ipanema', 'Ipanema (POA)'],
      ['cristo-redentor', 'Cristo Redentor'],
      ['menino-deus', 'Menino Deus'],
      ['restinga', 'Restinga'],
      ['cidade-baixa', 'Cidade Baixa'],
      ['bom-fim', 'Bom Fim'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-jardim-europa',
    bairro: 'Jardim Europa',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.573,
    lng: -46.683,
    landmarks: 'av. Europa, Shopping Cidade Jardim próximo, rua Groelândia e av. Rebouças',
    landmarksShort: 'Shopping Cidade Jardim',
    landmarksOg: 'região da av. Europa, Shopping Cidade Jardim, rua Groelândia e av. Rebouças',
    keywordsExtras: 'manicure jardim europa, manicure jardins sp, manicure cidade jardim, esmaltacao em gel jardim europa',
    faqQ1: 'Vocês atendem perto da av. Europa ou do Shopping Cidade Jardim?',
    vizinhos: [
      ['jardim-paulista', 'Jardim Paulista'],
      ['jardins', 'Jardins'],
      ['pinheiros', 'Pinheiros'],
      ['itaim-bibi', 'Itaim Bibi'],
      ['vila-nova-conceicao', 'Vila Nova Conceição'],
      ['vila-olimpia', 'Vila Olímpia'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-paraiso',
    bairro: 'Paraíso',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.573,
    lng: -46.645,
    landmarks: 'metrô Paraíso, av. Paulista, rua Vergueiro e av. Bernardino de Campos',
    landmarksShort: 'metrô Paraíso',
    landmarksOg: 'região do metrô Paraíso, av. Paulista, rua Vergueiro e av. Bernardino de Campos',
    keywordsExtras: 'manicure paraiso sp, manicure av paulista, manicure vila mariana, esmaltacao em gel paraiso',
    faqQ1: 'Vocês atendem perto do metrô Paraíso ou av. Paulista?',
    vizinhos: [
      ['jardim-paulista', 'Jardim Paulista'],
      ['vila-mariana', 'Vila Mariana'],
      ['jardins', 'Jardins'],
      ['pinheiros', 'Pinheiros'],
      ['higienopolis', 'Higienópolis'],
      ['itaim-bibi', 'Itaim Bibi'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-consolacao',
    bairro: 'Consolação',
    prep: 'na',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.552,
    lng: -46.661,
    landmarks: 'av. Paulista, rua da Consolação, Praça Roosevelt e metrô Higienópolis-Mackenzie',
    landmarksShort: 'av. Paulista',
    landmarksOg: 'região da av. Paulista, rua da Consolação e Praça Roosevelt',
    keywordsExtras: 'manicure consolacao sp, manicure centro sp, manicure higienopolis, esmaltacao em gel consolacao',
    faqQ1: 'Vocês atendem perto da av. Paulista ou da rua da Consolação?',
    vizinhos: [
      ['higienopolis', 'Higienópolis'],
      ['jardim-paulista', 'Jardim Paulista'],
      ['jardins', 'Jardins'],
      ['pinheiros', 'Pinheiros'],
      ['vila-madalena', 'Vila Madalena'],
      ['perdizes', 'Perdizes'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-pompeia',
    bairro: 'Pompeia',
    prep: 'na',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.526,
    lng: -46.685,
    landmarks: 'Sesc Pompeia, Allianz Parque, rua Clélia e av. Pompéia',
    landmarksShort: 'Sesc Pompeia',
    landmarksOg: 'região do Sesc Pompeia, Allianz Parque, rua Clélia e av. Pompéia',
    keywordsExtras: 'manicure pompeia sp, manicure allianz parque, manicure perdizes, esmaltacao em gel pompeia',
    faqQ1: 'Vocês atendem perto do Sesc Pompeia ou do Allianz Parque?',
    vizinhos: [
      ['perdizes', 'Perdizes'],
      ['vila-madalena', 'Vila Madalena'],
      ['pinheiros', 'Pinheiros'],
      ['alto-de-pinheiros', 'Alto de Pinheiros'],
      ['higienopolis', 'Higienópolis'],
      ['vila-leopoldina', 'Vila Leopoldina'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-sumare',
    bairro: 'Sumaré',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.534,
    lng: -46.682,
    landmarks: 'av. Sumaré, metrô Sumaré e parque da Água Branca',
    landmarksShort: 'metrô Sumaré',
    landmarksOg: 'região da av. Sumaré, metrô Sumaré e parque da Água Branca',
    keywordsExtras: 'manicure sumare sp, manicure av sumare, manicure perdizes, esmaltacao em gel sumare',
    faqQ1: 'Vocês atendem perto do metrô Sumaré ou da av. Sumaré?',
    vizinhos: [
      ['perdizes', 'Perdizes'],
      ['pompeia', 'Pompeia'],
      ['vila-madalena', 'Vila Madalena'],
      ['pinheiros', 'Pinheiros'],
      ['higienopolis', 'Higienópolis'],
      ['alto-de-pinheiros', 'Alto de Pinheiros'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-vila-leopoldina',
    bairro: 'Vila Leopoldina',
    prep: 'na',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.526,
    lng: -46.722,
    landmarks: 'Parque Villa-Lobos, Shopping Villa Lobos, av. Imperatriz Leopoldina e Ceagesp',
    landmarksShort: 'Shopping Villa Lobos',
    landmarksOg: 'região do Parque Villa-Lobos, Shopping Villa Lobos, av. Imperatriz Leopoldina e Ceagesp',
    keywordsExtras: 'manicure vila leopoldina, manicure villa lobos sp, manicure alto de pinheiros, esmaltacao em gel vila leopoldina',
    faqQ1: 'Vocês atendem perto do Shopping Villa Lobos ou da av. Imperatriz Leopoldina?',
    vizinhos: [
      ['pompeia', 'Pompeia'],
      ['alto-de-pinheiros', 'Alto de Pinheiros'],
      ['pinheiros', 'Pinheiros'],
      ['vila-madalena', 'Vila Madalena'],
      ['lapa', 'Lapa'],
      ['perdizes', 'Perdizes'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-butanta',
    bairro: 'Butantã',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.572,
    lng: -46.717,
    landmarks: 'USP, Instituto Butantan, av. Vital Brasil e av. Francisco Morato',
    landmarksShort: 'USP',
    landmarksOg: 'região da USP, Instituto Butantan, av. Vital Brasil e av. Francisco Morato',
    keywordsExtras: 'manicure butanta sp, manicure usp sp, manicure pinheiros, esmaltacao em gel butanta',
    faqQ1: 'Vocês atendem perto da USP ou do Instituto Butantan?',
    vizinhos: [
      ['pinheiros', 'Pinheiros'],
      ['alto-de-pinheiros', 'Alto de Pinheiros'],
      ['vila-madalena', 'Vila Madalena'],
      ['morumbi', 'Morumbi'],
      ['perdizes', 'Perdizes'],
      ['lapa', 'Lapa'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-tatuape',
    bairro: 'Tatuapé',
    prep: 'no',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.541,
    lng: -46.572,
    landmarks: 'Shopping Metrô Tatuapé, Shopping Anália Franco, av. Celso Garcia e metrô Tatuapé',
    landmarksShort: 'Shopping Metrô Tatuapé',
    landmarksOg: 'região do Shopping Metrô Tatuapé, Shopping Anália Franco, av. Celso Garcia e metrô Tatuapé',
    keywordsExtras: 'manicure tatuape sp, manicure zona leste sp, manicure shopping tatuape, esmaltacao em gel tatuape',
    faqQ1: 'Vocês atendem perto do Shopping Metrô Tatuapé ou da av. Celso Garcia?',
    vizinhos: [
      ['vila-mariana', 'Vila Mariana'],
      ['moema', 'Moema'],
      ['jardins', 'Jardins'],
      ['itaim-bibi', 'Itaim Bibi'],
      ['perdizes', 'Perdizes'],
      ['pinheiros', 'Pinheiros'],
    ],
  },
  {
    slug: 'manicure-a-domicilio-lapa',
    bairro: 'Lapa',
    prep: 'na',
    cidade: 'São Paulo',
    cidadeSlug: 'sao-paulo',
    uf: 'SP',
    cidadeAbbr: 'SP',
    geoRegion: 'BR-SP',
    lat: -23.529,
    lng: -46.701,
    landmarks: 'Shopping Bourbon, estação Lapa, rua Guaicurus e av. Antártica',
    landmarksShort: 'Shopping Bourbon',
    landmarksOg: 'região do Shopping Bourbon, estação Lapa, rua Guaicurus e av. Antártica',
    keywordsExtras: 'manicure lapa sp, manicure zona oeste sp, manicure pompeia, esmaltacao em gel lapa',
    faqQ1: 'Vocês atendem perto do Shopping Bourbon ou da estação Lapa?',
    vizinhos: [
      ['pompeia', 'Pompeia'],
      ['vila-leopoldina', 'Vila Leopoldina'],
      ['alto-de-pinheiros', 'Alto de Pinheiros'],
      ['perdizes', 'Perdizes'],
      ['pinheiros', 'Pinheiros'],
      ['butanta', 'Butantã'],
    ],
  },
];

function tpl(b) {
  const emBairro = `${b.prep} ${b.bairro}`; // "em Moema" / "na Vila Nova Conceição" / "no Jardim Paulista"
  const pathHub = `/manicure-a-domicilio-${b.cidadeSlug}`;
  const nomeHub = b.cidade;
  const bairroTitle = `${b.bairro} ${b.cidadeAbbr}`; // "Independência POA" / "Vila Nova Conceição SP"
  const vizinhosHtml = b.vizinhos
    .map(([slug, nome]) => `              <a href="/manicure-a-domicilio-${slug}">${nome}</a>`)
    .join('\n');
  return `<!doctype html>
<html lang="pt-BR" class="no-js">
  <head>
    <script src="/assets/js/force-https.js"></script>
<script src="/assets/js/tracking.js" defer></script>
<!-- Google tag (gtm.js) -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WP9Z4ZDW"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#F45CA2" />
    <meta name="apple-mobile-web-app-title" content="NailNow" />
    <meta name="format-detection" content="telephone=no" />
    <meta name="description" content="Manicure a domicílio ${emBairro}, ${b.cidade}, com profissional verificada. Pedicure, gel e alongamento em casa. 5,0 no Google (47 avaliações)." />
    <meta name="keywords" content="manicure a domicilio ${b.bairro.toLowerCase()}, manicure em casa ${b.bairro.toLowerCase()} ${b.cidadeAbbr.toLowerCase()}, pedicure a domicilio ${b.bairro.toLowerCase()}, ${b.keywordsExtras}, manicure a domicilio ${b.cidade.toLowerCase()}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="https://nailnow.app/${b.slug}" />
    <link rel="alternate" hreflang="pt-BR" href="https://nailnow.app/${b.slug}" />
    <link rel="alternate" hreflang="x-default" href="https://nailnow.app/${b.slug}" />
    <meta name="geo.region" content="${b.geoRegion}" />
    <meta name="geo.placename" content="${b.bairro}, ${b.cidade}" />
    <meta name="geo.position" content="${b.lat};${b.lng}" />
    <meta name="ICBM" content="${b.lat}, ${b.lng}" />
    <meta property="og:site_name" content="NailNow" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:title" content="Manicure a Domicílio ${b.prep === 'em' ? 'em' : b.prep} ${bairroTitle}, Hoje | NailNow" />
    <meta property="og:description" content="Manicure a domicílio ${emBairro} com profissionais verificadas. Atendemos ${b.landmarksOg}. 5,0 no Google (47 avaliações), agende em minutos." />
    <meta property="og:url" content="https://nailnow.app/${b.slug}" />
    <meta property="og:image" content="https://nailnow.app/assets/nail1-og.jpg" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="NailNow, manicure e pedicure a domicílio" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Manicure a Domicílio ${b.prep} ${bairroTitle}, Hoje | NailNow" />
    <meta name="twitter:description" content="Manicure a domicílio ${emBairro} com profissionais verificadas. Atendemos ${b.landmarksOg}. 5,0 no Google (47 avaliações), agende em minutos." />
    <meta name="twitter:image" content="https://nailnow.app/assets/nail1-og.jpg" />
    <title>Manicure a Domicílio ${b.prep} ${bairroTitle}, Hoje | NailNow</title>
    <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/inter-var-latin.woff2" crossorigin />
    <link rel="stylesheet" href="/assets/fonts/fonts.css" />
    <link rel="stylesheet" href="/styles.css" />
    <link rel="icon" type="image/svg+xml" href="/assets/nailnow-logo.svg" />
    <script src="/assets/js/menu-toggle.js" defer></script>
    <style>
      .local-seo-page main { max-width: 1080px; margin: 0 auto; padding: 56px 20px 72px; }
      .local-hero, .local-section, .local-faq, .local-cta { background: var(--card); border: 1px solid #f7d7e7; border-radius: 24px; box-shadow: var(--shadow); }
      .local-hero { padding: 36px; margin-bottom: 24px; }
      .local-hero__grid, .local-section__grid, .local-faq__grid { display: grid; gap: 18px; }
      .local-hero__grid { grid-template-columns: 1.4fr 0.9fr; align-items: start; }
      .local-card, .local-faq-item { background: #fff9fc; border: 1px solid #f6d5e7; border-radius: 18px; padding: 20px; }
      .local-card h2, .local-section h2, .local-faq h2, .local-cta h2 { margin-top: 0; }
      .local-section, .local-faq, .local-cta { padding: 32px; margin-bottom: 24px; }
      .local-section__grid, .local-faq__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .local-cta { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
      .local-links { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 18px; }
      .local-links a { display: inline-flex; align-items: center; justify-content: center; padding: 10px 16px; border-radius: 999px; text-decoration: none; border: 1px solid #f1bfd9; color: var(--text); background: #fff; }
      .local-highlights { margin: 0; padding-left: 20px; color: var(--muted); line-height: 1.7; }
      .local-breadcrumbs { font-size: 13px; color: #814D68; opacity: .8; margin: 8px 0 16px; }
      .local-breadcrumbs a { color: #F45CA2; text-decoration: none; }
      .local-breadcrumbs a:hover { text-decoration: underline; }
      @media (max-width: 820px) {
        .local-hero__grid, .local-section__grid, .local-faq__grid, .local-cta { grid-template-columns: 1fr; display: grid; }
        .local-hero, .local-section, .local-faq, .local-cta { padding: 24px; }
      }
    </style>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "name": "Manicure a domicílio ${emBairro}, ${b.cidade}",
        "serviceType": "manicure a domicílio",
        "provider": { "@type": "Organization", "name": "NailNow", "url": "https://nailnow.app/" },
        "areaServed": { "@type": "City", "name": "${b.bairro}", "containedInPlace": { "@type": "City", "name": "${b.cidade}" } },
        "availableChannel": {
          "@type": "ServiceChannel",
          "serviceUrl": "https://nailnow.app/${b.slug}",
          "serviceLocation": { "@type": "Place", "name": "Atendimento a domicílio ${emBairro}, ${b.cidade}" }
        }
      }
    </script>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://nailnow.app/${b.slug}#business",
        "name": "NailNow, Manicure a Domicílio ${b.prep} ${bairroTitle}",
        "image": "https://nailnow.app/assets/nail1-og.jpg",
        "url": "https://nailnow.app/${b.slug}",
        "priceRange": "R$30+",
        "areaServed": [
          { "@type": "City", "name": "${b.bairro}", "containedInPlace": { "@type": "City", "name": "${b.cidade}" } },
          { "@type": "City", "name": "${b.cidade}" }
        ],
        "geo": { "@type": "GeoCoordinates", "latitude": ${b.lat}, "longitude": ${b.lng} },
        "sameAs": [
          "https://www.instagram.com/nailnow/",
          "https://www.youtube.com/@NailNowApp",
          "https://www.linkedin.com/company/nailnowapp/",
          "https://www.facebook.com/NailNowapp/"
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Serviços de manicure a domicílio ${emBairro}",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Manicure a domicílio" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pedicure a domicílio" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Esmaltação em gel" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Blindagem" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Alongamento de unhas" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Nail art" } }
          ]
        }
      }
    </script>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "NailNow", "item": "https://nailnow.app/" },
          { "@type": "ListItem", "position": 2, "name": "Manicure a domicílio", "item": "https://nailnow.app/servicos" },
          { "@type": "ListItem", "position": 3, "name": "${nomeHub}", "item": "https://nailnow.app${pathHub}" },
          { "@type": "ListItem", "position": 4, "name": "${b.bairro}", "item": "https://nailnow.app/${b.slug}" }
        ]
      }
    </script>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "${b.faqQ1}",
            "acceptedAnswer": { "@type": "Answer", "text": "A rede de manicures depende do momento e da agenda. Ao iniciar o agendamento pelo app da NailNow, você vê as profissionais disponíveis para o seu endereço ${emBairro}." }
          },
          {
            "@type": "Question",
            "name": "Consigo agendar de última hora ${emBairro}?",
            "acceptedAnswer": { "@type": "Answer", "text": "As manicures que atendem ${emBairro} costumam ter agenda compacta. Quanto antes você agendar, maior a chance de encontrar horário. Use o app pra ver o que está aberto agora." }
          },
          {
            "@type": "Question",
            "name": "A profissional cobra a mais pelo deslocamento ${emBairro}?",
            "acceptedAnswer": { "@type": "Answer", "text": "O preço é definido pela profissional e mostrado antes de você confirmar o agendamento. O valor total é mostrado antes de você confirmar." }
          },
          {
            "@type": "Question",
            "name": "Vocês atendem à tarde para quem tem home office ${emBairro}?",
            "acceptedAnswer": { "@type": "Answer", "text": "Sim, é possível agendar em diferentes horários do dia conforme a disponibilidade da profissional. Use o app pra ver as janelas abertas próximas ao seu endereço." }
          }
        ]
      }
    </script>
  </head>
  <body class="local-seo-page">
    <header class="nn-topbar">
      <div class="nn-tb-wrap">
        <a class="nn-tb-brand" href="/" aria-label="Início da NailNow">
          <img src="/assets/nailnow-logo.svg" alt="Logotipo da NailNow" />
          NailNow
        </a>
        <nav class="nn-tb-nav" aria-label="Principal">
          <a href="/">Home</a>
          <a href="/como-funciona">Como funciona</a>
          <a href="/beneficio-corporativo">Benefício corporativo</a>
          <div class="nn-tb-drop">
            <button class="nn-tb-drop-toggle" type="button" aria-haspopup="true" aria-expanded="false">Cidades <span class="nn-tb-drop-caret" aria-hidden="true">▾</span></button>
            <div class="nn-tb-drop-menu" hidden>
              <a href="/manicure-a-domicilio-porto-alegre">Manicure em Porto Alegre</a>
              <a href="/manicure-a-domicilio-sao-paulo">Manicure em São Paulo</a>
              <div class="nn-tb-drop-divider"></div>
              <a href="/trabalhar-como-manicure-porto-alegre">Sou manicure em POA</a>
              <a href="/trabalhar-como-manicure-sao-paulo">Sou manicure em SP</a>
            </div>
          </div>
          <a href="/instrutoras">Instrutoras parceiras</a>
          <a href="/faq">FAQ</a>
        </nav>
        <div class="nn-tb-actions">
          <a class="nn-tb-btn is-ghost" href="/app-profissional">Sou Manicure</a>
          <a class="nn-tb-btn is-solid" href="/app-cliente">Sou Cliente</a>
        </div>
        <button class="nn-tb-toggle" id="nnTbToggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
      </div>
      <div class="nn-tb-mobile" id="nnTbMobile" hidden>
        <a class="nn-tb-m-link" href="/">Home</a>
        <a class="nn-tb-m-link" href="/como-funciona">Como funciona</a>
        <a class="nn-tb-m-link" href="/beneficio-corporativo">Benefício corporativo</a>
        <div class="nn-tb-m-drop">
          <button class="nn-tb-m-drop-toggle" type="button" aria-expanded="false">Cidades <span class="nn-tb-m-drop-caret" aria-hidden="true">▾</span></button>
          <div class="nn-tb-m-drop-menu" hidden>
            <a href="/manicure-a-domicilio-porto-alegre">Manicure em Porto Alegre</a>
            <a href="/manicure-a-domicilio-sao-paulo">Manicure em São Paulo</a>
            <a href="/trabalhar-como-manicure-porto-alegre">Sou manicure em POA</a>
            <a href="/trabalhar-como-manicure-sao-paulo">Sou manicure em SP</a>
          </div>
        </div>
        <a class="nn-tb-m-link" href="/instrutoras">Instrutoras parceiras</a>
        <a class="nn-tb-m-link" href="/faq">FAQ</a>
        <div class="nn-tb-m-actions">
          <a class="nn-tb-btn is-ghost" href="/app-profissional">Sou Manicure</a>
          <a class="nn-tb-btn is-solid" href="/app-cliente">Sou Cliente</a>
        </div>
      </div>
    </header>

    <main>
      <nav class="local-breadcrumbs" aria-label="Breadcrumb">
        <a href="/">NailNow</a> · <a href="/servicos">Serviços</a> · <a href="${pathHub}">${nomeHub}</a> · <span aria-current="page">${b.bairro}</span>
      </nav>
      <section class="local-hero">
        <div class="local-hero__grid">
          <div>
            <span class="eyebrow">${b.bairro} · ${b.cidade} · ${b.uf}</span>
            <h1>Manicure a Domicílio ${b.prep} ${b.bairro}, ${b.cidade}</h1>
            <p>Agende manicure, pedicure, esmaltação em gel e alongamento a domicílio ${emBairro} com profissionais verificadas pela NailNow. Atendimento no seu endereço na ${b.landmarksOg}, em casa, no trabalho, no hotel ou em eventos.</p>
            <p>Chega de perder tempo no trânsito da região pra cuidar das unhas. A NailNow conecta você a manicures que atendem ${emBairro} e proximidades, com disponibilidade real de agenda, cobrança digital transparente e agendamento em minutos pelo app.</p>
            <div class="local-links">
              <a href="/app-cliente">Agendar manicure ${emBairro}</a>
              <a href="/servicos">Ver todos os serviços</a>
              <a href="/faq">Tirar dúvidas</a>
              <a href="https://wa.me/555191518097?text=Oi%21%20Quero%20agendar%20manicure%20a%20domic%C3%ADlio%20${encodeURIComponent(b.prep + ' ' + b.bairro + ' ' + b.cidadeAbbr)}..." target="_blank" rel="noopener">Falar no WhatsApp</a>
            </div>
          </div>
          <aside class="local-card" aria-label="Destaques do atendimento ${emBairro}">
            <h2>Por que a NailNow ${emBairro}?</h2>
            <ul class="local-highlights">
              <li>Manicures verificadas com atendimento a domicílio ${emBairro}.</li>
              <li>Serviços: manicure, pedicure, gel, blindagem, alongamento e nail art.</li>
              <li>Pagamento digital (PIX/cartão) e confirmação com antecedência.</li>
              <li>Busca por endereço, horário e disponibilidade real de agenda.</li>
              <li>Cobertura ${emBairro}, incluindo ${b.landmarksShort} e região.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section class="local-section">
        <h2>Serviços de manicure a domicílio ${emBairro}</h2>
        <div class="local-section__grid">
          <article class="local-card">
            <h3>Manicure e pedicure tradicionais</h3>
            <p>Cutilagem, lixamento e esmaltação clássica. Ideal para manter as unhas cuidadas no dia a dia, com serviço rápido e confortável no seu endereço ${emBairro}.</p>
          </article>
          <article class="local-card">
            <h3>Esmaltação em gel e blindagem</h3>
            <p>Acabamento durável para semanas sem retoque. Perfeito para quem tem agenda cheia ${emBairro}, próximo ${b.landmarksShort.startsWith('a') ? 'à ' : 'ao '}${b.landmarksShort.replace(/^(a |o )/, '')} e região.</p>
          </article>
          <article class="local-card">
            <h3>Alongamento e nail art</h3>
            <p>Fibra, gel, molde ou tips com acabamento em nail art personalizada. Atendimento a domicílio para eventos, casamentos e ensaios ${emBairro}.</p>
          </article>
          <article class="local-card">
            <h3>Manutenção para clientes corporativas</h3>
            <p>NailNow oferece benefício corporativo para empresas ${emBairro}, beleza no escritório ou home office, sem interromper o dia. <a href="/beneficio-corporativo">Saiba mais</a>.</p>
          </article>
        </div>
      </section>

      <section class="local-section">
        <h2>Bairros próximos ${emBairro.startsWith('em ') ? 'de' : 'd' + (emBairro.startsWith('no ') ? 'o' : 'a')} ${b.bairro}</h2>
        <p>A NailNow também atende manicure a domicílio em bairros vizinhos. Confira outras opções na região:</p>
        <div class="local-links">
${vizinhosHtml}
              <a href="${pathHub}">Ver toda ${nomeHub}</a>
        </div>
      </section>

      <section class="local-section">
        <h2>Por que agendar manicure a domicílio ${emBairro} com a NailNow</h2>
        <div class="local-section__grid">
          <article class="local-card">
            <h3>Tempo é o mais valioso na região</h3>
            <p>Trânsito e agenda apertada fazem do atendimento a domicílio a solução natural pra rotina ${emBairro}. A NailNow leva a profissional certa até você.</p>
          </article>
          <article class="local-card">
            <h3>Profissionais verificadas</h3>
            <p>Toda manicure NailNow passa por aprovação de documentos, portfólio e verificação de identidade antes de atender. Segurança pra você agendar em casa.</p>
          </article>
          <article class="local-card">
            <h3>Pagamento digital simplificado</h3>
            <p>PIX, cartão ou split automático. Cobrança e comissão gerenciadas direto pela plataforma, sem dor de cabeça no fechamento do atendimento.</p>
          </article>
          <article class="local-card">
            <h3>Rede em expansão ${emBairro}</h3>
            <p>Manicures aprovadas atendendo ${emBairro} e no entorno. Se seu endereço ainda não aparece, <a href="https://wa.me/555191518097?text=Oi%21%20Voc%C3%AAs%20atendem%20${encodeURIComponent(b.prep + ' ' + b.bairro + ' ' + b.cidadeAbbr)}%3F" target="_blank" rel="noopener">pergunte no WhatsApp</a>.</p>
          </article>
        </div>
      </section>

      <section class="local-section">
        <h2>Quanto custa</h2>
        <p>No "NailNow escolhe pra mim", a mão tradicional custa R$ 65, o pé, R$ 75, e pé e mão, R$ 110. Atendimentos no mesmo dia, aos domingos ou a partir das 19h têm adicional de R$ 25, cobrado uma única vez. <a href="/quanto-custa-manicure-a-domicilio">Ver todos os preços</a>.</p>
      </section>

      <section class="local-faq">
        <h2>Perguntas frequentes sobre manicure a domicílio ${emBairro}</h2>
        <div class="local-faq__grid">
          <article class="local-faq-item">
            <h3>${b.faqQ1}</h3>
            <p>A rede de manicures depende do momento e da agenda. Ao iniciar o agendamento pelo app da NailNow, você vê as profissionais disponíveis para o seu endereço ${emBairro}.</p>
          </article>
          <article class="local-faq-item">
            <h3>Consigo agendar de última hora ${emBairro}?</h3>
            <p>As manicures que atendem ${emBairro} costumam ter agenda compacta. Quanto antes você agendar, maior a chance de encontrar horário. Use o app pra ver o que está aberto agora.</p>
          </article>
          <article class="local-faq-item">
            <h3>A profissional cobra a mais pelo deslocamento?</h3>
            <p>O preço é definido pela profissional e mostrado antes de você confirmar o agendamento. O valor total é mostrado antes de você confirmar.</p>
          </article>
          <article class="local-faq-item">
            <h3>Vocês atendem à tarde para quem tem home office ${emBairro}?</h3>
            <p>Sim, é possível agendar em diferentes horários do dia conforme a disponibilidade da profissional. Use o app pra ver as janelas abertas próximas ao seu endereço.</p>
          </article>
        </div>
      </section>

      <section class="local-cta">
        <div>
          <span class="eyebrow">Próximo passo</span>
          <h2>Agende sua manicure a domicílio ${emBairro}</h2>
          <p>Use a NailNow para encontrar profissionais parceiras com disponibilidade real, atendimento no endereço informado e experiência pensada para sua rotina.</p>
        </div>
        <a href="/app-cliente" class="btn">Começar agendamento</a>
      </section>

      <section class="nn-google-rating-section" aria-label="Avaliação Google" style="text-align:center;margin:40px auto 8px;padding:16px 20px;background:#fff9fc;border:1px solid #f6d5e7;border-radius:16px;max-width:640px;">
        <div style="display:inline-flex;align-items:center;gap:10px;font-family:'Inter',system-ui,sans-serif;font-size:1rem;color:#3B1E2A;">
          <span aria-hidden="true" style="color:#FFB800;font-size:1.1rem;letter-spacing:2px;">★★★★★</span>
          <span><strong>5,0</strong> · <a href="https://www.google.com/search?q=NailNow+App+Manicure+a+Domic%C3%ADlio" target="_blank" rel="noopener" style="color:#1a73e8;text-decoration:none;font-weight:500;">47 avaliações no Google</a></span>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-column footer-column--brand">
          <h2 class="footer-logo">NailNow</h2>
          <p>Beleza na sua agenda com profissionais selecionadas, atendimento onde você estiver e suporte humanizado.</p>
        </div>
        <div class="footer-column footer-links" aria-label="Links úteis">
          <h3>FAQ</h3>
          <a href="/faq">Perguntas frequentes</a>
          <a href="/feedbacks">Feedbacks</a>
          <a href="/como-funciona">Como funciona</a>
        </div>
        <div class="footer-column footer-links" aria-label="Contato e suporte">
          <h3>Contato & suporte</h3>
          <a href="mailto:suporte@nailnow.app">suporte@nailnow.app</a>
        </div>
        <div class="footer-column footer-links" aria-label="Institucional">
          <h3>Institucional</h3>
          <a href="/quem-somos">Quem somos</a>
        </div>
        <div class="footer-column footer-links" aria-label="Termos e políticas">
          <h3>Termos & políticas</h3>
          <a href="/termos-de-uso">Termos de uso</a>
          <a href="/politica-de-privacidade">Política de privacidade</a>
          <a href="/excluir-conta">Exclusão de conta e dados</a>
          <a href="/cookies-e-preferencias">Cookies e preferências</a>
        </div>
      </div>
      <p class="footer-copy">© NailNow 2027. Todos os direitos reservados. NAILNOW SERVICOS DIGITAIS LTDA</p>
    </footer>
  </body>
</html>
`;
}

let ok = 0;
for (const b of bairros) {
  const html = tpl(b);
  const outPath = path.join(OUT_DIR, `${b.slug}.html`);
  fs.writeFileSync(outPath, html, 'utf8');
  console.log('wrote', outPath, `(${html.length} bytes)`);
  ok++;
}
console.log(`\n${ok}/${bairros.length} páginas de cliente geradas.`);

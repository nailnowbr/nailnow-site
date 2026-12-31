// Migra as meta descriptions duplicadas das páginas de bairro NÃO geradas.
// Pra cada page: extrai bairro, cidade, vizinhos e landmark do HTML existente
// e reescreve a <meta name="description"> com conteúdo único.
//
// Rodar: node scripts/migrate-meta-descriptions.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// 30 páginas antigas (não estão no gen-client-bairro-pages.js)
const SLUGS = [
  'alto-de-pinheiros', 'auxiliadora', 'bela-vista-poa', 'bom-fim', 'brooklin',
  'cidade-baixa', 'cristo-redentor', 'higienopolis', 'ipanema', 'itaim-bibi',
  'jardim-lindoia', 'jardins', 'menino-deus', 'moema', 'moinhos-de-vento',
  'morumbi', 'passo-dareia', 'perdizes', 'petropolis', 'pinheiros',
  'restinga', 'rubem-berta', 'sao-joao', 'sarandi', 'vila-madalena',
  'vila-mariana', 'vila-olimpia',
];
// Hub pages (porto-alegre, sao-paulo, perto-de-mim): descriptions diferentes, pulo.

function extract(html, regex) {
  const m = html.match(regex);
  return m ? m[1] : null;
}

for (const slug of SLUGS) {
  const file = path.join(ROOT, `manicure-a-domicilio-${slug}.html`);
  if (!fs.existsSync(file)) {
    console.log('SKIP missing', slug);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');

  // bairro+cidade do h1: "Manicure a Domicílio {prep} {Bairro}, {Cidade}"
  const h1Match = html.match(/<h1[^>]*>Manicure a Domic.lio ([a-z]+) ([^,]+), ([^<]+)<\/h1>/);
  if (!h1Match) {
    console.log('SKIP no h1 match', slug);
    continue;
  }
  const [, prep, bairro, cidade] = h1Match;

  // Vizinhos: extrai primeiros 2 nomes do bloco "Bairros próximos"
  const vizinhosSection = html.match(/Bairros pr.ximos[\s\S]*?<\/section>/);
  let viz = [];
  if (vizinhosSection) {
    const links = [...vizinhosSection[0].matchAll(/<a href="\/manicure-a-domicilio-[^"]+">([^<]+)<\/a>/g)];
    viz = links.map((m) => m[1]).filter((n) => !/Ver toda/.test(n));
  }

  if (viz.length < 2) {
    console.log('SKIP vizinhos insuficientes', slug, viz.length);
    continue;
  }

  const emBairro = `${prep} ${bairro}`;
  const descLong = `Manicure a domicílio ${emBairro}, ${cidade}, com profissionais verificadas. Atende também ${viz[0]}, ${viz[1]} e região. Pagamento no app, 5,0 no Google.`;
  const descShort = `Manicure a domicílio ${emBairro}, ${cidade}, com profissionais verificadas. Atende também ${viz[0]} e região. Pagamento no app, 5,0 no Google.`;
  const newDesc = descLong.length <= 160 ? descLong : descShort;

  const newHtml = html.replace(
    /<meta name="description" content="[^"]+"/,
    `<meta name="description" content="${newDesc}"`,
  );

  if (newHtml === html) {
    console.log('SKIP no replace', slug);
    continue;
  }
  fs.writeFileSync(file, newHtml, 'utf8');
  console.log('OK', slug, `(${newDesc.length}ch)`);
  console.log('    ', newDesc);
}

// Builds the five pages from src/template.html:  node build-pages.js
// index.html (home) · shop.html · product.html · cart.html · checkout.html
const fs = require('fs'), path = require('path');
const read = p => fs.readFileSync(path.join(__dirname, p), 'utf8');
const tpl = read('src/template.html');

const FILE = { home: 'index.html', shop: 'shop.html', product: 'product.html', cart: 'cart.html', checkout: 'checkout.html', about: 'about.html' };
const TITLE = {
  home: 'Feeds the Good — Natural Food for Dogs, Cats & Rabbits',
  shop: 'Shop — Feeds the Good',
  product: 'Product — Feeds the Good',
  cart: 'Your bowl — Feeds the Good',
  checkout: 'Checkout — Feeds the Good',
  about: 'Our story — Feeds the Good',
};
// which page each section lives on, and what each page shows
const HOME_OF = { pets: 'home', shopTeaser: 'home', how: 'home', calculator: 'home', bowl: 'home', faq: 'home', join: 'home', range: 'shop', about: 'about' };
const SHOW = {
  home: ['marquee', 'frame', 'pets', 'shopTeaser', 'how', 'calculator', 'bowl', 'faq', 'join', 'footer'],
  shop: ['marquee', 'range', 'footer'],
  product: [], cart: [], checkout: [],
  about: ['about', 'footer'],
};
const BLOCKS = {
  frame: '<div id="frame"', marquee: '<div class="overflow-hidden py-3 -my-3">', footer: '<footer ',
  pets: '<section id="pets"', shopTeaser: '<section id="shopTeaser"', how: '<section id="how"', calculator: '<section id="calculator"',
  bowl: '<section id="bowl"', faq: '<section id="faq"', join: '<section id="join"', range: '<section id="range"', about: '<section id="about"',
};

for (const page of Object.keys(FILE)) {
  let h = tpl;
  h = h.replace(/<body /, `<body data-page="${page}" `);
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${TITLE[page]}</title>`);
  for (const [k, open] of Object.entries(BLOCKS)) {
    if (!h.includes(open)) throw new Error('template is missing ' + open);
    if (!SHOW[page].includes(k)) h = h.replace(open, open.replace(/^(<\w+)/, '$1 hidden'));
  }
  // links between pages
  h = h.replace(/href="#product\/(\w+)"/g, 'href="product.html?p=$1"');
  h = h.replace(/href="#(\w+)"/g, (m, id) => {
    const owner = HOME_OF[id]; if (!owner || owner === page) return m;
    return `href="${FILE[owner]}${owner === 'shop' ? '' : '#' + id}"`;
  });
  if (page !== 'home') h = h.replace(/href="#"/g, 'href="index.html"');
  // on the home page the Food link highlights while the shop banner is in view (it still opens shop.html)
  if (page === 'home') h = h.replace('data-spy="range"', 'data-spy="shopTeaser"');
  fs.writeFileSync(path.join(__dirname, FILE[page]), h);
}
console.log('pages built:', Object.values(FILE).join(', '));

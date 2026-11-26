// Inlines css, js, fonts and svgs into one file: node build-standalone.js
const fs = require('fs'), path = require('path'), r = p => fs.readFileSync(path.join(__dirname, p));
const enc = s => 'data:image/svg+xml,' + encodeURIComponent(s).replace(/['()!*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
const svgs = s => s.replace(/assets\/images\/([\w-]+\.svg)/g, (_, f) => enc(r('assets/images/' + f).toString().trim()));
let css = r('css/styles.css').toString().replace(/url\(\.\.\/assets\/fonts\/([\w.-]+)\)/g, (_, f) => `url(data:font/woff2;base64,${r('assets/fonts/' + f).toString('base64')})`);
const js = svgs(r('js/app.js').toString());
const html = svgs(r('index.html').toString())
  .replace(/<link rel="stylesheet" href="css\/styles.css">/, () => `<style>${css}</style>`)
  .replace(/<script src="js\/app.js"><\/script>/, () => `<script>${js.replace(/<\/script/gi, '<\/script')}</script>`);
fs.mkdirSync(path.join(__dirname, 'standalone'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'standalone/feeds-the-good.html'), html);
console.log('standalone', (html.length / 1024) | 0, 'KB');

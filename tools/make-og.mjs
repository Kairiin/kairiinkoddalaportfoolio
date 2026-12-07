// Generates public/img/og.jpg (1200x630) for link previews: node tools/make-og.mjs
import sharp from 'sharp';
const W = 1200, H = 630;
const portrait = await sharp('public/img/kairiin.webp').resize({ height: 520 }).png().toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#f1f0ee"/>
  <text x="72" y="120" font-family="Inter, sans-serif" font-size="30" fill="#3f3c38">UX/UI designer</text>
  <text x="72" y="330" font-family="Inter, sans-serif" font-size="120" font-weight="600" fill="#141414" letter-spacing="-4">Kairiin</text>
  <text x="72" y="450" font-family="Inter, sans-serif" font-size="120" font-weight="600" fill="#141414" letter-spacing="-4">Koddala</text>
  <text x="72" y="560" font-family="Inter, sans-serif" font-size="30" fill="#3b2cff">Tallinn, Estonia · kairiin.ee</text>
</svg>`;
await sharp(Buffer.from(svg))
  .composite([{ input: portrait, left: 760, top: 55 }])
  .jpeg({ quality: 88 })
  .toFile('public/img/og.jpg');

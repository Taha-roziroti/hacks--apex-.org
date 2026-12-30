import fs from 'node:fs';
import sharp from 'sharp';

const src =
  'C:/Users/DELL/.cursor/projects/d-Websites-hacks-apex-org/assets/images__1_-92579359-c613-415f-bdb4-e4c9be0deb7a.png';
const out = new URL('../public/favicon.svg', import.meta.url);

const buf = await sharp(src).resize(64, 64, { fit: 'cover' }).png().toBuffer();
const b64 = buf.toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Apex Hacks"><image width="64" height="64" href="data:image/png;base64,${b64}"/></svg>`;

fs.writeFileSync(out, svg);
console.log('wrote', out.pathname, svg.length, 'chars');
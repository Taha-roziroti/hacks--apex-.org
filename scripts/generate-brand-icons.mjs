import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const logoSvg = path.join(publicDir, 'logo.svg');
const brandDir = path.join(publicDir, 'brand');
const sourcePng = path.join(brandDir, 'cs-favicon-source.png');

if (!fs.existsSync(logoSvg)) {
  console.error('Missing logo source:', logoSvg);
  process.exit(1);
}

fs.mkdirSync(brandDir, { recursive: true });

const svgBuffer = fs.readFileSync(logoSvg);
const source = sharp(svgBuffer, { density: 384 });

await source
  .clone()
  .resize(512, 512)
  .png()
  .toFile(sourcePng);

const fromPng = sharp(sourcePng);

await fromPng.clone().resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
await fromPng.clone().resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32.png'));
await fromPng.clone().resize(16, 16).png().toFile(path.join(publicDir, 'favicon-16.png'));
await fromPng.clone().resize(32, 32).png().toFile(path.join(publicDir, 'favicon.ico'));

fs.copyFileSync(logoSvg, path.join(publicDir, 'favicon.svg'));

console.log('Brand icons generated from public/logo.svg');
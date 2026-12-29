import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content', 'pages');

const blogDates = {
  'cs2-aimbot-controls': '2026-12-18',
  'cs2-player-esp': '2026-12-16',
  'cs2-stream-proof-overlay': '2026-12-12',
  'cs2-config-save-load': '2026-12-10',
  'cs2-cheat-hotkeys': '2026-12-08',
  'cs2-faceit-version': '2026-12-06',
  'cloud-dma-hyper-v': '2026-12-04',
  'cloud-dma-requirements': '2026-12-02',
  'cs2-windows-compatibility': '2026-11-28',
  'cs2-skeleton-bone-esp': '2026-11-24',
  'cs2-hwid-spoofer-overview': '2026-11-20',
};

function defaultDate(filePath) {
  const base = path.basename(filePath, '.md');
  if (blogDates[base]) return blogDates[base];
  if (filePath.includes(`${path.sep}forum${path.sep}`)) return '2026-12-20';
  if (filePath.includes(`${path.sep}blog${path.sep}`)) return '2026-12-15';
  return '2026-12-15';
}

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, out);
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

for (const file of walk(root)) {

  let text = fs.readFileSync(file, 'utf8');
  const date = defaultDate(file);

  text = text.replace(/\[PUBLICATION_DATE\]/g, date);
  text = text
    .split('\n')
    .filter((line) => {
      if (/\[NEEDS INFO\]/.test(line)) return false;
      if (/^Add the (confirmed|actual|exact)/i.test(line.trim())) return false;
      if (/^Those details need to be added/i.test(line.trim())) return false;
      return true;
    })
    .join('\n')
    .replace(/\n{3,}/g, '\n\n');

  fs.writeFileSync(file, text);
}

console.log('Stripped content placeholders from markdown pages.');
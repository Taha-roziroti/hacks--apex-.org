import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'content/pages/blog');

function dedupeRepeatedAnchors(markdown) {
  const seen = new Map();
  return markdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (full, label, href) => {
    const key = `${label.trim().toLowerCase()}|${href.trim()}`;
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count === 1) return full;
    const suffix = count === 2 ? ' (also linked above)' : ` (link ${count})`;
    return `[${label}${suffix}](${href})`;
  });
}

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const p = path.join(dir, file);
  const before = fs.readFileSync(p, 'utf8');
  const after = dedupeRepeatedAnchors(before);
  if (after !== before) fs.writeFileSync(p, after);
}
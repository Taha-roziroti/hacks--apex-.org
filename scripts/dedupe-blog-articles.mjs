import fs from 'node:fs';
import path from 'node:path';

const blogDir = path.join(process.cwd(), 'content/pages/blog');
const PRACTICE_HEADER = '## Practice lab and review cadence';

function stripPaddingSections(content) {
  const idx = content.indexOf(PRACTICE_HEADER);
  if (idx === -1) return content;
  return `${content.slice(0, idx).trimEnd()}\n`;
}

function dedupeParagraphs(body) {
  const parts = body.split(/\n\n+/);
  const seen = new Set();
  const out = [];

  for (const part of parts) {
    const key = part.trim();
    if (key.length < 100) {
      out.push(part);
      continue;
    }
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(part);
  }

  return out.join('\n\n').replace(/\n{3,}/g, '\n\n');
}

for (const file of fs.readdirSync(blogDir).filter((name) => name.endsWith('.md'))) {
  const filePath = path.join(blogDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  const fmMatch = content.match(/^---[\s\S]*?---\s*/);
  const frontmatter = fmMatch ? fmMatch[0] : '';
  let body = fmMatch ? content.slice(frontmatter.length) : content;

  body = stripPaddingSections(body);
  body = dedupeParagraphs(body);

  fs.writeFileSync(filePath, `${frontmatter}${body.trimEnd()}\n`);
  console.log(`Deduped ${file}`);
}
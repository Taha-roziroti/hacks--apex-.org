import fs from 'node:fs';
import path from 'node:path';

const blogDir = path.join(process.cwd(), 'content/pages/blog');
const expansionDir = path.join(process.cwd(), 'scripts/blog-expansions');

const PLACEHOLDER_PATTERNS = [
  /\n+Add the product[^\n]*\n/g,
  /\n+Do not publish[^\n]*\n/g,
  /\n## Available keyboard controls\n\n+/g,
  /\n## Hotkey configuration\n\n+/g,
];

function stripPlaceholders(body) {
  let text = body;
  for (const pattern of PLACEHOLDER_PATTERNS) {
    text = text.replace(pattern, '\n');
  }
  return text.replace(/\n{4,}/g, '\n\n\n').trimEnd();
}

function insertExpansion(body, expansion) {
  const marker = /^## (Where |Related |Configuration feature location)/m;
  const match = body.match(marker);
  if (match && typeof match.index === 'number') {
    return `${body.slice(0, match.index).trimEnd()}\n\n${expansion.trim()}\n\n${body.slice(match.index).trimStart()}`;
  }
  return `${body.trimEnd()}\n\n${expansion.trim()}\n`;
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

let updated = 0;

for (const file of fs.readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const expansionPath = path.join(expansionDir, `${slug}.md`);
  if (!fs.existsSync(expansionPath)) {
    console.warn(`No expansion for ${slug}`);
    continue;
  }

  const raw = fs.readFileSync(path.join(blogDir, file), 'utf8');
  const fmMatch = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/);
  if (!fmMatch) continue;

  const frontmatter = fmMatch[0];
  let body = raw.slice(frontmatter.length);
  body = stripPlaceholders(body);

  const expansion = fs.readFileSync(expansionPath, 'utf8');
  const merged = insertExpansion(body, expansion);

  fs.writeFileSync(path.join(blogDir, file), `${frontmatter}${merged}\n`);
  const words = wordCount(merged);
  const estMin = Math.max(1, Math.round(words / 200));
  console.log(`${slug}: ${words} words (~${estMin} min)`);
  updated += 1;
}

console.log(`Merged expansions into ${updated} blog article(s).`);
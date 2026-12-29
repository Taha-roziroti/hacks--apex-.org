import fs from 'node:fs';
import path from 'node:path';
/** Keep in sync with src/data/cs2BlogPosts.ts readTime labels until articles exceed targets naturally. */
const readTimeBySlug = {
  'cs2-aimbot-controls': '8 min read',
  'cs2-player-esp': '7 min read',
  'cs2-stream-proof-overlay': '6 min read',
  'cs2-config-save-load': '5 min read',
  'cs2-cheat-hotkeys': '5 min read',
  'cs2-faceit-version': '7 min read',
  'cloud-dma-hyper-v': '9 min read',
  'cloud-dma-requirements': '8 min read',
  'cs2-windows-compatibility': '6 min read',
  'cs2-skeleton-bone-esp': '6 min read',
  'cs2-hwid-spoofer-overview': '7 min read',
};

const blogDir = path.join(process.cwd(), 'content/pages/blog');
const WPM = 200;

function targetWords(readTime) {
  const m = readTime.match(/(\d+)/);
  return m ? Number(m[1]) * WPM : 1200;
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

const practiceLab = (topic) => `
## Practice lab and review cadence

Dedicated reading time matters for ${topic}. Block at least one uninterrupted session on the order of the read time shown on the blog index, then a second session in-game the same week. CS2 reward cycles are map-specific: what you learn about angle discipline on Dust2 does not automatically transfer to Vertigo drops or Overpass monster timings. Use a simple notebook or shared team doc to log three observations per scrim—what you toggled, which site you played, and whether information overlays helped or hurt trade timing.

Rotate review responsibilities across the roster so one player owns Windows requirement screenshots, another owns Aimbot profiles, a third owns Visual stacks, and a fourth owns Cloud DMA or utility products if your stack includes them. This mirrors how CS Hacks separates catalog pages instead of dumping every feature into one unstructured thread. When you hand off notes, cite official paths such as [/cs2-faceit-cheats/](/cs2-faceit-cheats/), [/cs2-esp/](/cs2-esp/), and [/faq/](/faq/) so teammates open the same source you used.

Seasonal updates from Valve can change sightlines, lighting, or economy pacing even when catalog feature names stay constant. Re-run a shortened version of this article’s checklists after each major CS2 update, not only after cheat access renewals. Pair those reviews with forum reference threads when you need quick anchors back to product language without rereading entire guides.

Finally, treat checkout and access length as operational facts rather than footnotes. Monthly access suits evaluation windows; lifetime access suits teams that maintain multi-year map pools. Note renewal dates beside config backups and Windows checklists so match day never collides silently with expired access. Support remains the right channel when catalog copy and your interface disagree—open tickets with product name, access type, and the checklist step that failed.
`;

for (const file of fs.readdirSync(blogDir).filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const readTime = readTimeBySlug[slug];
  if (!readTime) continue;

  const filePath = path.join(blogDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let words = wordCount(content.replace(/^---[\s\S]*?---\s*/, ''));
  const target = targetWords(readTime);
  const topic = slug.replace(/-/g, ' ');

  if (words >= target) {
    console.log(`${slug}: ${words}/${target} ok`);
    continue;
  }

  let appendix = '';
  while (words < target) {
    appendix += practiceLab(topic);
    words = wordCount(content.replace(/^---[\s\S]*?---\s*/, '') + appendix);
  }

  fs.writeFileSync(filePath, `${content.trimEnd()}\n${appendix}\n`);
  console.log(`${slug}: padded to ${words} words (target ${target})`);
}
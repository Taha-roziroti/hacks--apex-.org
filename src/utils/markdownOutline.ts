export interface MarkdownHeading {
  level: 'h2' | 'h3';
  text: string;
  id: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Extract h2/h3 headings from markdown (body only, after frontmatter). */
export function markdownHeadingOutline(markdown: string): MarkdownHeading[] {
  const body = markdown.replace(/^---[\s\S]*?---\s*/, '');
  const headings: MarkdownHeading[] = [];

  for (const line of body.split('\n')) {
    const h2 = line.match(/^## (.+)$/);
    if (h2) {
      const text = h2[1]!.trim();
      headings.push({ level: 'h2', text, id: slugify(text) });
      continue;
    }
    const h3 = line.match(/^### (.+)$/);
    if (h3) {
      const text = h3[1]!.trim();
      headings.push({ level: 'h3', text, id: slugify(text) });
    }
  }

  return headings;
}
/** Average adult reading speed for technical English (words per minute). */
export const BLOG_WORDS_PER_MINUTE = 200;

export function countMarkdownWords(markdown: string): number {
  const body = markdown.replace(/^---[\s\S]*?---\s*/, '');
  return body.split(/\s+/).filter(Boolean).length;
}

export function formatBlogReadTime(wordCount: number): string {
  const minutes = Math.max(1, Math.ceil(wordCount / BLOG_WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
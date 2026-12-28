import { marked } from 'marked';

marked.setOptions({ gfm: true, breaks: false });

export function renderPageMarkdown(source: string): string {
  return marked.parse(source, { async: false }) as string;
}
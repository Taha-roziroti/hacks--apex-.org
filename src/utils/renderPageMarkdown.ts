import { marked } from 'marked';
import { postProcessPageHtml } from './markdownPostProcess';

marked.setOptions({ gfm: true, breaks: false });

export function renderPageMarkdown(source: string): string {
  const html = marked.parse(source, { async: false }) as string;
  return postProcessPageHtml(html);
}
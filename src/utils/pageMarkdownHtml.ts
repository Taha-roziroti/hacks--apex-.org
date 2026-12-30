import { stripFrontmatter } from './contentPages';
import { readPageMarkdownSource } from './supportPageContent';
import { enhanceProductsPageHtml } from './productsPageHtml';
import { renderPageMarkdown } from './renderPageMarkdown';

export function renderContentPageHtml(filename: string): string {
  const raw = readPageMarkdownSource(filename);
  let html = renderPageMarkdown(stripFrontmatter(raw));
  if (filename === 'products.md') {
    html = enhanceProductsPageHtml(html);
  }
  return html;
}
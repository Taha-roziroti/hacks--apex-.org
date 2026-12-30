import { stripFrontmatter } from './contentPages';
import { readPageMarkdownSource } from './supportPageContent';
import { injectProductSectionFigures } from './productsPageHtml';
import { renderPageMarkdown } from './renderPageMarkdown';

export function renderContentPageHtml(filename: string): string {
  const raw = readPageMarkdownSource(filename);
  let html = renderPageMarkdown(stripFrontmatter(raw));
  if (filename === 'products.md') {
    html = injectProductSectionFigures(html);
  }
  return html;
}
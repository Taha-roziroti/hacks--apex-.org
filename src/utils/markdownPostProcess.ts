import { resolveCheckoutHref } from '../config/checkout';
import { decorateExternalLinksInHtml } from './externalLink';
import { slugifyHeading } from './markdownHeadingIds';

function stripHtml(text: string): string {
  return text.replace(/<[^>]+>/g, '').trim();
}

/** Resolve affiliate placeholders and add stable ids on h2 headings. */
export function postProcessPageHtml(html: string): string {
  let out = html;
  const affiliateTokens = [
    'AFFILIATE_LINK_PLACEHOLDER',
    'AFFILIATE_LINK_APEX_MAIN',
    'AFFILIATE_LINK_CLOUD_DMA',
    'AFFILIATE_LINK_HWID_SPOOFER',
    'AFFILIATE_LINK_GAME_ACCOUNTS',
    'AFFILIATE_LINK_CHECKOUT',
  ] as const;

  for (const token of affiliateTokens) {
    const re = new RegExp(`href="${token}"`, 'g');
    out = out.replace(re, `href="${resolveCheckoutHref(token)}"`);
  }

  out = out.replace(/<h2>([^<]*)<\/h2>/g, (_, raw: string) => {
    const text = stripHtml(raw);
    const id = slugifyHeading(text);
    return id ? `<h2 id="${id}">${raw}</h2>` : `<h2>${raw}</h2>`;
  });

  out = decorateExternalLinksInHtml(out);
  return out;
}

/** FAQ and other rich HTML that does not use full page markdown post-processing. */
export function postProcessRichHtml(html: string): string {
  return decorateExternalLinksInHtml(html);
}
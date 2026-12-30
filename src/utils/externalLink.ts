import { SITE_ORIGIN } from '../config/seo';

function siteHostname(): string {
  try {
    return new URL(SITE_ORIGIN).hostname.toLowerCase();
  } catch {
    return '';
  }
}

/** True for absolute http(s) URLs pointing outside this site (not mailto/tel). */
export function isExternalHttpUrl(href: string): boolean {
  const value = href.trim();
  if (!value || value.startsWith('#') || value.startsWith('/')) return false;
  if (/^(mailto:|tel:)/i.test(value)) return false;
  if (!/^https?:\/\//i.test(value)) return false;

  try {
    const host = new URL(value).hostname.toLowerCase();
    const own = siteHostname();
    return !own || host !== own;
  } catch {
    return false;
  }
}

function mergeRelAttribute(existing: string | undefined): string {
  const parts = new Set((existing ?? '').split(/\s+/).filter(Boolean));
  parts.add('noopener');
  parts.add('noreferrer');
  return [...parts].join(' ');
}

/** Add safe new-tab attributes to outbound anchors in rendered HTML. */
export function decorateExternalLinksInHtml(html: string): string {
  return html.replace(/<a\s+([^>]*)>/gi, (fullMatch, attrs: string) => {
    const hrefMatch = attrs.match(/\bhref\s*=\s*"([^"]*)"/i);
    if (!hrefMatch) return fullMatch;

    const href = hrefMatch[1] ?? '';
    if (!isExternalHttpUrl(href)) return fullMatch;

    let next = attrs.trim();
    if (!/\btarget\s*=/i.test(next)) {
      next += ' target="_blank"';
    }
    const relMatch = next.match(/\brel\s*=\s*"([^"]*)"/i);
    const relValue = mergeRelAttribute(relMatch?.[1]);
    if (relMatch) {
      next = next.replace(relMatch[0], `rel="${relValue}"`);
    } else {
      next += ` rel="${relValue}"`;
    }
    return `<a ${next}>`;
  });
}
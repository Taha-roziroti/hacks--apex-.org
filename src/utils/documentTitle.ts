import { t } from '../i18n';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Remove consecutive duplicate words (case-insensitive). */
export function dedupeConsecutiveWords(value: string): string {
  const words = value.trim().split(/\s+/).filter(Boolean);
  return words
    .filter((word, index) => index === 0 || word.toLowerCase() !== words[index - 1]!.toLowerCase())
    .join(' ');
}

/**
 * Normalize document titles: drop repeated brand segments and duplicate words,
 * and keep the site name once at the end.
 */
export function formatDocumentTitle(raw: string, brand = t.site.name): string {
  let title = dedupeConsecutiveWords(raw.replace(/\s+/g, ' ').trim());
  if (!title) return brand;

  const brandPrefix = new RegExp(`^${escapeRegExp(brand)}\\s*[-—–|:]?\\s*`, 'i');
  title = title.replace(brandPrefix, '').trim();

  const parts = title
    .split('|')
    .map((part) => dedupeConsecutiveWords(part.trim()))
    .filter(Boolean)
    .filter((part) => part.toLowerCase() !== brand.toLowerCase());

  const body = dedupeConsecutiveWords(parts.join(' | ').trim());
  const suffix = ` | ${brand}`;
  return body ? `${body}${suffix}` : brand;
}
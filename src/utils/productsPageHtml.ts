import { productSectionImages } from '../data/apexProductImages';
import { defaultWebpSrc, stripRasterExt } from './responsiveImage';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function featureCard(title: string, descriptionHtml: string): string {
  return `<article class="product-feature-card">
  <h4 class="product-feature-card__title">${escapeHtml(title)}</h4>
  <p class="product-feature-card__desc">${descriptionHtml}</p>
</article>`;
}

function featureGrid(cards: string[], dense = false): string {
  const mod = dense ? ' product-feature-grid--dense' : '';
  return `<div class="product-feature-grid${mod}">${cards.join('')}</div>`;
}

function extractBoldFeaturePairs(html: string): { grid: string; rest: string } | null {
  const cards: string[] = [];
  let remaining = html.trimStart();
  const pairRe = /^<p><strong>([^<]*)<\/strong><\/p>\s*<p>([\s\S]*?)<\/p>\s*/;

  while (true) {
    const match = remaining.match(pairRe);
    if (!match) break;
    cards.push(featureCard(match[1]!.trim(), match[2]!.trim()));
    remaining = remaining.slice(match[0].length);
  }

  if (cards.length === 0) return null;
  const dense = cards.length >= 6;
  return { grid: featureGrid(cards, dense), rest: remaining };
}

function listItemsToCards(ulHtml: string, note: string): string[] {
  const items: string[] = [];
  const liRe = /<li>([\s\S]*?)<\/li>/g;
  let match: RegExpExecArray | null;
  while ((match = liRe.exec(ulHtml)) !== null) {
    const text = match[1]!.replace(/<[^>]+>/g, '').trim();
    if (text) items.push(featureCard(text, note));
  }
  return items;
}

function stripTag(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim();
}

function transformH3Section(h3Tag: string, body: string): string {
  const heading = stripTag(h3Tag);
  const trimmed = body.trim();

  const pairs = extractBoldFeaturePairs(trimmed);
  if (pairs) {
    return `${h3Tag}\n${pairs.grid}${pairs.rest ? `\n${pairs.rest}` : ''}`;
  }

  const ulMatch = trimmed.match(/^<ul>[\s\S]*?<\/ul>/);
  if (ulMatch) {
    const listNote =
      heading === 'Cloud DMA system details'
        ? 'Listed in the Cloud DMA system requirements.'
        : 'Listed in this product section.';
    const cards = listItemsToCards(ulMatch[0], listNote);
    const rest = trimmed.slice(ulMatch[0].length).trim();
    if (cards.length > 0) {
      const grid = featureGrid(cards, cards.length >= 6);
      return `${h3Tag}\n${grid}${rest ? `\n${rest}` : ''}`;
    }
  }

  if (heading === 'Aim and recoil features') {
    const cards = [
      featureCard(
        'Aimbot',
        'Named as a product feature on the Apex Legends listing. Individual settings are not described in the supplied copy.',
      ),
      featureCard(
        'No Recoil',
        'Named alongside Aimbot on the Apex Legends listing. Individual settings are not described in the supplied copy.',
      ),
    ];
    const rest = trimmed.replace(/^<p>[\s\S]*?<\/p>\s*/, '').trim();
    return `${h3Tag}\n${featureGrid(cards)}${rest ? `\n${rest}` : ''}`;
  }

  if (heading === 'Operating system') {
    const pMatch = trimmed.match(/^<p>([\s\S]*?)<\/p>/);
    const desc = pMatch ? pMatch[1]!.trim() : trimmed;
    const rest = pMatch ? trimmed.slice(pMatch[0].length).trim() : '';
    return `${h3Tag}\n${featureGrid([featureCard('Windows 10 & 11', desc)])}${rest ? `\n${rest}` : ''}`;
  }

  if (heading === 'Other named setup products') {
    const cards = [
      featureCard(
        'Greenward',
        'Named as a separate requirement in the Cloud DMA setup information.',
      ),
      featureCard(
        'Static Server',
        'Named as a separate requirement. Static Server and AWS are distinct products.',
      ),
      featureCard(
        'AWS',
        'Named as a separate requirement in the Cloud DMA listing.',
      ),
    ];
    const rest = trimmed.replace(/^<p>[\s\S]*?<\/p>\s*/, '').trim();
    return `${h3Tag}\n${featureGrid(cards)}${rest ? `\n${rest}` : ''}`;
  }

  return `${h3Tag}\n${trimmed}`;
}

/** Wraps ESP-style feature lists and product bullets in cards on the products page. */
export function injectProductFeatureCards(html: string): string {
  let output = html.replace(
    /(<h3>[^<]*<\/h3>)([\s\S]*?)(?=<h3>|<h2>|$)/g,
    (_, h3: string, body: string) => transformH3Section(h3, body),
  );

  output = output.replace(
    /(<h2 id="game-accounts">[\s\S]*?<\/figure>\s*)([\s\S]*?)(?=<h2 id=|$)/,
    (_, prefix: string, section: string) => {
      const ulMatch = section.match(/<ul>[\s\S]*?<\/ul>/);
      if (!ulMatch) return prefix + section;
      const cards = listItemsToCards(
        ulMatch[0],
        'Ready-made account category named on the Game Accounts listing.',
      );
      const before = section.slice(0, ulMatch.index!).trimEnd();
      const after = section.slice(ulMatch.index! + ulMatch[0].length).trimStart();
      return `${prefix}${before}\n${featureGrid(cards)}\n${after}`;
    },
  );

  output = output.replace(
    /(<h2 id="hwid-spoofer">[\s\S]*?<\/figure>\s*)([\s\S]*?)(?=<h2 id=|$)/,
    (_, prefix: string, section: string) => {
      const cards = [
        featureCard('TPM 2.0 support', 'Specified on the HWID Spoofer listing.'),
        featureCard(
          'Windows 10/11 (64-bit)',
          'Named in the HWID Spoofer compatibility details.',
        ),
      ];
      const rest = section.replace(/^<p>[\s\S]*?<\/p>\s*/, '').trimStart();
      return `${prefix}${featureGrid(cards)}\n${rest}`;
    },
  );

  return output;
}

function sectionFigure(src: string, alt: string): string {
  const safeAlt = alt.replace(/"/g, '&quot;');
  const raster = /\.(png|jpe?g|webp)$/i.test(src);
  const imgSrc = raster ? defaultWebpSrc(src, [640, 960]) : src;
  const srcset = raster
    ? [640, 960].map((w) => `${stripRasterExt(src)}-${w}.webp ${w}w`).join(', ')
    : '';

  return `<figure class="product-section-figure">
  <img
    src="${imgSrc}"
    ${srcset ? `srcset="${srcset}" sizes="(min-width: 1024px) 720px, 100vw"` : ''}
    alt="${safeAlt}"
    width="960"
    height="540"
    loading="lazy"
    decoding="async"
    class="product-section-figure__img"
  />
</figure>`;
}

/** Inserts a product visual after each main product h2 on the products page. */
export function injectProductSectionFigures(html: string): string {
  let output = html;

  for (const section of productSectionImages) {
    const re = new RegExp(`(<h2 id="${section.id}">[^<]*</h2>)`, 'i');
    const figure = sectionFigure(section.src, section.alt);
    output = output.replace(re, `$1\n${figure}`);
  }

  return output;
}

export function enhanceProductsPageHtml(html: string): string {
  let output = injectProductSectionFigures(html);
  output = injectProductFeatureCards(output);
  return output;
}
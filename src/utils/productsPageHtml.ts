import { productSectionImages } from '../data/apexProductImages';
import { defaultWebpSrc, stripRasterExt } from './responsiveImage';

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
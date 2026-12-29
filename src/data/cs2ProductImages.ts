export const CS2_IMAGE_ROOT = '/images/cs2';

export interface Cs2Slide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function cs2(file: string): string {
  return `${CS2_IMAGE_ROOT}/${file}`;
}

function slide(
  file: string,
  alt: string,
  caption = '',
  captionDesc = '',
): Cs2Slide {
  return { src: cs2(file), alt, caption, captionDesc };
}

/** Homepage hero — visually distinct maps and features, no adjacent Dust II ESP frames. */
export const homeHeroSlides: Cs2Slide[] = [
  slide(
    'mirage-skin-changer.webp',
    'CS2 Mirage gameplay with custom weapon skin and visual overlays',
    'Mirage',
    'Skin Changer and visual catalog features',
  ),
  slide(
    'overpass-esp-smoke.webp',
    'CS2 Overpass smoke screen with player box ESP markers',
    'Overpass',
    'Box ESP through smoke',
  ),
  slide(
    'nuke-outdoor-esp.webp',
    'CS2 Nuke outdoor area with long-range player highlights',
    'Nuke',
    'Outdoor ESP overview',
  ),
  slide(
    'inferno-b-site.webp',
    'CS2 Inferno B site firefight with tactical overlays',
    'Inferno',
    'Close-range site control',
  ),
  slide(
    'dust2-ak-firefight.webp',
    'CS2 Dust II AK-47 engagement in open courtyard',
    'Dust II',
    'Ranked combat scenario',
  ),
  slide(
    'ancient-temple-esp.webp',
    'CS2 Ancient temple lane with player ESP indicators',
    'Ancient',
    'Lane vision and overlay support',
  ),
];

const faceitCatalog: Cs2Slide[] = [
  slide('mirage-skin-changer.webp', 'CS2 FACEIT product — Mirage with Aimbot and Visual modules'),
  slide('overpass-esp-smoke.webp', 'CS2 FACEIT product — ESP box markers on Overpass'),
  slide('nuke-outdoor-esp.webp', 'CS2 FACEIT product — long-range ESP on Nuke'),
];

const aimbotPage: Cs2Slide[] = [
  slide('dust2-ak-firefight.webp', 'CS2 aimbot controls in a Dust II firefight'),
  slide('inferno-b-site.webp', 'CS2 aimbot line-of-sight on Inferno B site'),
  slide('train-yard-scene.webp', 'CS2 aimbot tracking on Train yard angles'),
];

const espPage: Cs2Slide[] = [
  slide('overpass-esp-smoke.webp', 'CS2 player ESP and box visuals through smoke on Overpass'),
  slide('ancient-temple-esp.webp', 'CS2 skeleton and health ESP on Ancient'),
  slide('office-interior-esp.webp', 'CS2 interior box ESP in close corridors'),
];

const cloudDmaPage: Cs2Slide[] = [
  slide('train-yard-scene.webp', 'CS2 environment used alongside Cloud DMA setup'),
  slide('nuke-outdoor-esp.webp', 'CS2 Nuke exterior — infrastructure-grade PC gaming'),
];

const skinChangerPage: Cs2Slide[] = [
  slide('mirage-skin-changer.webp', 'CS2 Skin Changer — custom anime-style rifle skin on Mirage'),
  slide('custom-skin-closeup.webp', 'CS2 Skin Changer — premium weapon finish preview'),
  slide('mirage-palace-angled.webp', 'CS2 Skin Changer — Mirage Palace cosmetic showcase'),
];

const hwidPage: Cs2Slide[] = [
  slide('office-interior-esp.webp', 'CS2 client on Windows — HWID Spoofer utility context'),
  slide('dust2-long-wide.webp', 'CS2 Dust II long angles — clean Windows session'),
];

const ugcPage: Cs2Slide[] = [
  slide('mirage-palace-angled.webp', 'CS2 ranked Mirage session — Game Accounts catalog'),
  slide('inferno-b-site.webp', 'CS2 Inferno ranked play — ready-made account options'),
];

const skinChangerProduct: Cs2Slide[] = skinChangerPage;
const cloudDmaProduct: Cs2Slide[] = cloudDmaPage;
const hwidProduct: Cs2Slide[] = hwidPage;
const ugcProduct: Cs2Slide[] = ugcPage;

/** Per-route galleries (paths normalized with trailing slash). */
export const cs2ProductGalleries: Record<string, Cs2Slide[]> = {
  '/cs2-faceit-cheats/': faceitCatalog,
  '/cs2-aimbot/': aimbotPage,
  '/cs2-esp/': espPage,
  '/cloud-dma/': cloudDmaProduct,
  '/skin-changer/': skinChangerProduct,
  '/hwid-spoofer/': hwidProduct,
  '/ugc/': ugcProduct,
};

export function cs2GalleryForPath(pathname: string): Cs2Slide[] | undefined {
  let path = pathname || '/';
  if (!path.endsWith('/')) path = `${path}/`;
  return cs2ProductGalleries[path];
}

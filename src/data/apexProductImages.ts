export const APEX_IMAGE_ROOT = '/images/apex';
export const APEX_IMAGE_PLACEHOLDER = `${APEX_IMAGE_ROOT}/placeholder.svg`;

export interface ApexSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

function slide(src: string, alt: string, caption = '', captionDesc = ''): ApexSlide {
  return { src, alt, caption, captionDesc };
}

const hero = (file: string) => `${APEX_IMAGE_ROOT}/hero/${file}`;
const product = (file: string) => `${APEX_IMAGE_ROOT}/products/${file}`;

/** Six user-provided in-match gameplay frames — ESP, wallhack, boxes, aim lines, and combat. */
export const homeHeroSlides: ApexSlide[] = [
  slide(
    hero('hero-gameplay-esp-olympus.webp'),
    'Apex Legends Olympus match with player ESP boxes, skeleton outlines, and distance labels on enemies',
    'Player ESP',
    'Olympus in-match overlay',
  ),
  slide(
    hero('hero-gameplay-wallhack.webp'),
    'Apex Legends Kings Canyon area showing enemy silhouettes and glow outlines through cover',
    'Wallhack',
    'Enemies visible through geometry',
  ),
  slide(
    hero('hero-gameplay-box-esp.webp'),
    'Apex Legends outdoor fight with box ESP, shield bars, and knocked-state tags on squads',
    'Box ESP',
    'Squad info and status tags',
  ),
  slide(
    hero('hero-gameplay-aim-lines.webp'),
    'Apex Legends firefight with enemy highlight glow and targeting lines from the crosshair',
    'Targeting',
    'Combat aim-line preview',
  ),
  slide(
    hero('hero-gameplay-hemlok-ads.webp'),
    'Apex Legends canyon engagement while aiming down sights with Hemlok burst rifle',
    'In match',
    'Down sights gunfight',
  ),
  slide(
    hero('hero-gameplay-indoor-combat.webp'),
    'Apex Legends close-quarters indoor firefight with muzzle flash and squad revive prompt',
    'Combat',
    'Indoor team fight',
  ),
];

export const productsSectionImageAlts = {
  apexLegends:
    'Apex Legends Cheats product visual with player ESP overlay in a live match screenshot',
  cloudDma: 'Cloud DMA product visual showing Hyper-V and data-center style infrastructure artwork',
  gameAccounts: 'Game Accounts category banner with ready-made ranked and leveled account options',
  hwidSpoofer: 'HWID Spoofer product banner with hardware identifier reset branding',
} as const;

export type ProductSectionId =
  | 'apex-legends-cheats'
  | 'cloud-dma'
  | 'game-accounts'
  | 'hwid-spoofer';

export interface ProductSectionImage {
  id: ProductSectionId;
  src: string;
  alt: string;
}

export const productSectionImages: ProductSectionImage[] = [
  {
    id: 'apex-legends-cheats',
    src: product('apex-legends-visuals.webp'),
    alt: productsSectionImageAlts.apexLegends,
  },
  {
    id: 'cloud-dma',
    src: product('cloud-dma.jpg'),
    alt: productsSectionImageAlts.cloudDma,
  },
  {
    id: 'game-accounts',
    src: product('game-accounts.jpg'),
    alt: productsSectionImageAlts.gameAccounts,
  },
  {
    id: 'hwid-spoofer',
    src: product('hwid-spoofer.webp'),
    alt: productsSectionImageAlts.hwidSpoofer,
  },
];

export const apexProductGalleries: Record<string, ApexSlide[]> = {
  '/products/': [
    slide(product('apex-legends-visuals.webp'), productsSectionImageAlts.apexLegends),
    slide(
      product('apex-legends-aimbot.webp'),
      'Apex Legends aimbot feature screenshot distinct from the ESP visuals frame',
      'Aimbot',
      'Separate aimbot preview',
    ),
  ],
};

export const blogPostImages: Record<string, string> = {
  'apex-legends-player-esp': hero('hero-gameplay-esp-olympus.webp'),
  'apex-legends-weapon-esp': hero('hero-gameplay-wallhack.webp'),
  'apex-legends-health-bar': hero('hero-gameplay-box-esp.webp'),
  'apex-legends-distance-esp': hero('hero-gameplay-hemlok-ads.webp'),
  'apex-legends-box-esp': hero('hero-gameplay-indoor-combat.webp'),
  'apex-legends-skeleton-esp': product('apex-legends-aimbot.webp'),
  'apex-legends-loot-esp': hero('hero-gameplay-aim-lines.webp'),
  'apex-legends-no-recoil': product('apex-legends-visuals.webp'),
  'cloud-dma-apex-legends': product('cloud-dma.jpg'),
  'game-account-types': product('game-accounts.jpg'),
};

export function apexGalleryForPath(pathname: string): ApexSlide[] | undefined {
  let path = pathname || '/';
  if (!path.endsWith('/')) path = `${path}/`;
  return apexProductGalleries[path];
}
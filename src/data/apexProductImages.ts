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

/** Six distinct hero frames — official art, world, ESP, aimbot, misc, and Steam header (no duplicate subjects back-to-back). */
export const homeHeroSlides: ApexSlide[] = [
  slide(
    hero('apex-steam-hero.jpg'),
    'Official Apex Legends Steam library hero artwork showing Legends in a battle royale scene',
    'Apex Legends',
    'Official Steam key art',
  ),
  slide(
    hero('apex-world.webp'),
    'Apex Legends gameplay screenshot highlighting the in-game world and environment',
    'World',
    'In-match environment view',
  ),
  slide(
    hero('apex-visuals.webp'),
    'Apex Legends cheat menu and player ESP overlay in a live match screenshot',
    'Visuals',
    'ESP and overlay preview',
  ),
  slide(
    hero('apex-aimbot.webp'),
    'Apex Legends aimbot configuration and targeting overlay during combat',
    'Aimbot',
    'Aim assistance preview',
  ),
  slide(
    hero('apex-misc.webp'),
    'Apex Legends miscellaneous feature panel shown in a gameplay screenshot',
    'Misc',
    'Additional feature options',
  ),
  slide(
    hero('apex-steam-header.jpg'),
    'Apex Legends Steam store header artwork with squad characters on a red banner',
    'Legends roster',
    'Steam header artwork',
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
  'apex-legends-player-esp': product('apex-legends-visuals.webp'),
  'apex-legends-weapon-esp': hero('apex-world.webp'),
  'apex-legends-health-bar': hero('apex-misc.webp'),
  'apex-legends-distance-esp': hero('apex-world.webp'),
  'apex-legends-box-esp': product('apex-legends-visuals.webp'),
  'apex-legends-skeleton-esp': product('apex-legends-aimbot.webp'),
  'apex-legends-loot-esp': hero('apex-world.webp'),
  'apex-legends-no-recoil': product('apex-legends-aimbot.webp'),
  'cloud-dma-apex-legends': product('cloud-dma.jpg'),
  'game-account-types': product('game-accounts.jpg'),
};

export function apexGalleryForPath(pathname: string): ApexSlide[] | undefined {
  let path = pathname || '/';
  if (!path.endsWith('/')) path = `${path}/`;
  return apexProductGalleries[path];
}
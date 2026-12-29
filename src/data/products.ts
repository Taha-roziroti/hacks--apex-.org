import type { IconName } from '../components/icons/types';
import { cs2ProductHub } from './cs2ProductsCatalog';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

export const productRelatedBlogSlugs: Record<string, string[]> = {
  'cs2-faceit-cheats': ['cs2-aimbot-controls', 'cs2-player-esp', 'cs2-faceit-version'],
  'cloud-dma': ['cloud-dma-hyper-v', 'cloud-dma-requirements'],
  'hwid-spoofer': ['cs2-hwid-spoofer-overview'],
  'skin-changer': ['cs2-player-esp'],
  ugc: ['cs2-faceit-version'],
};

export const productPages: ProductPage[] = [];
export const cheatPages: ProductPage[] = [];

export function getProductPage(_slug: string) {
  return undefined;
}

export function getCheatPage(_slug: string) {
  return undefined;
}

export function getAllProductSlugs() {
  return [] as string[];
}

export function getAllCheatSlugs() {
  return [] as string[];
}

export const heroSlides: ProductSlide[] = [
  {
    src: '/images/cs2/dust2-ak-firefight.webp',
    alt: 'CS2 gameplay',
    caption: 'CS2 FACEIT build',
    captionDesc: 'Aimbot, Visuals and Misc on the catalog listing.',
  },
];

export const productHub = {
  title: cs2ProductHub.title,
  subtitle: cs2ProductHub.subtitle,
};
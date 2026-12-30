import type { IconName } from '../components/icons/types';
import { apexProductHub } from './apexProductsCatalog';
import { APEX_IMAGE_PLACEHOLDER } from './apexProductImages';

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
  'apex-cheats': ['apex-catalog-placeholder'],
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

export const homeCatalogPlaceholder = {
  src: APEX_IMAGE_PLACEHOLDER,
  alt: 'Apex Legends placeholder',
  caption: 'Apex Legends',
  captionDesc: 'Catalog placeholder',
};

export const productsHubSection = {
  title: apexProductHub.title,
  subtitle: apexProductHub.subtitle,
};
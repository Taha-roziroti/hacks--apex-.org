import type { FaqTopic, SiteFaqItem } from './faqTypes';
import { normalizeInternalPath } from '../utils/path';

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const products = link('products page', '/products/');
const apexSection = link('Apex Legends product section', '/products/#apex-legends-cheats');
const cloudDma = link('Cloud DMA section', '/products/#cloud-dma');
const gameAccounts = link('Game Accounts section', '/products/#game-accounts');
const hwid = link('HWID Spoofer section', '/products/#hwid-spoofer');
export const APEX_FAQ_PAGE_COPY = {
  eyebrow: 'Apex Hacks help center',
  title: 'Apex Hacks FAQ — Products, Setup & Compatibility',
  subtitle:
    'Focused answers about Apex Legends features, Cloud DMA, Game Accounts, and HWID requirements before you open checkout or Support.',
  topicsEyebrow: 'Apex topics',
  topicsTitle: 'Browse answers by category',
  topicsSubtitle:
    'Filter Apex Legends features, Cloud DMA and HWID compatibility, and Game Accounts information.',
} as const;

export const APEX_FAQ_FILTER_TOPICS: FaqTopic[] = ['all', 'products', 'compatibility', 'accounts'];

export const apexFaqTopicLabels: Partial<Record<FaqTopic, string>> = {
  products: 'Apex Legends',
  compatibility: 'Cloud DMA & HWID',
  accounts: 'Game Accounts',
};

export const apexSiteFaqs: SiteFaqItem[] = [
  {
    id: 'apex-features',
    topic: 'products',
    icon: 'featureEsp',
    q: 'Which features are listed for Apex Legends?',
    a: `The listing names Player ESP, Weapon ESP, Health Bar, Distance ESP, Box ESP, Skeleton ESP, Loot ESP, Aimbot, and No Recoil in one section. Review the ${apexSection} on the ${products}.`,
  },
  {
    id: 'apex-aimbot',
    topic: 'products',
    icon: 'featureAimbot',
    q: 'Does the Apex Legends listing include Aimbot?',
    a: 'Yes. Aimbot is named alongside No Recoil and the individual ESP options on the Apex Legends product section.',
  },
  {
    id: 'apex-esp-list',
    topic: 'products',
    icon: 'compareZoomHack',
    q: 'Which ESP features appear on the Apex Legends page?',
    a: 'Player ESP, Weapon ESP, Health Bar, Distance ESP, Box ESP, Skeleton ESP, and Loot ESP each appear as separate items in the supplied feature list.',
  },
  {
    id: 'apex-windows',
    topic: 'compatibility',
    icon: 'reqWindows',
    q: 'Which Windows versions are listed for Apex Legends Cheats?',
    a: 'The Apex Legends product listing specifies Windows 10 and Windows 11.',
  },
  {
    id: 'cloud-dma-what',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'What is Cloud DMA?',
    a: `Cloud DMA is described as a Hyper-V-based virtual environment provisioned on one gaming PC, with activation through a service link. See the ${cloudDma} for system requirements and named setup products.`,
  },
  {
    id: 'cloud-dma-system',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'What system details are listed for Cloud DMA?',
    a: 'Windows 10 or 11 (64-bit), CPU virtualization in firmware, Hyper-V during setup, 8 GB RAM minimum (16 GB recommended), and stable broadband for activation are all listed.',
  },
  {
    id: 'cloud-dma-named-products',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'Which other products are named in the Cloud DMA setup information?',
    a: `Greenward, Static Server, and AWS appear as separate requirements. Static Server and AWS are distinct products in the ${cloudDma}.`,
  },
  {
    id: 'game-accounts-types',
    topic: 'accounts',
    icon: 'sidebarUgc',
    q: 'What types of accounts are listed under Game Accounts?',
    a: `Ranked, leveled, and starter ready-made account options are named on the ${gameAccounts}. Check available items for exact game and account details.`,
  },
  {
    id: 'hwid-tpm',
    topic: 'compatibility',
    icon: 'sidebarHwid',
    q: 'Does the HWID Spoofer listing mention TPM 2.0?',
    a: `Yes. TPM 2.0 support and Windows 10/11 (64-bit) are listed in the ${hwid}.`,
  },
];

export const CONTEXTUAL_HOME_FAQ_COPY = {
  eyebrow: 'FAQ',
  title: 'Quick answers',
  subtitle: 'A short selection from the FAQ—open the full page for Cloud DMA, Game Accounts, and HWID topics.',
};

export function apexFaqPlainPairs(): { q: string; a: string }[] {
  return apexSiteFaqs.map(({ q, a }) => ({ q, a: a.replace(/<[^>]+>/g, '') }));
}
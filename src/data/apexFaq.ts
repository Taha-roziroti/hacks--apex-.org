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
const checkout = link('checkout picker', '/checkout/');
const support = link('Support hub', '/support/');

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
    a: `<p>The Apex Legends cheats block on the ${products} names nine gameplay-facing options in one list: Player ESP, Weapon ESP, Health Bar, Distance ESP, Box ESP, Skeleton ESP, Loot ESP, Aimbot, and No Recoil.</p>
<p>Each name is written as its own bullet rather than a single bundled “ESP” line. That matters when you compare sellers or when you open a forum thread about one specific label — the public catalog treats every item as a separately named part of the same product section.</p>
<p>Gameplay screenshots may appear near the listing, but the written feature list is what you should cite when asking questions in ${support} or when cross-reading the matching ${link('blog guides', '/blog/')}.</p>`,
  },
  {
    id: 'apex-aimbot',
    topic: 'products',
    icon: 'featureAimbot',
    q: 'Does the Apex Legends listing include Aimbot?',
    a: `<p>Yes. Aimbot appears by name in the Apex Legends product section alongside No Recoil and the individual ESP entries.</p>
<p>The listing does not describe sensitivity curves, bone selection, or visibility rules on the public site. Treat the name as a catalog label tied to the same Apex SKU you continue through the ${checkout}, not as a separate product page.</p>
<p>If you are comparing Aimbot with No Recoil, read both names on the ${apexSection} and the recoil-focused guide on the blog — they are listed independently even though checkout sells one Apex Legends cheats product.</p>`,
  },
  {
    id: 'apex-esp-list',
    topic: 'products',
    icon: 'compareZoomHack',
    q: 'Which ESP features appear on the Apex Legends page?',
    a: `<p>Player ESP, Weapon ESP, Health Bar, Distance ESP, Box ESP, Skeleton ESP, and Loot ESP each have their own line in the Apex Legends cheats section.</p>
<p>None of the public copy states that one ESP subsumes another. For example, Player ESP and Box ESP are both printed, so you should not assume Health Bar is “inside” Player ESP unless future product text says so.</p>
<p>Use the per-feature blog articles when you need a written walkthrough of how a single name fits the wider list, then return to the ${apexSection} if anything disagrees — the products page remains the source of truth.</p>`,
  },
  {
    id: 'apex-windows',
    topic: 'compatibility',
    icon: 'reqWindows',
    q: 'Which Windows versions are listed for Apex Legends Cheats?',
    a: `<p>The Apex Legends listing specifies Windows 10 and Windows 11 for that product section.</p>
<p>Those operating-system notes apply to the Apex Legends cheats block itself. Cloud DMA and HWID Spoofer publish their own requirement lines on the ${products}; copy those sections separately if you are building a full setup checklist.</p>
<p>When a forum thread mentions “Windows,” verify which product the author meant — mixing Apex requirements with Cloud DMA Hyper-V notes is a common source of confusion.</p>`,
  },
  {
    id: 'cloud-dma-what',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'What is Cloud DMA?',
    a: `<p>Cloud DMA is described on-site as an infrastructure layer that provisions a Hyper-V-based virtual environment on one gaming PC. Activation is tied to a service link rather than being explained as part of the Apex feature bullets.</p>
<p>It lives under its own heading on the ${products}, distinct from the Apex Legends cheats list. Think of it as a separate catalog item with separate system requirements, not as an unnamed dependency inside Player ESP or Aimbot copy.</p>
<p>The ${cloudDma} also names additional setup products (Greenward, Static Server, AWS). Read that block end-to-end before you assume Cloud DMA is only a download button on the Apex card.</p>`,
  },
  {
    id: 'cloud-dma-system',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'What system details are listed for Cloud DMA?',
    a: `<p>Published requirements include Windows 10 or Windows 11 (64-bit), CPU virtualization enabled in firmware, and the ability to turn on the Hyper-V role during setup.</p>
<p>Memory guidance lists 8 GB RAM minimum with 16 GB recommended, plus stable broadband for activation and ongoing connectivity. Windows Pro, Enterprise, or Education editions are recommended for the Hyper-V workflow, with a note to follow installer guidance for your edition.</p>
<p>None of those bullets replace the Apex Legends Windows 10/11 lines — they apply only to the Cloud DMA product section. Keep both lists in your notes if you purchase multiple sections.</p>`,
  },
  {
    id: 'cloud-dma-named-products',
    topic: 'compatibility',
    icon: 'cpu',
    q: 'Which other products are named in the Cloud DMA setup information?',
    a: `<p>The Cloud DMA copy names Greenward, Static Server, and AWS as separate requirements or companion items in the setup story.</p>
<p>Static Server and AWS are called out as distinct products, not alternate names for the same thing. If Support asks which section you read, point to the ${cloudDma} rather than paraphrasing from forum posts.</p>
<p>Checkout routes each product through the ${checkout}; Cloud DMA has its own continue path separate from Apex Legends Cheats. Pick the product that matches the section you actually reviewed.</p>`,
  },
  {
    id: 'game-accounts-types',
    topic: 'accounts',
    icon: 'sidebarUgc',
    q: 'What types of accounts are listed under Game Accounts?',
    a: `<p>The Game Accounts section names ranked, leveled, and starter ready-made account categories. Wording on the products page describes them as ready-made game accounts rather than in-game features like ESP.</p>
<p>Stock rotates, so the public site does not promise a specific rank spread or legend count — open the ${gameAccounts} at purchase time and read whatever item detail is shown there.</p>
<p>Forum threads about accounts should stay on delivery expectations and category definitions, not on Apex ESP toggles. Mixing the two sections usually means someone conflated the Game Accounts card with the Apex Legends cheats card.</p>`,
  },
  {
    id: 'hwid-tpm',
    topic: 'compatibility',
    icon: 'sidebarHwid',
    q: 'Does the HWID Spoofer listing mention TPM 2.0?',
    a: `<p>Yes. The HWID Spoofer section lists TPM 2.0 support together with Windows 10 and Windows 11 (64-bit) in its compatibility notes.</p>
<p>Those requirements belong to the HWID product block, not to the Apex Legends feature list. If you only read the Apex card you will not see TPM language — open the ${hwid} when TPM or fingerprinting questions come up.</p>
<p>As with Cloud DMA, checkout treats HWID Spoofer as its own product choice in the ${checkout}. Select it only when you meant to buy that section.</p>`,
  },
  {
    id: 'checkout-flow',
    topic: 'products',
    icon: 'acqPackage',
    q: 'How do I reach checkout for a specific product?',
    a: `<p>On-site buttons lead to the ${checkout}, where you pick Apex Legends Cheats, Cloud DMA, HWID Spoofer, or other listed products before continuing to the external payment flow.</p>
<p>Product cards on the homepage and ${products} page use “Continue to listing” links that jump to the relevant anchor when you need to re-read features, then you can return to checkout when you are ready.</p>
<p>${support} links FAQ, guides, forum archives, and checkout so you can confirm Windows notes and feature names without guessing from outdated screenshots.</p>`,
  },
];

export const CONTEXTUAL_HOME_FAQ_COPY = {
  eyebrow: 'FAQ',
  title: 'Quick answers',
  subtitle: 'A short selection from the FAQ—open the full page for Cloud DMA, Game Accounts, and HWID topics.',
};

export function apexFaqPlainPairs(): { q: string; a: string }[] {
  return apexSiteFaqs.map(({ q, a }) => ({
    q,
    a: a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  }));
}
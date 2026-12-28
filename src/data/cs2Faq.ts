import type { FaqTopic, SiteFaqItem } from './faq';
import { normalizeInternalPath } from '../utils/path';

function a(text: string): string {
  return text;
}

function link(text: string, href: string): string {
  return `<a href="${normalizeInternalPath(href)}">${text}</a>`;
}

const faceit = link('CS2 FACEIT Cheats', '/cs2-faceit-cheats/');
const aimbot = link('CS2 Aimbot page', '/cs2-aimbot/');
const esp = link('CS2 ESP page', '/cs2-esp/');
const cloudDma = link('Cloud DMA', '/cloud-dma/');
const skin = link('Skin Changer', '/skin-changer/');
const hwid = link('HWID Spoofer', '/hwid-spoofer/');
const ugc = link('Game Accounts (UGC)', '/ugc/');
const products = link('Products hub', '/products/');
const blog = link('CS2 guides', '/blog/');
const forum = link('forum', '/forum/');
const support = link('Support hub', '/support/');

export const CS2_FAQ_PAGE_COPY = {
  eyebrow: 'CS Hacks — FAQ',
  title: 'Straight answers before you open a product page',
  subtitle:
    'Filter by catalog listings, FACEIT access, ESP and aimbot docs, Windows setup, safety notes and guides—each answer links to the relevant CS2 product page.',
} as const;

export const CS2_FAQ_FILTER_TOPICS: FaqTopic[] = [
  'all',
  'products',
  'plans',
  'esp',
  'scripts',
  'setup',
  'safety',
  'blog',
];

export const cs2FaqTopicLabels: Partial<Record<FaqTopic, string>> = {
  plans: 'FACEIT & access',
  esp: 'ESP & visuals',
  scripts: 'Aimbot & misc',
  products: 'Catalog',
  setup: 'Windows & DMA',
  safety: 'Safety',
  blog: 'Guides',
};

export const cs2SiteFaqs: SiteFaqItem[] = [
  {
    id: 'cs2-main-product',
    topic: 'products',
    icon: 'faqProductsPage',
    q: 'Which product is listed for Counter-Strike 2?',
    a: `The primary Counter-Strike 2 listing on CS Hacks is ${faceit}. That page is the hub for the FACEIT build: it groups features under Aimbot, Visuals and Misc, lists Windows requirements, and shows access options before checkout. Use ${aimbot} and ${esp} when you need a dedicated breakdown of combat modules without rereading the full catalog page.`,
  },
  {
    id: 'cs2-all-products',
    topic: 'products',
    icon: 'coreProduct',
    q: 'Where can I compare all five catalog listings?',
    a: `Open ${products} for a single view of every current listing—${faceit}, ${cloudDma}, ${skin}, ${hwid} and ${ugc}. Each card summarizes what that product covers and links to its detail page plus checkout. Start there when you are deciding between the core FACEIT build, infrastructure (DMA), cosmetics, HWID tools or game accounts.`,
  },
  {
    id: 'cs2-pricing-page',
    topic: 'plans',
    icon: 'faqComparePlans',
    q: 'Is there a separate pricing page?',
    a: a(
      'No. CS Hacks does not use a standalone pricing route. Monthly (typically 30-day) and lifetime access amounts appear on the product page for the listing you are buying—open that page, scroll to the access section, and choose checkout from there. Utilities and secondary products follow the same pattern on their own pages.',
    ),
  },
  {
    id: 'cs2-faceit-version',
    topic: 'plans',
    icon: 'rankedSafe',
    q: 'What does the CS2 FACEIT version mean on the product page?',
    a: `“FACEIT version” on ${faceit} refers to the dedicated Counter-Strike 2 build named on the listing—not a separate third-party client download page on this site. The product page organizes that build into Aimbot, Visuals and Misc feature groups. For field-by-field detail, pair ${faceit} with ${aimbot} (aim controls), ${esp} (overlays and radar-related Visuals) and the Misc articles linked from this FAQ.`,
  },
  {
    id: 'cs2-access-options',
    topic: 'plans',
    icon: 'liveStatus',
    q: 'Where are monthly and lifetime access options listed?',
    a: `Access options live on each product’s own page, near checkout—not on a global pricing table. On ${faceit}, compare 30-day and lifetime entries shown on the supplied listing before you use the Buy or checkout control. ${hwid}, ${ugc}, ${skin} and ${cloudDma} use the same pattern: open the listing, read what is included, then pick the access length that matches that product’s page.`,
  },
  {
    id: 'cs2-aimbot-where',
    topic: 'scripts',
    icon: 'faqWhichTierScripts',
    q: 'Where can I read about aimbot controls?',
    a: `${aimbot} is the canonical page for the four aimbot controls named on the FACEIT product: smooth aim, FOV control, bone selection and visible check. It explains what each control is for and how they fit together. For a longer walkthrough with scenario context, read ${link('CS2 aimbot settings guide', '/blog/cs2-aimbot-controls/')} and the ${link('FACEIT version overview', '/blog/cs2-faceit-version/')}.`,
  },
  {
    id: 'cs2-smooth-fov',
    topic: 'scripts',
    icon: 'softAim',
    q: 'What is the difference between smooth aim and FOV control?',
    a: `Smooth aim governs how aggressively the aim assist moves toward a valid target—higher smoothing usually feels slower and less snappy; lower smoothing reacts faster. FOV control defines the on-screen cone or angle where the aimbot is allowed to acquire a target at all; outside that FOV, acquisition should not engage. Bone selection chooses which hitbox to prefer, and visible check limits targeting to line-of-sight cases. All four are documented together on ${aimbot} and in ${link('the aimbot settings article', '/blog/cs2-aimbot-controls/')}.`,
  },
  {
    id: 'cs2-config-hotkeys',
    topic: 'scripts',
    icon: 'toolkitProfiles',
    q: 'Where are config save/load and hotkeys explained?',
    a: `Both features are listed under Misc on the FACEIT product. Start with ${link('Config save and load guide', '/blog/cs2-config-save-load/')} for how profiles are stored, reloaded and reused between sessions. Then read ${link('CS2 cheat hotkeys overview', '/blog/cs2-cheat-hotkeys/')} for the hotkey entry and how it relates to Misc alongside Cloud DMA notes on the same listing. The ${link('config save/load forum thread', '/forum/config-save-load/')} and ${link('hotkeys forum thread', '/forum/hotkeys/')} mirror those guides if you prefer discussion-style summaries.`,
  },
  {
    id: 'cs2-esp-where',
    topic: 'esp',
    icon: 'faqWhatIsEsp',
    q: 'Where are CS2 visual features listed?',
    a: `${esp} documents the Visuals group from the FACEIT listing: player ESP, skeleton or bone overlays, box styles, health information, radar-style overlays and related options named on the product page. Use it when you need feature names and how they are grouped before changing in-game settings. Pair it with ${link('player ESP guide', '/blog/cs2-player-esp/')} for a feature-focused article and ${forum} threads under ESP topics for quick cross-links.`,
  },
  {
    id: 'cs2-radar',
    topic: 'esp',
    icon: 'featureRadar',
    q: 'Where is the radar overlay documented?',
    a: `The radar module is part of Visuals on ${esp} and is expanded in ${link('CS2 radar overlay guide', '/blog/cs2-radar-overlay/')}. That article explains how the radar overlay fits next to box ESP and map awareness features without replacing the authoritative feature list on the product page. For a discussion-style recap, see ${link('radar overlay forum thread', '/forum/radar-overlay/')}.`,
  },
  {
    id: 'cs2-stream-proof',
    topic: 'esp',
    icon: 'faqStreamProof',
    q: 'Is stream-proof overlay information available?',
    a: `Yes. ${link('Stream-proof overlay article', '/blog/cs2-stream-proof-overlay/')} describes capture-safe overlay behavior in the Visuals group—what stream-proof is meant to do on supported setups and how it relates to other overlay modules on ${esp}. Product pages remain the source of truth for whether stream-proof is listed for your build; the article explains how to think about capture software and overlay visibility. See also ${link('stream-proof forum thread', '/forum/stream-proof-overlay/')}.`,
  },
  {
    id: 'cs2-skeleton',
    topic: 'esp',
    icon: 'skeletonEsp',
    q: 'Where can I read about skeleton or bone ESP?',
    a: `${link('Skeleton ESP guide', '/blog/cs2-skeleton-bone-esp/')} covers skeleton or bone-style visuals as listed under Visuals on ${esp}. It connects those overlays to aimbot bone selection on ${aimbot}, so you can align visual bones with targeting preferences. Feature names and availability still come from the FACEIT listing—use the guide to understand terminology and setup context.`,
  },
  {
    id: 'cs2-windows',
    topic: 'setup',
    icon: 'faqPlatforms',
    q: 'Where can I find Windows requirements for CS2 products?',
    a: `Every catalog listing includes its own requirements section—do not assume FACEIT and Cloud DMA share identical rules. For the main CS2 build, read the requirements block on ${faceit}; for infrastructure, read ${cloudDma}. ${link('Windows compatibility guide', '/blog/cs2-windows-compatibility/')} walks through HVCI, Core Isolation, TPM, Secure Boot and general Windows 10/11 64-bit expectations called out across CS Hacks pages. Check requirements before purchase and again before first launch.`,
  },
  {
    id: 'cs2-cloud-dma-what',
    topic: 'setup',
    icon: 'dmaHardware',
    q: 'What is the Cloud DMA product page for?',
    a: `${cloudDma} is the dedicated listing for the single-PC Hyper-V / Cloud DMA setup sold separately from cosmetic or account utilities. It covers activation flow, Windows requirements, components named on the product page and how DMA relates to supported CS2 builds. Read ${link('Cloud DMA & Hyper-V article', '/blog/cloud-dma-hyper-v/')} and ${link('Cloud DMA requirements', '/blog/cloud-dma-requirements/')} for longer setup context, plus ${link('Cloud DMA setup forum thread', '/forum/cloud-dma-setup/')}.`,
  },
  {
    id: 'cs2-cloud-dma-required',
    topic: 'setup',
    icon: 'reqRestorePoint',
    q: 'Does the CS2 FACEIT listing mention Cloud DMA?',
    a: `Yes. ${faceit} identifies Cloud DMA as required for full functionality on supported builds—meaning some modules or modes may depend on the infrastructure described on ${cloudDma}. Treat DMA as a prerequisite when the FACEIT page calls it out: review Hyper-V requirements, activation steps and hardware notes on ${cloudDma} before expecting every Misc or Visual feature to be available on a bare Windows install alone.`,
  },
  {
    id: 'cs2-skin-changer',
    topic: 'products',
    icon: 'faqSkinChanger',
    q: 'Where is Skin Changer documented?',
    a: `${skin} is a standalone cosmetic listing—weapon skins, outfits, knife variants and related cosmetic categories—with its own requirements and access options. It does not replace ${faceit} combat modules (Aimbot, Visuals, Misc). Open ${skin} to see what cosmetics are described for the product, then checkout from that page if cosmetics are what you need rather than the core FACEIT feature set.`,
  },
  {
    id: 'cs2-hwid',
    topic: 'products',
    icon: 'faqHwidWhen',
    q: 'Where can I find HWID Spoofer information?',
    a: `${hwid} documents the hardware spoofer utility: spoofer and cleaner components, TPM 2.0 support called out on the listing, Windows requirements and access options. ${link('HWID Spoofer overview', '/blog/cs2-hwid-spoofer-overview/')} summarizes how the catalog presents the tool and when readers typically evaluate it relative to a fresh Windows session. Use ${support} if you need help locating checkout or product navigation after reading the listing.`,
  },
  {
    id: 'cs2-ugc',
    topic: 'products',
    icon: 'faqUgcWhat',
    q: 'What does the UGC / Game Accounts listing contain?',
    a: `${ugc} covers ready-made game account categories described on the product page—such as starter, leveled and ranked-style options depending on what the listing shows at purchase time. It explains handoff expectations and what is included with the account product, separate from loader or cheat modules on ${faceit}. Read the full ${ugc} page before checkout so you know which account type you are buying.`,
  },
  {
    id: 'cs2-checkout',
    topic: 'setup',
    icon: 'faqAfterBuy',
    q: 'How does checkout work on CS Hacks?',
    a: a(
      'Checkout uses internal /go/ URLs (for example /go/cs2-faceit/) that redirect to the configured storefront for that product—hovering a Buy button on the site shows the friendly path, not the external retailer URL. You can start from the Products hub, a product detail page, or the header Buy Now control for the main FACEIT plan. After payment, follow whatever delivery flow the storefront provides; CS Hacks pages describe product scope, not order email content.',
    ),
  },
  {
    id: 'cs2-ban-risk',
    topic: 'safety',
    icon: 'faqBanRisk',
    q: 'Can third-party tools result in game or platform restrictions?',
    a: a(
      'Yes. Any unauthorized game modification or companion tool can lead to Valve Anti-Cheat, Overwatch or platform enforcement, including on FACEIT or Steam-backed accounts. CS Hacks publishes product and feature descriptions for evaluation only—nothing on the site is a promise of undetectability or immunity from bans. Read each listing, understand the risk, use only on accounts you can afford to lose, and keep expectations conservative after game or anti-cheat updates.',
    ),
  },
  {
    id: 'cs2-support-resources',
    topic: 'blog',
    icon: 'faqDiscordHelp',
    q: 'Where can I find longer guides and discussions?',
    a: `${blog} hosts long-form CS2 guides (aimbot, ESP, radar, DMA, Windows, and more) aligned with catalog features. ${forum} organizes shorter reference threads by topic—version notes, configs, hotkeys, Cloud DMA—each linking back to product or guide pages. ${support} is the hub that routes you to product details, this FAQ, forum and guides in one screen; use it when you are unsure which resource fits your question.`,
  },
  {
    id: 'cs2-blog-vs-pages',
    topic: 'blog',
    icon: 'faqBlogVsCheats',
    q: 'Should I trust blog articles over product pages?',
    a: a(
      'Product pages and the live checkout listing are authoritative for feature names, access lengths and what you are purchasing. Blog posts and forum threads explain how to read those listings, compare modules and find the right URL—they can lag behind a catalog edit if copy changes. When blog and product text disagree, trust the product page and checkout flow first, then use Support if something still looks out of date.',
    ),
  },
];

export function cs2FaqItemsForSchema(): { q: string; a: string }[] {
  return cs2SiteFaqs.map((item) => ({
    q: item.q,
    a: item.a.replace(/<[^>]+>/g, ''),
  }));
}
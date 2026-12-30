import type { ApexForumCategoryTone } from './apexForum';

export type ForumPostKind = 'question' | 'answer' | 'opinion';

export interface ForumThreadPost {
  author: string;
  authorInitials: string;
  postedLabel: string;
  postedTs: number;
  kind: ForumPostKind;
  body: string;
}

export interface ApexForumThreadDetail {
  slug: string;
  title: string;
  footerTag: string;
  categoryTone: ApexForumCategoryTone;
  closedLabel: string;
  closedTs: number;
  posts: ForumThreadPost[];
}

function initials(handle: string): string {
  const name = handle.replace(/^u\//, '').replace(/_/g, ' ');
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function post(
  author: string,
  postedLabel: string,
  postedTs: number,
  kind: ForumPostKind,
  body: string,
): ForumThreadPost {
  return { author, authorInitials: initials(author), postedLabel, postedTs, kind, body };
}

const threads: ApexForumThreadDetail[] = [
  {
    slug: 'apex-legends-player-esp',
    title: 'Player ESP on the listing — is that just enemy dots or the whole player readout?',
    footerTag: 'Player ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 22, 2026',
    closedTs: Date.parse('2026-12-22T18:00:00Z'),
    posts: [
      post(
        'u/ranked_grind_09',
        'Dec 14, 2026 · 9:41 PM',
        Date.parse('2026-12-14T21:41:00Z'),
        'question',
        'Shopping the Apex section and Player ESP is broken out on its own line. Is that implying something different from Box ESP, or is it mostly marketing copy? I mainly want to know what I am actually buying before I hit checkout.',
      ),
      post(
        'u/void_salt',
        'Dec 15, 2026 · 11:02 AM',
        Date.parse('2026-12-15T11:02:00Z'),
        'answer',
        'The products page names Player ESP as its own feature next to Weapon ESP, Health Bar, Distance ESP, and the rest. It does not spell out on-screen behavior here — the listing is the name list. I read the Player ESP guide on the blog; it walks through how to treat each line item as a separate label on the same product.',
      ),
      post(
        'u/maps_nerd',
        'Dec 15, 2026 · 6:18 PM',
        Date.parse('2026-12-15T18:18:00Z'),
        'answer',
        'Practical takeaway for me: Player ESP is the player-focused entry, Box ESP is listed separately, and Skeleton ESP is also separate. If the vendor wanted one bundled “ESP” line they would not have split them five different ways on /products/.',
      ),
      post(
        'u/triplex_main',
        'Dec 16, 2026 · 1:33 AM',
        Date.parse('2026-12-16T01:33:00Z'),
        'opinion',
        'Honestly I think people over-read these names. It is still one Apex Legends product section with Windows 10/11 called out underneath. Player ESP is just the tag for the player slice — I would not expect a second license per ESP line.',
      ),
      post(
        'u/caffeine_flick',
        'Dec 16, 2026 · 8:55 PM',
        Date.parse('2026-12-16T20:55:00Z'),
        'opinion',
        'Disagree slightly — splitting names usually means toggles or modules on their side even if we cannot see the menu here. I wish the public listing had a one-line note per feature, but until then I trust the exact strings on the products page more than forum guesses.',
      ),
      post(
        'u/sidebar_only',
        'Dec 17, 2026 · 4:20 PM',
        Date.parse('2026-12-17T16:20:00Z'),
        'opinion',
        'Either way this thread helped. I am going to cross-check Player ESP with Distance ESP in the FAQ before I buy. Closing comment because mod said product page wins over speculation — fair.',
      ),
    ],
  },
  {
    slug: 'apex-legends-weapon-esp',
    title: 'Weapon ESP — does the listing mean held weapons or ground loot guns?',
    footerTag: 'Weapon ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 21, 2026',
    closedTs: Date.parse('2026-12-21T17:30:00Z'),
    posts: [
      post(
        'u/hemlok_budget',
        'Dec 13, 2026 · 7:12 PM',
        Date.parse('2026-12-13T19:12:00Z'),
        'question',
        'Weapon ESP is named on the Apex cheats block but Loot ESP is also there. Are those overlapping or is Weapon ESP only what enemies carry? Need a straight answer before I compare with other sites.',
      ),
      post(
        'u/apex-hacks',
        'Dec 14, 2026 · 9:05 AM',
        Date.parse('2026-12-14T09:05:00Z'),
        'answer',
        'On this site both names appear as separate bullets. Loot ESP is its own line, Weapon ESP is its own line. The public copy does not define ground vs held — use the feature guide for how to read the listing, and /products/#apex-legends-cheats for the authoritative list.',
      ),
      post(
        'u/shotcaller_44',
        'Dec 14, 2026 · 3:44 PM',
        Date.parse('2026-12-14T15:44:00Z'),
        'opinion',
        'My read: Weapon ESP is probably loadout info in fights, Loot ESP is world containers. Could be wrong, but that split matches how other games label it.',
      ),
      post(
        'u/purple_armor',
        'Dec 15, 2026 · 10:11 PM',
        Date.parse('2026-12-15T22:11:00Z'),
        'opinion',
        'I would not merge them mentally. If you only care about death boxes you still have Loot ESP on the same product card — Weapon ESP might be useless for you or essential, but the listing treats them independently.',
      ),
      post(
        'u/hemlok_budget',
        'Dec 16, 2026 · 6:02 PM',
        Date.parse('2026-12-16T18:02:00Z'),
        'opinion',
        'Cool, that is enough for me. Linking the blog weapon guide for my teammate. Thread can rest.',
      ),
    ],
  },
  {
    slug: 'apex-legends-health-bar',
    title: 'Health Bar feature — separate from Player ESP or part of it?',
    footerTag: 'Health Bar',
    categoryTone: 'purple',
    closedLabel: 'Dec 20, 2026',
    closedTs: Date.parse('2026-12-20T16:45:00Z'),
    posts: [
      post(
        'u/team_medic_main',
        'Dec 12, 2026 · 2:08 PM',
        Date.parse('2026-12-12T14:08:00Z'),
        'question',
        'Health Bar shows up as its own checkbox name on the Apex listing. In other tools that is baked into player ESP. Why is it split here?',
      ),
      post(
        'u/list_reader',
        'Dec 13, 2026 · 8:19 AM',
        Date.parse('2026-12-13T08:19:00Z'),
        'answer',
        'Because the supplied feature list literally has both “Player ESP” and “Health Bar” as distinct items. The site FAQ repeats the same split. Nothing on the products page says Health Bar is a sub-option of Player ESP.',
      ),
      post(
        'u/kraber_only',
        'Dec 13, 2026 · 9:57 PM',
        Date.parse('2026-12-13T21:57:00Z'),
        'opinion',
        'Could be UI grouping on their end — like a nested toggle still billed as one product. From a buyer view I treat each named line as something I should expect to see in the menu.',
      ),
      post(
        'u/team_medic_main',
        'Dec 14, 2026 · 1:14 PM',
        Date.parse('2026-12-14T13:14:00Z'),
        'opinion',
        'Fair. I mainly needed confirmation I am not misreading the page. Health Bar guide plus products link is what I needed.',
      ),
    ],
  },
  {
    slug: 'apex-legends-distance-esp',
    title: 'Distance ESP worth caring about if Box ESP already on the list?',
    footerTag: 'Distance ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 19, 2026',
    closedTs: Date.parse('2026-12-19T15:10:00Z'),
    posts: [
      post(
        'u/third_party_ads',
        'Dec 11, 2026 · 5:27 PM',
        Date.parse('2026-12-11T17:27:00Z'),
        'question',
        'Distance ESP feels redundant on paper. Anyone know if the listing treats it as numeric meters or just a label? Asking before I assume it is duplicate fluff.',
      ),
      post(
        'u/metrics_please',
        'Dec 12, 2026 · 7:40 AM',
        Date.parse('2026-12-12T07:40:00Z'),
        'answer',
        'Public site only lists the name “Distance ESP.” No meters, no max range, no pairing rules with Box ESP. Compare the distance guide with the box guide — they explain how each name sits in the feature stack without inventing HUD details.',
      ),
      post(
        'u/third_party_ads',
        'Dec 12, 2026 · 6:15 PM',
        Date.parse('2026-12-12T18:15:00Z'),
        'opinion',
        'So it is a separate entitlement on the same Apex SKU. I will keep it enabled in my head when comparing to sellers that hide distance inside one ESP toggle.',
      ),
      post(
        'u/long_range_lurker',
        'Dec 13, 2026 · 11:03 PM',
        Date.parse('2026-12-13T23:03:00Z'),
        'opinion',
        'Hot take: distance readouts matter more than boxes in open maps, but that is gameplay preference not listing text. Buy the bundle for the names, tune later if the menu exists.',
      ),
    ],
  },
  {
    slug: 'apex-legends-box-esp',
    title: 'Box ESP vs Skeleton ESP — why list both?',
    footerTag: 'Box ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 18, 2026',
    closedTs: Date.parse('2026-12-18T14:00:00Z'),
    posts: [
      post(
        'u/geometry_purist',
        'Dec 10, 2026 · 8:49 PM',
        Date.parse('2026-12-10T20:49:00Z'),
        'question',
        'New to this catalog. Box ESP and Skeleton ESP are separate bullets — is that normal? Feels like two visual styles for the same target.',
      ),
      post(
        'u/guide_runner',
        'Dec 11, 2026 · 10:22 AM',
        Date.parse('2026-12-11T10:22:00Z'),
        'answer',
        'Normal for this products page: both names are printed independently in the Apex Legends cheats section. The box and skeleton blog posts explain how to compare them without claiming in-game rendering.',
      ),
      post(
        'u/geometry_purist',
        'Dec 11, 2026 · 4:51 PM',
        Date.parse('2026-12-11T16:51:00Z'),
        'opinion',
        'Got it — naming convention, not a promise both run at once. I like skeleton vibes but I will not pretend the listing guarantees it.',
      ),
      post(
        'u/old_school_wh',
        'Dec 12, 2026 · 9:30 AM',
        Date.parse('2026-12-12T09:30:00Z'),
        'opinion',
        'Boxes are cleaner for team comms, skeletons are meme fuel. Buy the package, pick in software if options exist. Not worth fighting in comments.',
      ),
    ],
  },
  {
    slug: 'apex-legends-skeleton-esp',
    title: 'Skeleton ESP — gimmick name or standard industry term?',
    footerTag: 'Skeleton ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 17, 2026',
    closedTs: Date.parse('2026-12-17T13:20:00Z'),
    posts: [
      post(
        'u/new_patch_who',
        'Dec 9, 2026 · 1:55 PM',
        Date.parse('2026-12-09T13:55:00Z'),
        'question',
        'Seeing Skeleton ESP on the Apex Hacks products grid. Is that bones overlay wording or something else in their docs?',
      ),
      post(
        'u/faq_bot_human',
        'Dec 10, 2026 · 6:03 AM',
        Date.parse('2026-12-10T06:03:00Z'),
        'answer',
        'Docs here only use the label Skeleton ESP in the feature list. No anatomy diagram, no screenshot breakdown on the public page. Skeleton guide + forum thread cross-link Box ESP for the naming contrast.',
      ),
      post(
        'u/stream_delay_gang',
        'Dec 10, 2026 · 8:44 PM',
        Date.parse('2026-12-10T20:44:00Z'),
        'opinion',
        'Industry term yeah — stick figures on players. Whether it is worth CPU is another debate the listing does not cover.',
      ),
      post(
        'u/new_patch_who',
        'Dec 11, 2026 · 7:10 AM',
        Date.parse('2026-12-11T07:10:00Z'),
        'opinion',
        'Alright, treating it like any other named module. Thanks.',
      ),
    ],
  },
  {
    slug: 'apex-legends-loot-esp',
    title: 'Loot ESP included with Apex cheats — does that cover crafting mats?',
    footerTag: 'Loot ESP',
    categoryTone: 'purple',
    closedLabel: 'Dec 16, 2026',
    closedTs: Date.parse('2026-12-16T12:05:00Z'),
    posts: [
      post(
        'u/craft_hoarder',
        'Dec 8, 2026 · 4:33 PM',
        Date.parse('2026-12-08T16:33:00Z'),
        'question',
        'Loot ESP is on the Apex card next to Weapon ESP. Public text does not say mats, bins, or death boxes. What should I realistically expect from the name alone?',
      ),
      post(
        'u/products_first',
        'Dec 9, 2026 · 9:17 AM',
        Date.parse('2026-12-09T09:17:00Z'),
        'answer',
        'Expect only what the listing states: a feature called Loot ESP on the same product as the combat ESP names. The loot guide discusses how it differs from Weapon ESP in catalog language. No mat types are documented on-site.',
      ),
      post(
        'u/craft_hoarder',
        'Dec 9, 2026 · 5:48 PM',
        Date.parse('2026-12-09T17:48:00Z'),
        'opinion',
        'So manage expectations — name is a category, not a loot table. Still useful for comparing sellers.',
      ),
      post(
        'u/rat_king_00',
        'Dec 10, 2026 · 2:12 AM',
        Date.parse('2026-12-10T02:12:00Z'),
        'opinion',
        'Loot ESP vs Weapon ESP argument again… both listed, both on one SKU, move on. Grinders want loot, fighters want guns, listing gives both labels.',
      ),
    ],
  },
  {
    slug: 'apex-legends-no-recoil',
    title: 'No Recoil on the same card as Aimbot — bundle or pick-one?',
    footerTag: 'No Recoil',
    categoryTone: 'orange',
    closedLabel: 'Dec 15, 2026',
    closedTs: Date.parse('2026-12-15T11:50:00Z'),
    posts: [
      post(
        'u/beam_control',
        'Dec 7, 2026 · 6:21 PM',
        Date.parse('2026-12-07T18:21:00Z'),
        'question',
        'Aimbot and No Recoil are two separate lines on the Apex product. Are buyers meant to use both or choose one? Checkout does not clarify on this site.',
      ),
      post(
        'u/checkout_picker',
        'Dec 8, 2026 · 8:02 AM',
        Date.parse('2026-12-08T08:02:00Z'),
        'answer',
        'Checkout picker is per product (Apex Legends Cheats as a whole), not per feature line. The listing names both Aimbot and No Recoil inside that single product section. Recoil guide walks the naming; it does not say mutual exclusivity.',
      ),
      post(
        'u/beam_control',
        'Dec 8, 2026 · 3:19 PM',
        Date.parse('2026-12-08T15:19:00Z'),
        'opinion',
        'That matches what I hoped — one license, multiple toggles if their menu supports it. Still on me to read Windows 10/11 notes.',
      ),
      post(
        'u/aim_goblin',
        'Dec 9, 2026 · 10:55 PM',
        Date.parse('2026-12-09T22:55:00Z'),
        'opinion',
        'People act like recoil help and aim assist are the same thing. Listing keeps them separate for a reason. I would want recoil even if I never touch aimbot.',
      ),
      post(
        'u/purist_11',
        'Dec 10, 2026 · 1:40 PM',
        Date.parse('2026-12-10T13:40:00Z'),
        'opinion',
        'Personally I think splitting names is honest. Hate when sites hide recoil inside “legit mode.” Here it is right there next to Aimbot.',
      ),
    ],
  },
];

const bySlug = new Map(threads.map((t) => [t.slug, t]));

export function getForumThreadContent(slug: string): ApexForumThreadDetail | undefined {
  return bySlug.get(slug);
}

export function getAllForumThreadContent(): ApexForumThreadDetail[] {
  return threads;
}
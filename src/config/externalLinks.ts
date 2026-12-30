/** Curated outbound links (game publishers, platform stores, OS docs). */
export interface SiteExternalLink {
  href: string;
  label: string;
  ariaLabel: string;
}

export const EXTERNAL_LINKS_SECTION_TITLE = 'Official references';

export const siteExternalReferenceLinks: SiteExternalLink[] = [
  {
    href: 'https://www.ea.com/games/apex-legends',
    label: 'Apex Legends (EA)',
    ariaLabel: 'EA official Apex Legends game page (opens in a new tab)',
  },
  {
    href: 'https://store.steampowered.com/app/1172470/Apex_Legends/',
    label: 'Apex Legends on Steam',
    ariaLabel: 'Apex Legends on Steam store (opens in a new tab)',
  },
  {
    href: 'https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements',
    label: 'Windows 11 requirements',
    ariaLabel: 'Microsoft Windows 11 system requirements (opens in a new tab)',
  },
  {
    href: 'https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/quick-start/enable-hyper-v',
    label: 'Enable Hyper-V',
    ariaLabel: 'Microsoft guide to enable Hyper-V on Windows (opens in a new tab)',
  },
];

/** Optional social/profile URLs merged into Organization `sameAs` when env is empty. */
export const siteSocialProfileUrls: readonly string[] = [];
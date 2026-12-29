import type { IconName } from '../components/icons/types';
import { heroStatusPills } from './sectionIcons';

export const homeHeroCopy = {
  eyebrow: 'Counter-Strike 2',
  title: 'CS2 Hacks',
  subtitle:
    'Buy CS2 FACEIT Cheats with aimbot, player ESP and stream-proof visuals—30-day or lifetime access on Windows 10 and 11. Shop Cloud DMA, Skin Changer, HWID Spoofer and Game Accounts from one catalog with secure checkout.',
  ctaPrimary: 'View products',
  productsHref: '/products/',
  ctaCheckout: 'Buy now',
} as const;

export const homeHeroMetrics: { label: string; strong: string; icon: IconName }[] = [
  { strong: 'Steam', label: 'PC client', icon: 'reqSteam' },
  { strong: 'Windows', label: '10 & 11 64-bit', icon: 'reqWindows' },
  { strong: 'Visuals', label: 'Overlay ESP', icon: 'featureMinimap' },
  { strong: 'Configs', label: 'Save & load', icon: 'toolkitProfiles' },
];

const homeCompatPills: { label: string; icon: IconName }[] = [
  { label: 'CS2 on PC', icon: 'heroStatStream' },
  { label: 'FACEIT build', icon: 'rankedSafe' },
  { label: 'Stream proof', icon: 'streamProof' },
  { label: 'Bone ESP', icon: 'boneSelect' },
  { label: 'Soft aim', icon: 'softAim' },
  { label: 'Auto updates', icon: 'autoUpdates' },
  { label: 'Cloud DMA', icon: 'dmaHardware' },
  { label: 'Skin Changer', icon: 'compareSkinChanger' },
];

export const homeHeroMarqueePills = [...heroStatusPills.slice(0, 8), ...homeCompatPills];
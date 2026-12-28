import type { IconName } from '../components/icons/types';
import { heroStatusPills } from './sectionIcons';

export const homeHeroCopy = {
  eyebrow: 'Counter-Strike 2',
  titleLine1: 'CS Hacks',
  titleLine2: 'CS2 Cheats',
  subtitle:
    'CS2 cheats built around the FACEIT product—aimbot controls, player ESP, radar overlay, stream-proof visuals and misc hotkeys on Windows, with Cloud DMA, Skin Changer and utilities in the same catalog.',
  ctaPrimary: 'View products',
  productsHref: '/products/',
} as const;

export const homeHeroMetrics: { label: string; strong: string; icon: IconName }[] = [
  { strong: 'Steam', label: 'PC client', icon: 'reqSteam' },
  { strong: 'Windows', label: '10 & 11 64-bit', icon: 'reqWindows' },
  { strong: 'Radar', label: 'Overlay ESP', icon: 'featureRadar' },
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
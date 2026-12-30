/** Distinct visible anchor text for repeated destinations (SEO / accessibility). */

export const productSectionAnchors = {
  apexCheats: 'Apex Legends Cheats section',
  cloudDma: 'Cloud DMA section',
  gameAccounts: 'Game Accounts section',
  hwidSpoofer: 'HWID Spoofer section',
  productsHub: 'Full products directory',
  checkoutPicker: 'Checkout product picker',
} as const;

export const productCheckoutAnchors = {
  apexMain: 'Checkout for Apex Legends Cheats',
  cloudDma: 'Checkout for Cloud DMA',
  ugc: 'Checkout for Game Accounts',
  hwidSpoofer: 'Checkout for HWID Spoofer',
  skinChanger: 'Continue to Skin Changer listing',
} as const;

export const productCatalogAnchors = {
  apexMain: 'Scroll to Apex Legends Cheats',
  cloudDma: 'Scroll to Cloud DMA',
  ugc: 'Scroll to Game Accounts',
  hwidSpoofer: 'Scroll to HWID Spoofer',
  skinChanger: 'Open Skin Changer on checkout picker',
} as const;

export function blogGuideAnchor(featureName: string): string {
  return `${featureName} guide`;
}
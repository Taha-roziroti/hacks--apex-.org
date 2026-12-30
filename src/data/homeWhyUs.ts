export const homeWhyUs = {
  eyebrow: 'Why us',
  title: 'Apex-only rebuild in progress',
  subtitle:
    'Non-Apex games were removed from this project. Placeholder pages keep navigation working until Apex Legends product copy and assets ship.',
  usLabel: 'Apex Hacks',
  otherLabel: 'Mixed-game catalogs',
  rows: [
    {
      title: 'Apex-focused routes',
      desc: 'Product, blog, forum, and FAQ paths now reference Apex Legends placeholders only.',
    },
    {
      title: 'Clean asset baseline',
      desc: 'Counter-Strike screenshots and map art were deleted; `/images/apex/placeholder.svg` is used until new media arrives.',
    },
    {
      title: 'Structured support',
      desc: 'FAQ, Support, and forum threads link to the same placeholder catalog so visitors are not sent to removed pages.',
    },
  ],
  metrics: [
    {
      value: '1',
      title: 'Placeholder SKU',
      desc: 'Main Apex listing at /apex-cheats/ while details are written.',
    },
    {
      value: '24/7',
      title: 'Support hub',
      desc: 'Self-service FAQ and Support pages remain available.',
    },
    {
      value: '0',
      title: 'Non-Apex pages',
      desc: 'CS2 and utility listings were removed from content and images.',
    },
  ],
} as const;
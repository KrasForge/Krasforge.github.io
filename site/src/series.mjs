// The reading order of the series. astro.config.mjs builds Starlight's sidebar
// (which drives previous/next links) from this list, and the home page builds
// its research index and section filters from it.

export const seriesGroups = [
  {
    key: 'delivery',
    label: 'Delivery and collection',
    items: [
      ['01-clickfix-clipboard-manipulation', 'ClickFix clipboard lure'],
      ['02-vsix-editor-execution', 'Malicious VSIX'],
      ['03-acorn-deobfuscation', 'Static deobfuscation'],
      ['04-credential-wallet-collection', 'Credential and wallet collection'],
      ['05-screen-capture-analysis', 'Screen capture']
    ]
  },
  {
    key: 'infrastructure',
    label: 'Infrastructure and operations',
    items: [
      ['06-gitlab-dead-drop-infrastructure', 'GitLab dead drop'],
      ['07-developer-target-harvesting', 'Developer targeting'],
      ['08-administration-platform', 'Administration platform'],
      ['09-echoes-lineage-image-provenance', 'ECHOES lineage']
    ]
  },
  {
    key: 'defense',
    label: 'Synthesis and defense',
    items: [
      ['10-investigation-connections', 'Investigation connections'],
      ['11-detection-engineering', 'Detection engineering'],
      ['12-framework-and-collection-boundary', 'Framework boundary'],
      ['13-scanner-registry-benchmark', 'Registry benchmark'],
      ['14-scanner-recovery-and-bypasses', 'Recovery and bypasses']
    ]
  },
  {
    key: 'attribution',
    label: 'Personas, control and attribution',
    items: [
      ['15-persona-farm', 'Persona farm'],
      ['16-control-layer-after-october', 'Control layer after October'],
      ['17-two-operations-one-ecosystem', 'Two operations, one ecosystem']
    ]
  },
  {
    key: 'polinrider',
    label: 'PolinRider',
    items: [
      ['18-polinrider-following-a-developer', 'Following a developer'],
      ['19-polinrider-ethereum-address-book', 'Ethereum as an address book'],
      ['20-polinrider-wallets-and-hosts', 'Resolver wallets and hosts'],
      ['21-polinrider-repository-spread', 'Repository spread'],
      ['22-polinrider-counting-repositories', 'Counting the repositories'],
      ['23-polinrider-detection', 'Detection'],
      ['24-polinrider-money', 'Following the money']
    ]
  }
];

/** Section that an article slug (e.g. "07-developer-target-harvesting") belongs to. */
export const groupForSlug = (slug) => seriesGroups.find((group) => group.items.some(([s]) => s === slug));

/** Pages listed in the header navigation, in order. `match` is a docs entry id prefix. */
export const headerNav = [
  { label: 'Research', href: '/', match: ['index', 'articles/'] },
  { label: 'Indicators', href: '/indicators/', match: ['indicators'] },
  { label: 'Artifacts', href: '/artifacts/', match: ['artifacts'] },
  { label: 'Materials', href: '/research-materials/', match: ['research-materials'] },
  { label: 'About', href: '/about/', match: ['about'] }
];

export const githubUrl = 'https://github.com/KrasForge/UNK_DeadDrop';

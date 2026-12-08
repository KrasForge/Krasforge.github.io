import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { seriesGroups } from './src/series.mjs';

const repository = process.env.GITHUB_REPOSITORY ?? '';
const [repositoryOwner, repositoryNamePart] = repository.split('/');
const owner = repositoryOwner || 'example';
const repositoryName = repositoryNamePart || 'UNK_DeadDrop';
const isRootPagesRepository = repositoryName.toLowerCase() === `${owner}.github.io`.toLowerCase();
const site = process.env.SITE_URL ?? `https://${owner}.github.io`;
const base = process.env.BASE_PATH ?? (isRootPagesRepository ? '/' : `/${repositoryName}`);

// GoatCounter page-view counting (no cookies, no personal data) at
// ilja-krasnjanski.goatcounter.com. GOATCOUNTER_CODE overrides the site code;
// set it to "off" to build without the counter (e.g. for local previews).
const goatcounterSetting = process.env.GOATCOUNTER_CODE || 'ilja-krasnjanski';
const goatcounterCode = goatcounterSetting === 'off' ? '' : goatcounterSetting;
// Quaesitor design system typefaces: Newsreader (reading and display),
// Geist (interface) and Geist Mono (evidence, labels, dates).
const fontHead = [
  { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
  { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
  {
    tag: 'link',
    attrs: {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=Geist:wght@400..700&family=Geist+Mono:wght@400..600&display=swap'
    }
  },
  { tag: 'meta', attrs: { name: 'theme-color', content: '#0f1318' } },
  { tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base === '/' ? '' : base}/brand/quaesitor-mark-180.png` } }
];

const analyticsHead = goatcounterCode
  ? [{
      tag: 'script',
      attrs: { 'data-goatcounter': `https://${goatcounterCode}.goatcounter.com/count`, async: true, src: 'https://gc.zgo.at/count.js' },
    }]
  : [];

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'UNK_DeadDrop',
      description: 'A technical investigation of developer-targeted phishing, collection tooling, infrastructure, and detection engineering.',
      favicon: 'brand/quaesitor-mark-32.png',
      head: [...fontHead, ...analyticsHead],
      customCss: ['./src/styles/quaesitor-tokens.css', './src/styles/custom.css'],
      // Code and artifact listings stay dark in both themes, as the design system specifies.
      expressiveCode: {
        themes: ['github-dark-default'],
        useStarlightUiThemeColors: false,
        styleOverrides: {
          borderRadius: '6px',
          borderColor: 'var(--q-code-border)',
          codeBackground: 'var(--surface-code)',
          codeFontFamily: 'var(--font-mono)',
          codeFontSize: '14px',
          codeLineHeight: '1.6',
          uiFontFamily: 'var(--font-sans)',
          frames: {
            editorTabBarBackground: 'var(--ink-900)',
            editorActiveTabBackground: 'var(--surface-code)',
            editorActiveTabIndicatorTopColor: 'var(--signal-400)',
            editorActiveTabIndicatorBottomColor: 'transparent',
            editorTabBarBorderBottomColor: 'var(--q-code-border)',
            terminalTitlebarBackground: 'var(--ink-900)',
            terminalBackground: 'var(--surface-code)',
            terminalTitlebarBorderBottomColor: 'var(--q-code-border)',
            frameBoxShadowCssValue: 'none',
            inlineButtonBackground: 'var(--ink-700)',
            inlineButtonForeground: 'var(--bone-100)',
            tooltipSuccessBackground: 'var(--signal-600)'
          }
        }
      },
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      lastUpdated: true,
      components: {
        Header: './src/components/Header.astro',
        PageFrame: './src/components/PageFrame.astro',
        TwoColumnContent: './src/components/TwoColumnContent.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Hero: './src/components/Hero.astro',
        Footer: './src/components/Footer.astro'
      },
      credits: false,
      sidebar: [
        { label: 'Series overview', link: '/' },
        ...seriesGroups.map((group) => ({
          label: group.label,
          items: group.items.map(([slug, label]) => ({ label: `${Number(slug.slice(0, 2))}. ${label}`, link: `/articles/${slug}/` }))
        })),
        {
          label: 'Reference',
          items: [
            { label: 'Historical indicators', link: '/indicators/' },
            { label: 'Sample and repository artifacts', link: '/artifacts/' },
            { label: 'Research materials', link: '/research-materials/' },
            { label: 'Companion detections and static scanner', link: 'https://github.com/KrasForge/unk-scanner' },
            { label: 'About the author', link: '/about/' }
          ]
        }
      ]
    })
  ]
});

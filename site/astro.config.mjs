import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The personal site is served from the root of krasforge.github.io. Blogs live
// in their own folders; the UNK_DeadDrop series keeps its original /UNK_DeadDrop/
// addresses. SITE_URL and BASE_PATH override both for previews elsewhere.
const site = process.env.SITE_URL ?? 'https://krasforge.github.io';
const base = process.env.BASE_PATH ?? '/';

// GoatCounter page-view counting (no cookies, no personal data) at
// ilja-krasnjanski.goatcounter.com. GOATCOUNTER_CODE overrides the site code;
// set it to "off" to build without the counter (e.g. for local previews).
const goatcounterSetting = process.env.GOATCOUNTER_CODE || 'ilja-krasnjanski';
const goatcounterCode = goatcounterSetting === 'off' ? '' : goatcounterSetting;
// Theme colour for browser chrome; the typefaces are self-hosted (see quaesitor-tokens.css).
const themeHead = [{ tag: 'meta', attrs: { name: 'theme-color', content: '#0f1318' } }];

const analyticsHead = goatcounterCode
  ? [{
      tag: 'script',
      attrs: { 'data-goatcounter': `https://${goatcounterCode}.goatcounter.com/count`, async: true, src: 'https://gc.zgo.at/count.js' },
    }]
  : [];

export default defineConfig({
  site,
  base,
  // The author page moved from the series to the site root.
  // The blog home is the series' landing page; /UNK_DeadDrop/ was the old overview.
  redirects: { '/UNK_DeadDrop': '/blog/', '/UNK_DeadDrop/about': '/about/' },
  integrations: [
    starlight({
      title: 'Ilja Krasnjanski',
      description: 'Ilja Krasnjanski, Berlin: systems and security research, from static analysis and detection engineering to microkernels and audio hardware.',
      favicon: 'favicon.svg',
      head: [...themeHead, ...analyticsHead],
      customCss: [
        '@fontsource-variable/newsreader/opsz.css',
        '@fontsource-variable/newsreader/opsz-italic.css',
        '@fontsource-variable/geist/wght.css',
        '@fontsource-variable/geist-mono/wght.css',
        './src/styles/quaesitor-tokens.css',
        './src/styles/custom.css'
      ],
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
      // Keeps each blog's sidebar and previous/next links to that blog.
      routeMiddleware: './src/routeData.ts',
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
      lastUpdated: true,
      components: {
        Header: './src/components/Header.astro',
        PageFrame: './src/components/PageFrame.astro',
        TwoColumnContent: './src/components/TwoColumnContent.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        PageTitle: './src/components/PageTitle.astro',
        Hero: './src/components/Hero.astro',
        Footer: './src/components/Footer.astro',
        LastUpdated: './src/components/LastUpdated.astro',
        ThemeProvider: './src/components/ThemeProvider.astro'
      },
      credits: false,
      // One top-level group per blog. src/routeData.ts shows a blog's pages only
      // the entries of its own group.
      sidebar: [
        {
          label: 'UNK_DeadDrop',
          items: [
            { label: 'All articles', link: '/blog/' },
            {
              label: 'Delivery and collection',
              items: [
                { label: '1. ClickFix clipboard lure', link: '/UNK_DeadDrop/articles/01-clickfix-clipboard-manipulation/' },
                { label: '2. Malicious VSIX', link: '/UNK_DeadDrop/articles/02-vsix-editor-execution/' },
                { label: '3. Static deobfuscation', link: '/UNK_DeadDrop/articles/03-acorn-deobfuscation/' },
                { label: '4. Credential and wallet collection', link: '/UNK_DeadDrop/articles/04-credential-wallet-collection/' },
                { label: '5. Screen capture', link: '/UNK_DeadDrop/articles/05-screen-capture-analysis/' }
              ]
            },
            {
              label: 'Infrastructure and operations',
              items: [
                { label: '6. GitLab dead drop', link: '/UNK_DeadDrop/articles/06-gitlab-dead-drop-infrastructure/' },
                { label: '7. Developer targeting', link: '/UNK_DeadDrop/articles/07-developer-target-harvesting/' },
                { label: '8. Administration platform', link: '/UNK_DeadDrop/articles/08-administration-platform/' },
                { label: '9. ECHOES lineage', link: '/UNK_DeadDrop/articles/09-echoes-lineage-image-provenance/' }
              ]
            },
            {
              label: 'Synthesis and defense',
              items: [
                { label: '10. Investigation connections', link: '/UNK_DeadDrop/articles/10-investigation-connections/' },
                { label: '11. Detection engineering', link: '/UNK_DeadDrop/articles/11-detection-engineering/' },
                { label: '12. Framework boundary', link: '/UNK_DeadDrop/articles/12-framework-and-collection-boundary/' },
                { label: '13. Registry benchmark', link: '/UNK_DeadDrop/articles/13-scanner-registry-benchmark/' },
                { label: '14. Recovery and bypasses', link: '/UNK_DeadDrop/articles/14-scanner-recovery-and-bypasses/' }
              ]
            },
            {
              label: 'Personas, control and attribution',
              items: [
                { label: '15. Persona farm', link: '/UNK_DeadDrop/articles/15-persona-farm/' },
                { label: '16. Control layer after October', link: '/UNK_DeadDrop/articles/16-control-layer-after-october/' },
                { label: '17. Two operations, one ecosystem', link: '/UNK_DeadDrop/articles/17-two-operations-one-ecosystem/' }
              ]
            },
            {
              label: 'PolinRider',
              items: [
                { label: '18. Following a developer', link: '/UNK_DeadDrop/articles/18-polinrider-following-a-developer/' },
                { label: '19. Ethereum as an address book', link: '/UNK_DeadDrop/articles/19-polinrider-ethereum-address-book/' },
                { label: '20. Resolver wallets and hosts', link: '/UNK_DeadDrop/articles/20-polinrider-wallets-and-hosts/' },
                { label: '21. Repository spread', link: '/UNK_DeadDrop/articles/21-polinrider-repository-spread/' },
                { label: '22. Counting the repositories', link: '/UNK_DeadDrop/articles/22-polinrider-counting-repositories/' },
                { label: '23. Detection', link: '/UNK_DeadDrop/articles/23-polinrider-detection/' },
                { label: '24. Following the money', link: '/UNK_DeadDrop/articles/24-polinrider-money/' }
              ]
            },
            {
              label: 'Reference',
              items: [
                { label: 'Historical indicators', link: '/UNK_DeadDrop/indicators/' },
                { label: 'Sample and repository artifacts', link: '/UNK_DeadDrop/artifacts/' },
                { label: 'Research materials', link: '/UNK_DeadDrop/research-materials/' },
                { label: 'Companion detections and static scanner', link: 'https://github.com/KrasForge/unk-scanner' }
              ]
            }
          ]
        }
      ]
    })
  ]
});

import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
  integrations: [
    starlight({
      title: 'UNK_DeadDrop',
      description: 'A technical investigation of developer-targeted phishing, collection tooling, infrastructure, and detection engineering.',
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
        LastUpdated: './src/components/LastUpdated.astro'
      },
      credits: false,
      sidebar: [
        { label: 'Series overview', link: '/' },
        {
          label: 'Delivery and collection',
          items: [
            { label: '1. ClickFix clipboard lure', link: '/articles/01-clickfix-clipboard-manipulation/' },
            { label: '2. Malicious VSIX', link: '/articles/02-vsix-editor-execution/' },
            { label: '3. Static deobfuscation', link: '/articles/03-acorn-deobfuscation/' },
            { label: '4. Credential and wallet collection', link: '/articles/04-credential-wallet-collection/' },
            { label: '5. Screen capture', link: '/articles/05-screen-capture-analysis/' }
          ]
        },
        {
          label: 'Infrastructure and operations',
          items: [
            { label: '6. GitLab dead drop', link: '/articles/06-gitlab-dead-drop-infrastructure/' },
            { label: '7. Developer targeting', link: '/articles/07-developer-target-harvesting/' },
            { label: '8. Administration platform', link: '/articles/08-administration-platform/' },
            { label: '9. ECHOES lineage', link: '/articles/09-echoes-lineage-image-provenance/' }
          ]
        },
        {
          label: 'Synthesis and defense',
          items: [
            { label: '10. Investigation connections', link: '/articles/10-investigation-connections/' },
            { label: '11. Detection engineering', link: '/articles/11-detection-engineering/' },
            { label: '12. Framework boundary', link: '/articles/12-framework-and-collection-boundary/' },
            { label: '13. Registry benchmark', link: '/articles/13-scanner-registry-benchmark/' },
            { label: '14. Recovery and bypasses', link: '/articles/14-scanner-recovery-and-bypasses/' }
          ]
        },
        {
          label: 'Personas, control and attribution',
          items: [
            { label: '15. Persona farm', link: '/articles/15-persona-farm/' },
            { label: '16. Control layer after October', link: '/articles/16-control-layer-after-october/' },
            { label: '17. Two operations, one ecosystem', link: '/articles/17-two-operations-one-ecosystem/' }
          ]
        },
        {
          label: 'PolinRider',
          items: [
            { label: '18. Following a developer', link: '/articles/18-polinrider-following-a-developer/' },
            { label: '19. Ethereum as an address book', link: '/articles/19-polinrider-ethereum-address-book/' },
            { label: '20. Resolver wallets and hosts', link: '/articles/20-polinrider-wallets-and-hosts/' },
            { label: '21. Repository spread', link: '/articles/21-polinrider-repository-spread/' },
            { label: '22. Counting the repositories', link: '/articles/22-polinrider-counting-repositories/' },
            { label: '23. Detection', link: '/articles/23-polinrider-detection/' },
            { label: '24. Following the money', link: '/articles/24-polinrider-money/' }
          ]
        },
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

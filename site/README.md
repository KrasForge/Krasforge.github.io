# UNK_DeadDrop website

Astro + Starlight site for the fourteen-part technical series. The editable article sources remain in `deliverables/blog-series/`; the site generates its article collection from them before every local or CI build.

## Local preview

```sh
cd site
npm install
npm run dev
```

## Production build

```sh
cd site
npm ci
npm run build
```

The build is written to `site/dist/`. Set `SITE_URL` and `BASE_PATH` to preview a specific deployment URL. In GitHub Actions, the Astro configuration derives both from `GITHUB_REPOSITORY`.

## GitHub Pages

The repository workflow builds from `site/` and deploys through GitHub Pages. In the repository settings, choose **GitHub Actions** as the Pages source. The workflow responds to pushes on `master` and `main`, and can also be started manually.

For a custom domain, set `SITE_URL` and `BASE_PATH` in the workflow environment and add the domain through the repository's Pages settings.

## Design

The site uses the Quaesitor design system: ink and bone surfaces with a single signal-green accent, Newsreader for reading, Geist for interface text and Geist Mono for evidence, labels and dates. The typefaces are self-hosted from the `@fontsource-variable` packages, so pages make no font requests to third parties. The tokens are in `src/styles/quaesitor-tokens.css` and their application to Starlight is in `src/styles/custom.css`. Starlight's light theme uses the design system's paper scope.

The layout comes from component overrides in `src/components/`: the header, the page frame (series sidebar and site footer), a contents rail beside articles, the report-style page title, the home hero (`Hero.astro`), and the page footer with publication dates and previous/next links. The sidebar in `astro.config.mjs` and the article list in `content/index.md` remain the hand-written sources for the series order.

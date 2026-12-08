# Site

Astro + Starlight source for Ilja Krasnjanski's blog at `https://krasforge.github.io/`. The root is the blog home page (`content/blog.md`), which lists every series; the personal page with papers, tools and contact details is at `/about/` (`content/about.md`). The UNK_DeadDrop series lives under `/UNK_DeadDrop/`, the addresses it was first published at, with its overview in `content/index.md`. The editable article sources remain in `deliverables/blog-series/`; the site generates its article collection from them before every local or CI build.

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

The build is written to `site/dist/` for the site root. Set `SITE_URL` and `BASE_PATH` to preview a different deployment URL.

## Publishing

The site is published from the `KrasForge/KrasForge.github.io` repository, whose workflow builds it from this repository's `main` branch. This repository's workflow (`.github/workflows/site-build.yml`) checks the build and asks that repository to redeploy. The one-time switch-over steps, the workflow template and how to add another blog are in [`deploy/krasforge.github.io/`](deploy/krasforge.github.io/README.md).

## Design

The site uses the Quaesitor design system: ink and bone surfaces with a single signal-green accent, Newsreader for reading, Geist for interface text and Geist Mono for evidence, labels and dates. The typefaces are self-hosted from the `@fontsource-variable` packages, so pages make no font requests to third parties. The tokens are in `src/styles/quaesitor-tokens.css` and their application to Starlight is in `src/styles/custom.css`. Starlight's light theme uses the design system's paper scope.

The layout comes from component overrides in `src/components/`: the header, the page frame (series sidebar and site footer), a contents rail beside articles, the report-style page title, the home hero (`Hero.astro`), and the page footer with publication dates and previous/next links. The sidebar in `astro.config.mjs` and the article list in `content/index.md` remain the hand-written sources for the series order.

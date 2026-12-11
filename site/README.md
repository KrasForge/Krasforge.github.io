# Site

Astro + Starlight source for Ilja Krasnjanski's site at `https://krasforge.github.io/`. The root is the personal homepage (`content/home.md`) with projects, writing, papers, tools and contact; the blog home is at `/blog/` (`content/blog.md`), which lists every series grouped as in the sidebar; `/about/` (`content/about.md`) holds the background and the analytics notice. The UNK_DeadDrop series lives under `/UNK_DeadDrop/`, the addresses it was first published at, with its overview in `content/index.md`. The editable article sources remain in `deliverables/blog-series/`; the site generates its article collection from them before every local or CI build.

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

GitHub serves `https://krasforge.github.io/` only from a repository named `KrasForge.github.io`, so this repository carries that name. `.github/workflows/deploy-pages.yml` builds the site on every push to `main` and deploys it to GitHub Pages (Settings → Pages → Source: GitHub Actions). Pull requests only check the build, and the deploy job is skipped if the repository has any other name.

## Adding another blog

1. Put its pages in `src/content/docs/<Folder>/`: an `index.md` overview (with a `hero` and `template: splash`, like `content/index.md`) and articles in `articles/NN-slug.md`. Give each file a `slug:` with the folder's exact capitalisation, because Starlight lowercases folder names otherwise.
2. Add one top-level group for it to `sidebar` in `astro.config.mjs`, with `{ label: 'Series overview', link: '/<Folder>/' }` as its first entry. `src/routeData.ts` then shows only that group on the blog's pages and keeps previous/next links inside the blog.
3. Add a section for it to `content/blog.md` (a heading, a short description and a `<!-- series-list: <Folder> -->` marker for its article list; see `scripts/sync-content.mjs`), and an entry under *Writing* in `content/about.md`.

## Design

The site uses the Quaesitor design system: ink and bone surfaces with a single signal-green accent, Newsreader for reading, Geist for interface text and Geist Mono for evidence, labels and dates. The typefaces are self-hosted from the `@fontsource-variable` packages, so pages make no font requests to third parties. The tokens are in `src/styles/quaesitor-tokens.css` and their application to Starlight is in `src/styles/custom.css`. Starlight's light theme uses the design system's paper scope.

The layout comes from component overrides in `src/components/`: the header, the page frame (series sidebar and site footer), a contents rail beside articles, the report-style page title, the home hero (`Hero.astro`), and the page footer with publication dates and previous/next links. The sidebar in `astro.config.mjs` and the article list in `content/index.md` remain the hand-written sources for the series order.

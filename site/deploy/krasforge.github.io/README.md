# Publishing at krasforge.github.io

The site is Ilja Krasnjanski's blog. Its root is the blog home page
(`content/blog.md`), the personal page is at `/about/` (`content/about.md`), and
each series lives in its own folder. The
UNK_DeadDrop series stays at `/UNK_DeadDrop/`, the addresses it was first
published at, so the preprint, Zenodo records, canonical links and shared links
keep working. `/UNK_DeadDrop/about/` redirects to `/about/`.

GitHub serves `krasforge.github.io/` only from a repository named
`KrasForge.github.io`. That repository holds just the deploy workflow; the source
stays here.

## Switching over (one time)

Do these in order. The live series stays up throughout.

1. Create a **public** repository named `KrasForge.github.io` under KrasForge.
2. Add `deploy.yml` from this folder to it as `.github/workflows/deploy.yml`.
3. In that repository: Settings → Pages → Source: **GitHub Actions**.
4. Merge this branch into `main` of KrasForge/UNK_DeadDrop. From then on this
   repository no longer deploys Pages itself; its last deployment stays live.
5. In KrasForge.github.io: Actions → *Deploy krasforge.github.io* → Run workflow.
   When it finishes, `https://krasforge.github.io/` shows the personal site.
   `/UNK_DeadDrop/` is still served by this repository's old deployment, because
   a project site takes precedence over the same path on the user site.
6. In KrasForge/UNK_DeadDrop: Settings → Pages → **Unpublish site**. The
   `/UNK_DeadDrop/` addresses are then served by the new site, unchanged.

Optional: to redeploy as soon as `main` changes here rather than on the daily
schedule, create a fine-grained token with *Contents: read and write* on
KrasForge.github.io and save it in this repository as the Actions secret
`SITE_DISPATCH_TOKEN`.

## Adding another blog

1. Put its pages in `src/content/docs/<Folder>/`: an `index.md` overview (with a
   `hero` and `template: splash`, like `content/index.md`) and articles in
   `articles/NN-slug.md`. Give each file a `slug:` with the folder's exact
   capitalisation, because Starlight lowercases folder names otherwise.
2. Add one top-level group for it to `sidebar` in `astro.config.mjs`, with
   `{ label: 'Series overview', link: '/<Folder>/' }` as its first entry.
   `src/routeData.ts` then shows the blog's pages only that group, and keeps
   previous/next links inside the blog.
3. Add a section for it to `content/blog.md` (a heading, a short description and
   a `<!-- series-list: <Folder> -->` marker for its article list; see
   `scripts/sync-content.mjs`), and an entry under *Writing* in `content/about.md`.

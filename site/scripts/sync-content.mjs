import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const siteRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const workspaceRoot = resolve(siteRoot, '..');
const seriesRoot = resolve(workspaceRoot, 'deliverables/blog-series');
const companionRoot = resolve(workspaceRoot, 'deliverables/unk-deaddrop-companion');
// The site root is the author's personal site. Each blog lives under its own
// folder; the UNK_DeadDrop series keeps the /UNK_DeadDrop/ addresses it was
// first published at, so existing links, DOIs and canonical URLs still resolve.
const seriesFolder = 'UNK_DeadDrop';
const siteDocsRoot = resolve(siteRoot, 'src/content/docs');
const docsRoot = resolve(siteDocsRoot, seriesFolder);
const contentRoot = resolve(siteRoot, 'content');
const generatedRoot = resolve(docsRoot, 'articles');
const publicRoot = resolve(siteRoot, 'public', seriesFolder);
// Keep in step with astro.config.mjs: the site is built for the root of
// krasforge.github.io unless BASE_PATH says otherwise.
const configuredBase = process.env.BASE_PATH ?? '/';
const basePrefix = configuredBase === '/' ? '' : configuredBase.replace(/\/$/, '');
const seriesPrefix = `${basePrefix}/${seriesFolder}`;

// Link-preview image tags for a card drawn by scripts/build_og.py into public/og/.
const siteUrl = process.env.SITE_URL ?? 'https://krasforge.github.io';
const previewHead = (image, alt) => {
  const url = `${siteUrl}${seriesPrefix}/og/${image}`;
  const tags = [['property', 'og:image', url], ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', alt], ['name', 'twitter:image', url]];
  return `head:\n${tags.map(([attr, name, value]) =>
    `  - tag: meta\n    attrs:\n      ${attr}: ${name}\n      content: ${JSON.stringify(value)}\n`).join('')}`;
};

const sourceFiles = (await readdir(seriesRoot))
  .filter((name) => /^\d{2}-.*\.md$/.test(name))
  .sort();

const fillPaths = (text) => text.replaceAll('__SERIES_PATH__', seriesPrefix).replaceAll('__BASE_PATH__', basePrefix);

await mkdir(docsRoot, { recursive: true });
// The blog home (/blog/) carries a `<!-- series-list: Folder -->` marker per
// series, filled from that series' hand-written list ("Read the investigation").
const seriesOverview = await readFile(resolve(contentRoot, 'index.md'), 'utf8');
const seriesList = (() => {
  const start = seriesOverview.indexOf('## Read the investigation');
  const end = seriesOverview.indexOf('\n## ', start + 1);
  if (start < 0) throw new Error('content/index.md has no "## Read the investigation" section');
  return seriesOverview.slice(seriesOverview.indexOf('\n', start) + 1, end < 0 ? undefined : end).trim();
})();
// The blog home groups the articles as the sidebar does (astro.config.mjs),
// with the titles of the hand-written list and each article's description as
// its subtitle.
const blogList = await (async () => {
  const titles = new Map();
  for (const m of seriesList.matchAll(/^\d+\. \[(.+)\]\(__SERIES_PATH__\/articles\/([^/)]+)\/\)$/gm)) titles.set(m[2], m[1]);
  const config = await readFile(new URL('../astro.config.mjs', import.meta.url), 'utf8');
  const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const sections = [];
  for (const group of config.matchAll(/label: '([^']+)',\s*items: \[((?:(?!items:)[\s\S])*?)\]/g)) {
    const slugs = [...group[2].matchAll(new RegExp(`/${seriesFolder}/articles/([^/']+)/`, 'g'))].map((m) => m[1]);
    if (!slugs.length) continue;
    const items = [];
    for (const slug of slugs) {
      const source = await readFile(resolve(seriesRoot, `${slug}.md`), 'utf8');
      const description = JSON.parse(source.match(/^description: (".*")$/m)[1]);
      if (!titles.has(slug)) throw new Error(`No title for ${slug} in the hand-written list`);
      items.push(`${Number(slug.slice(0, 2))}. [${titles.get(slug)}](__SERIES_PATH__/articles/${slug}/)\n   <span class="q-dek">${escape(description)}</span>`);
    }
    sections.push(`### ${group[1]}\n\n${items.join('\n')}`);
  }
  return sections.join('\n\n');
})();
const blogHome = (await readFile(resolve(contentRoot, 'blog.md'), 'utf8'))
  .replace(`<!-- series-list: ${seriesFolder} -->`, blogList);
// The site root is the author's personal homepage; the blog home is /blog/.
await writeFile(resolve(siteDocsRoot, 'index.md'), fillPaths(await readFile(resolve(contentRoot, 'home.md'), 'utf8')));
await mkdir(resolve(siteDocsRoot, 'blog'), { recursive: true });
await writeFile(resolve(siteDocsRoot, 'blog', 'index.md'), fillPaths(blogHome));
// The papers list.
await writeFile(resolve(siteDocsRoot, 'papers.md'), fillPaths(await readFile(resolve(contentRoot, 'papers.md'), 'utf8')));
// The author's personal page.
await writeFile(resolve(siteDocsRoot, 'about.md'), fillPaths(await readFile(resolve(contentRoot, 'about.md'), 'utf8')));
// Series pages under /UNK_DeadDrop/.
// Starlight lowercases folder names in URLs; an explicit slug keeps the
// original /UNK_DeadDrop/ capitalisation that published links use.
const seriesSlug = (path) => `slug: ${path ? `${seriesFolder}/${path}` : seriesFolder}\n`;
for (const page of ['index.md', 'research-materials.md']) {
  let template = fillPaths(await readFile(resolve(contentRoot, page), 'utf8'));
  template = template.replace(/^---\n/, `---\n${seriesSlug(page === 'index.md' ? '' : page.replace(/\.md$/, ''))}`);
  if (page === 'index.md') template = template.replace(/^---\n/, `---\n${previewHead('home.png', 'UNK_DeadDrop technical series')}`);
  await writeFile(resolve(docsRoot, page), template);
}

await rm(generatedRoot, { recursive: true, force: true });
await mkdir(generatedRoot, { recursive: true });

const yamlValue = (frontmatter, key) => {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*["']?(.*?)["']?\\s*$`, 'm'));
  return match?.[1] ?? '';
};

const rewriteLinks = (body) => body
  .replace(/\]\(assets\/([^\s)]+\.svg)\)/g, `](${seriesPrefix}/diagrams/$1)`)
  .replaceAll('](assets/', '](../assets/')
  .replaceAll('](../preprint/evidence/', '](../../evidence/')
  .replaceAll('](../preprint/UNK_DeadDrop-Preprint.pdf)', '](../../downloads/UNK_DeadDrop-Preprint.pdf)')
  .replaceAll('](../scanner-paper/UNK-Scanner-Paper.pdf)', '](../../downloads/UNK-Scanner-Paper.pdf)')
  .replaceAll('](historical-indicators.md)', '](../../indicators/)')
  .replaceAll('](artifact-reference.md)', '](../../artifacts/)')
  .replaceAll('](../public-repository/', '](../../companion/')
  .replaceAll('```yara', '```text')
  .replace(/\]\((\d{2}-[a-z0-9-]+)\.md\)/g, '](../$1/)')
  .replaceAll('](README.md)', `](${seriesPrefix}/)`);

for (const [index, fileName] of sourceFiles.entries()) {
  const source = await readFile(resolve(seriesRoot, fileName), 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`Missing frontmatter in ${fileName}`);

  const [, frontmatter, body] = match;
  const title = yamlValue(frontmatter, 'title');
  const description = yamlValue(frontmatter, 'description');
  const date = yamlValue(frontmatter, 'date');
  const published = yamlValue(frontmatter, 'published');
  const slug = fileName.replace(/\.md$/, '');
  const part = slug.slice(0, 2);
  const preview = previewHead(`${part}.png`, `Part ${Number(part)}: ${title}`);
  const output = `---\n${seriesSlug(`articles/${slug}`)}title: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nlastUpdated: ${date}\n${published ? `published: ${published}\n` : ''}sidebar:\n  order: ${index + 1}\n${preview}---\n\n${rewriteLinks(body)}`;
  await writeFile(resolve(generatedRoot, `${slug}.md`), output);
}

const copyFile = async (source, destination) => {
  await mkdir(dirname(destination), { recursive: true });
  await cp(source, destination);
};

await rm(resolve(publicRoot, 'assets'), { recursive: true, force: true });
await rm(resolve(publicRoot, 'evidence'), { recursive: true, force: true });
await rm(resolve(publicRoot, 'companion'), { recursive: true, force: true });
await rm(resolve(publicRoot, 'downloads'), { recursive: true, force: true });

await rm(resolve(docsRoot, 'assets'), { recursive: true, force: true });
await cp(resolve(seriesRoot, 'assets'), resolve(docsRoot, 'assets'), {
  recursive: true,
  filter: (source) => !source.endsWith('.md') && !source.endsWith('.json')
});
await mkdir(resolve(publicRoot, 'diagrams'), { recursive: true });
for (const name of await readdir(resolve(seriesRoot, 'assets'))) {
  if (name.endsWith('.svg')) await cp(resolve(seriesRoot, 'assets', name), resolve(publicRoot, 'diagrams', name));
}
await cp(resolve(workspaceRoot, 'deliverables/preprint/evidence'), resolve(publicRoot, 'evidence'), {
  recursive: true,
  filter: (source) => !source.endsWith('build.py')
});
await copyFile(
  resolve(workspaceRoot, 'deliverables/preprint/UNK_DeadDrop-Preprint.pdf'),
  resolve(publicRoot, 'downloads/UNK_DeadDrop-Preprint.pdf')
);
await copyFile(
  resolve(workspaceRoot, 'deliverables/scanner-paper/UNK-Scanner-Paper.pdf'),
  resolve(publicRoot, 'downloads/UNK-Scanner-Paper.pdf')
);
await copyFile(
  resolve(seriesRoot, 'UNK_DeadDrop-Blog-Series.zip'),
  resolve(publicRoot, 'downloads/UNK_DeadDrop-Blog-Series.zip')
);

const copyCompanionTree = async (source, destination) => {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    if (['.git', '.venv', 'node_modules', '__pycache__'].includes(entry.name)) continue;
    const from = resolve(source, entry.name);
    const to = resolve(destination, entry.name);
    if (entry.isDirectory()) await copyCompanionTree(from, to);
    else if (entry.isFile()) await copyFile(from, to);
  }
};

await copyCompanionTree(companionRoot, resolve(publicRoot, 'companion'));

console.log(`Synced ${sourceFiles.length} articles and their public evidence.`);

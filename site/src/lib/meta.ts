import type { StarlightRouteData } from '@astrojs/starlight/route-data';

type SidebarEntry = StarlightRouteData['sidebar'][number];

/** ISO calendar date (YYYY-MM-DD). */
export const isoDate = (date?: Date) => (date ? date.toISOString().slice(0, 10) : undefined);

/** Reading time in whole minutes at 230 words a minute, ignoring code fences, URLs and markup. */
export const readingMinutes = (body = '') => {
  const prose = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/<[^>]+>/g, ' ');
  const words = prose.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  return Math.max(1, Math.round(words / 230));
};

const links = (entries: SidebarEntry[]): Extract<SidebarEntry, { type: 'link' }>[] =>
  entries.flatMap((entry) => (entry.type === 'link' ? [entry] : links(entry.entries)));

/**
 * Series details for a docs entry id such as "articles/07-developer-target-harvesting".
 * The section and the part count come from the sidebar in astro.config.mjs.
 */
export const articleInfo = (id: string, sidebar: SidebarEntry[]) => {
  const match = id.match(/^articles\/(\d{2})-[a-z0-9-]+$/);
  if (!match) return undefined;
  const section = sidebar.find((entry) => entry.type === 'group' && links(entry.entries).some((link) => link.isCurrent));
  const totalParts = links(sidebar).filter((link) => /\/articles\/\d{2}-/.test(link.href)).length;
  return { part: match[1], section: section?.label, totalParts };
};

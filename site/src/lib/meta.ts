import { groupForSlug } from '../series.mjs';

/** ISO calendar date (YYYY-MM-DD), the date format of the design system. */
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

/** Series details for a docs entry id such as "articles/07-developer-target-harvesting". */
export const articleInfo = (id: string) => {
  const match = id.match(/^articles\/((\d{2})-[a-z0-9-]+)$/);
  if (!match) return undefined;
  const [, slug, part] = match;
  return { slug, part, group: groupForSlug(slug) };
};

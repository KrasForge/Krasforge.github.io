import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// The sidebar in astro.config.mjs has one top-level group per blog, whose links
// all sit under that blog's folder (for example /UNK_DeadDrop/). A page inside a
// blog sees only its own blog's entries, and its previous/next links stay inside
// the blog. Personal pages at the site root get no sidebar.

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const folder = route.id.includes('/') ? route.id.split('/')[0] : route.id;
  const prefix = `${base}/${folder}/`.toLowerCase();

  const blog = route.sidebar.find(
    (entry) =>
      entry.type === 'group' &&
      entry.entries.some((child) => child.type === 'link' && child.href.toLowerCase() === prefix)
  );

  if (!blog || blog.type !== 'group') {
    route.hasSidebar = false;
    route.sidebar = [];
    route.pagination = { prev: undefined, next: undefined };
    return;
  }

  route.sidebar = blog.entries;
  const inBlog = (link?: { href: string }) => (link && link.href.toLowerCase().startsWith(prefix) ? link : undefined);
  route.pagination = { prev: inBlog(route.pagination.prev), next: inBlog(route.pagination.next) };
});

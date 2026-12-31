// Prefix an absolute, site-internal path with Astro's configured base path
// (e.g. "/bjjhd-website/") so links and assets resolve when the site is served
// from a subpath such as GitHub Pages project pages.
//
// Pure same-page anchors (e.g. "#signup") are returned unchanged.
//
// Page paths get a trailing slash: GitHub Pages serves directory-style pages at
// "/path/" and 301-redirects "/path", so slash-less internal links would show
// up in Search Console as "Page with redirect". Files (with an extension) and
// the query/hash parts are left untouched.
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [, pathname, rest = ''] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const last = pathname.split('/').pop() ?? '';
  const slashed = pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(last)
    ? pathname
    : `${pathname}/`;
  return `${base}/${slashed.replace(/^\//, '')}${rest}`;
}

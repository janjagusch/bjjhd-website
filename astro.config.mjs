// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { routes, locales } from './src/i18n';

const SITE = process.env.SITE_URL ?? 'https://bjj-heidelberg.org';

// path (no trailing slash, '' = home) -> { locale: absolute url }
const alternatesByPath = new Map();
for (const r of Object.values(routes)) {
  const urls = Object.fromEntries(
    locales.map((l) => [l, new URL(r[l], SITE).href.replace(/\/$/, '')]),
  );
  for (const l of locales) alternatesByPath.set(urls[l], urls);
}

// https://astro.build/config
export default defineConfig({
  // Static output is the default in Astro.
  output: 'static',

  // Generates sitemap-index.xml + sitemap-0.xml at build time using `site`.
  integrations: [
    sitemap({
      // Skip the old English homepage redirect and noindex pages.
      filter: (page) =>
        !/\/(en|danke|en\/thank-you|beginners-ticket|en\/beginners-ticket)\/?$/.test(page),
      // hreflang alternates (routes have localized slugs, so the built-in
      // `i18n` option cannot pair them; we derive pairs from src/i18n.ts).
      serialize(item) {
        const urls = alternatesByPath.get(item.url.replace(/\/$/, ''));
        if (urls && new Set(Object.values(urls)).size > 1) {
          item.links = [
            ...locales.map((l) => ({ url: urls[l] + '/', lang: l })),
            { url: urls.de + '/', lang: 'x-default' },
          ];
        }
        return item;
      },
    }),
  ],

  // === GitHub Pages configuration =========================================
  // Canonical domain: https://bjj-heidelberg.org (bjjheidelberg.de redirects).
  // Overridable via SITE_URL.
  site: SITE,

  // Trailing slashes keep links consistent on GitHub Pages.
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});

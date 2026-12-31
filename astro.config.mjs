// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = process.env.SITE_URL ?? 'https://bjj-heidelberg.org';

// Old English URLs (the English version was removed). GitHub Pages cannot send
// HTTP redirects, so Astro emits small static stubs (meta refresh, canonical
// pointing at the target, noindex) to forward visitors and signal the move.
const enRedirects = {
  '/en': '/',
  '/en/about': '/ueber-uns/',
  '/en/beginners': '/einsteiger/',
  '/en/beginners-course': '/beginners/',
  '/en/beginners-ticket': '/beginners-ticket/',
  '/en/tickets': '/tickets/',
  '/en/rules': '/regeln/',
  '/en/signup': '/mitglied-werden/',
  '/en/thank-you': '/',
};

// https://astro.build/config
export default defineConfig({
  // Static output is the default in Astro.
  output: 'static',

  redirects: enRedirects,

  // Generates sitemap-index.xml + sitemap-0.xml at build time using `site`.
  integrations: [
    sitemap({
      // Only canonical, indexable pages: skip the noindex pages (danke,
      // beginners-ticket) and the /en/ redirect stubs.
      filter: (page) =>
        !/\/(danke|beginners-ticket)\/?$/.test(page) && !/\/en(\/|$)/.test(page),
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

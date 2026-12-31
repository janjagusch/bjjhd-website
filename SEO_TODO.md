# SEO Improvements

Prioritized backlog to improve search ranking for **BJJ Heidelberg**. Ordered
by impact — nothing else ranks meaningfully until the 🔴 items are done.

## 🔴 Critical

- [x] **Fix the canonical domain** (now `https://bjj-heidelberg.org`, see README).  
  Original note: `astro.config.mjs` uses
      `site: 'https://janjagusch.github.io'` + `base: '/bjjhd-website'`, but the
      real domain is `bjj-heidelberg.org`. Set up the custom domain
      (`public/CNAME` → `www.bjj-heidelberg.org`), change to
      `site: 'https://www.bjj-heidelberg.org'`, and remove `base`. Everything
      below (sitemap, canonical, OG links) depends on this being correct.
- [x] **Add structured data (JSON-LD).** `SportsActivityLocation` schema in
      `src/components/StructuredData.astro`, rendered on the homepage. Pulls
      name, address, email, sport and opening hours (derived from the training
      schedule) from `config.ts`. TODO: add exact venue `geo` coordinates for
      better map placement (placeholder left in the component).
- [x] **Add `sitemap.xml`** via `@astrojs/sitemap` (pinned to `3.2.1` for Astro
      4 compatibility). Generates `sitemap-index.xml` at build.
- [x] **Add `robots.txt`** — dynamic route at `src/pages/robots.txt.ts` that
      derives the `Sitemap:` URL from `site` + base, so it stays correct when
      the domain changes.
- [ ] **Submit the site in Google Search Console** and request indexing.

## 🟠 High impact

- [x] **Address the language mismatch.** The site is German only.
  - The English version (`/en/...`) was removed; `hreflang` alternates and the
    language switch are gone. Old `/en/...` URLs are static redirect stubs
    (`redirects` in `astro.config.mjs`) pointing at the German equivalents.
  - Every page emits a self-referencing `canonical` from `BaseLayout`.
  - Shared UI strings live in `src/i18n.ts`; structured content in `config.ts`
    is plain German strings.
  - German keyword-rich titles/descriptions on every page.
  - TODO (Search Console): validate the redirects for the old `/en/` URLs and,
    if they linger in the index, request removal of the `/en/` prefix.
- [x] **Add missing meta / social tags** in `BaseLayout.astro`:
  - [x] `<link rel="canonical">`
  - [x] `og:image` (preview image for WhatsApp / Instagram shares)
  - [x] `og:url`
  - [x] Twitter card tags
- [ ] **Give the homepage an explicit, keyword-rich title + description.**
      Currently falls back to the generic default. e.g. *"Brazilian Jiu-Jitsu
      in Heidelberg | BJJ Heidelberg — Free Trial Class"* with a location +
      "trial class" description.

## 🟡 Worth doing

- [x] **Add substantive homepage content.** Added a beginner's guide
      (`/einsteiger`) covering what BJJ is, its history, rules,
      health & safety, hygiene and equipment, with a nav entry and sitemap coverage. The homepage now opens with a "What is BJJ?" intro
      section that links into the guide. Content adapted from the
      [kimono.guru beginners guide](https://github.com/janjagusch/kimono.guru/blob/main/docs/beginners.md).
- [ ] **Replace SVG placeholder images with real photos.** Use descriptive
      filenames (`coach-ben-black-belt-heidelberg.jpg`) and good `alt` text for
      image-search traffic and credibility.
- [ ] **Create / claim a Google Business Profile** and link it to the site.
      Highest off-site ROI for a local gym; pairs with the JSON-LD to drive the
      map pack.
- [ ] **Add an FAQ section** ("Do I need a Gi?", "What's the minimum age?")
      to capture long-tail queries and become eligible for FAQ rich results.

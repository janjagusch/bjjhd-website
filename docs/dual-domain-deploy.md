# Parallelbetrieb `.de` und `.org` (Übergangsphase)

Eine GitHub-Pages-Seite kann nur eine Custom Domain bedienen. Darum wird
derselbe Build zweimal veröffentlicht (`.github/workflows/deploy.yml`):

- **`bjjheidelberg.de`**: wie bisher per GitHub Pages Actions aus diesem Repo.
- **`bjj-heidelberg.org`** (Bindestrich, zwei j): Job `deploy-org` baut mit
  `SITE_URL=https://bjj-heidelberg.org` und `NOINDEX=true`, schreibt
  `dist/CNAME` und `dist/robots.txt` (`Disallow: /`) und pusht das Ergebnis
  per `peaceiris/actions-gh-pages` auf den Branch `gh-pages` des Repos
  `janjagusch/bjj-heidelberg.org` (nur Build-Ausgabe, nicht von Hand ändern).

`SITE_URL` steuert `site` in `astro.config.mjs` (Sitemap, Canonicals,
Structured Data, Datenschutz). `NOINDEX=true` fügt in jedem Seitenkopf
`<meta name="robots" content="noindex, follow">` ein. Der `.de`-Build bleibt
unverändert.

## Deploy Key

- Öffentlicher Schlüssel: Deploy Key (mit Schreibrecht) im Repo
  `janjagusch/bjj-heidelberg.org`.
- Privater Schlüssel: Secret `ORG_DEPLOY_KEY` in `janjagusch/bjjhd-website`.
- Erneuern: `ssh-keygen -t ed25519 -N '' -f k`, Deploy Key ersetzen, Secret neu
  setzen, lokale Dateien löschen.

## DNS für `bjj-heidelberg.org` (beim Registrar)

- URL-Redirect-Eintrag löschen.
- `A` auf `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
  `185.199.111.153`; optional `AAAA`: `2606:50c0:8000::153` bis
  `2606:50c0:8003::153`.
- `www` als `CNAME` auf `janjagusch.github.io.`
- MX und TXT behalten; SPF und DMARC ergänzen.
- Danach im Repo `bjj-heidelberg.org` unter Settings > Pages "Enforce HTTPS"
  aktivieren.

## Umstellung (Cutover), später

1. Betreiber von `bjjheidelberg.de` setzt einen 301-Redirect auf
   `https://bjj-heidelberg.org`.
2. Den `.de`-Deploy (Jobs `build` und `deploy`) und `public/CNAME` entfernen.
3. `NOINDEX` und die `robots.txt`-Zeile im Job `deploy-org` entfernen.
4. `.org` als Standard setzen: Fallback in `astro.config.mjs`,
   `StructuredData.astro` und `datenschutz.astro` anpassen, `public/CNAME` auf
   `bjj-heidelberg.org`.

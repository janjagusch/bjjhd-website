# Deployment auf `bjj-heidelberg.org`

Die Seite wird über `.github/workflows/deploy.yml` gebaut und per
`peaceiris/actions-gh-pages` auf den Branch `gh-pages` des Repos
`janjagusch/bjj-heidelberg.org` gepusht (nur Build-Ausgabe, nicht von Hand
ändern). Dieses Repo selbst veröffentlicht nichts mehr über GitHub Pages.

- `site` in `astro.config.mjs` ist `https://bjj-heidelberg.org`
  (überschreibbar mit `SITE_URL`).
- Der Deploy Key liegt als Secret `ORG_DEPLOY_KEY` in diesem Repo (öffentlicher
  Teil als Deploy Key mit Schreibrecht im Repo `bjj-heidelberg.org`).
- Erneuern: `ssh-keygen -t ed25519 -N '' -f k`, Deploy Key ersetzen, Secret neu
  setzen, lokale Dateien löschen.

`bjjheidelberg.de` leitet per 301 auf `.org` weiter (gesetzt vom Betreiber der
Domain).

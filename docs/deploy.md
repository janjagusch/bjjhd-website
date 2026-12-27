# Deployment

Die Seite wird per GitHub Pages Actions (`.github/workflows/deploy.yml`) direkt
unter `https://bjj-heidelberg.org` veröffentlicht (`public/CNAME`, `site` in
`astro.config.mjs`). `bjjheidelberg.de` leitet per Redirect auf die `.org`-Domain
weiter und wird nicht mehr aus diesem Repo bedient.

Einmalig in den Repo-Einstellungen: Settings > Pages > Custom domain auf
`bjj-heidelberg.org` setzen (vorher im Repo `janjagusch/bjj-heidelberg.org` die
Domain entfernen bzw. das Repo archivieren) und "Enforce HTTPS" aktivieren.

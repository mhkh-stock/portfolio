# Muhammad Hashir — Portfolio

My personal portfolio site: who I am, what I build, my live projects, services, and how to reach me.

**Live site:** https://mhkh-stock.github.io/portfolio/

## Who I am

**Muhammad Hashir** — Data Analyst · BS Computer Science, UET Peshawar · Nowshera, Pakistan.

I work the full data lifecycle — ingest → store → transform → analyse → visualise → automate — and turn messy business data into decisions a manager can act on.

## What is on the site

- **About** — background, skills, and how I work
- **Projects** — my data projects and live web applications, with links to their code
- **Experience** — Data Science internship (Arch Technologies), CodeAlpha Data Analytics internship, Agri-Grid QA & DevOps, and freelance work
- **Services** — dashboards, data cleaning, scraping & lead lists, automated reporting
- **Contact** — email, WhatsApp, GitHub, LinkedIn, Fiverr

## Tech

Single-page site (`index.html`) with a hero video, light/dark themes, and responsive layout. Hosted on GitHub Pages. No build step.

## Structure

- `index.html` — the whole site
- `assets/` — hero video, photos, and the social preview thumbnail
- `update.js` + `version.json` — the in-page Update feature

## Contact

- Email: mhkh3200@gmail.com
- GitHub: https://github.com/mhkh-stock
- LinkedIn: https://www.linkedin.com/in/muhammad-hashir-7a6b96384
- Fiverr (Amazon VA): https://www.fiverr.com/hashiramazonva
- WhatsApp: +92 371 0971465

Open to data analyst internships and freelance data work.

## License

All rights reserved. This repository is public for viewing only — see `LICENSE`.

## Updates

This site has a built-in Update feature (`update.js` + `version.json`, current version 1.5.0). Visitors are notified in-page when a newer version is published, and can also tap **Check for updates** in the footer.

**On every push that changes the site:** bump the version in both `version.json` (`version`) and `update.js` (`APP_VERSION`) — e.g. `1.1.0` → `1.1.1` for a small fix, `1.2.0` for new content — and update `buildDate`/`notes` in `version.json`. Pushing to `main` auto-publishes via GitHub Pages; visitors on the old version will then see the update banner.

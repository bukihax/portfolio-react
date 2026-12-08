# Adebukola Aaliyah — Portfolio

Personal portfolio for a CompTIA Security+ certified cybersecurity analyst and full-stack software engineer. A single scrolling page built with **React 19**, **Vite**, **Tailwind CSS** and **Framer Motion**, deployed on **Netlify** and hardened like a production site.

## Features

- **Scroll-driven design:** reading-progress bar, parallax hero, a timeline that draws itself as you scroll, scroll-reveal sections, count-up stats and a skills marquee
- **Featured case study:** the security hardening of [SEC+ Arena](https://github.com/bukihax/sec-plus-arena)
- **Working contact form** through Netlify Forms, with spam protection
- **Accessible:** skip link, semantic landmarks, labelled form fields, visible focus states, and every animation turns off for visitors who prefer reduced motion

## Security

This site practices what it preaches. See [SECURITY.md](SECURITY.md) for the full list of controls and how to report a vulnerability.

- Strict **Content Security Policy** and **HSTS** plus clickjacking, MIME-sniffing, referrer and permissions headers (`netlify.toml`)
- **No third-party scripts, trackers or font CDNs**, so visitor data never leaves the site
- Contact form with **no API keys in the code**, a honeypot field and input limits, and it only reports success after real delivery
- **CI on every pull request:** locked installs, `npm audit`, lint, build and [security regression checks](tools/security-check.mjs)
- **CodeQL** code scanning and weekly **Dependabot** updates
- Least-privilege GitHub Actions tokens

## Development

```bash
npm ci                   # install exact locked dependencies
npm run dev              # local dev server
npm run build            # production build to dist/
npm run security-check   # security regression checks (run after build to check dist/ too)
```

## Project structure

```
src/
├── data.js              # all site content (edit text here)
├── App.jsx              # page layout
├── components/          # Navbar, Footer, ScrollProgress, Reveal, icons
└── sections/            # Hero, About, Experience, Featured, Projects, Skills, SiteSecurity, Contact
netlify.toml             # build settings + security headers
tools/security-check.mjs # security regression checks used in CI
```

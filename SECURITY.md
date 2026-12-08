# Security Policy

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

Report privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Include what you found, where, steps to reproduce, and the impact you expect. You'll get an acknowledgement within 7 days, and credit once a fix ships unless you'd rather stay anonymous.

**In scope:** this repository and the deployed portfolio site.
**Out of scope:** Netlify and GitHub infrastructure, denial-of-service, social engineering, and findings that need a compromised device or browser extension.

## How the site is protected

| Control | Where |
|---|---|
| Strict Content Security Policy: scripts, styles, fonts and connections only from this site; no framing | `netlify.toml` |
| HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` | `netlify.toml` |
| No third-party scripts, trackers or font CDNs (system fonts only) | `index.html`, `tailwind.config.js` |
| Contact form via Netlify Forms: same-origin POST, no API keys in code, honeypot spam field, input length limits, success shown only after the server accepts | `src/sections/Contact.jsx` |
| All new-tab links use `rel="noopener noreferrer"` | `src/components/Icons.jsx` |
| CI on every push and pull request: locked installs (`npm ci`), `npm audit`, lint, build, security regression checks | `.github/workflows/ci.yml`, `tools/security-check.mjs` |
| CodeQL static analysis (security-extended queries) | `.github/workflows/codeql.yml` |
| Weekly dependency updates | `.github/dependabot.yml` |
| Least-privilege workflow tokens (`contents: read`) | all workflows |

## Known limitations

- The site is a static single-page app with no server-side code or user accounts, so there is no database or session to protect.
- `style-src 'self'` relies on the build producing only external stylesheets; the CI check fails the build if inline scripts ever appear.

// Security regression checks for the portfolio.
// Run: npm run security-check   (after `npm run build` it also checks the built site)
// Exits with code 1 if any check fails, which fails CI and blocks the merge.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const read = (p) => readFileSync(join(root, p), 'utf8')
const walk = (dir) => readdirSync(join(root, dir)).flatMap((f) => {
  const p = join(dir, f)
  return statSync(join(root, p)).isDirectory() ? walk(p) : [p]
})
const failures = []
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) failures.push(msg) }

// 1. Security headers are configured for Netlify
const toml = read('netlify.toml')
const csp = (toml.match(/Content-Security-Policy = "([^"]+)"/) || [])[1] || ''
check(csp.includes("default-src 'self'"), "CSP: default-src 'self'")
check(/script-src 'self'(;|$)/.test(csp), 'CSP: scripts only from this site (no unsafe-inline, unsafe-eval or third parties)')
check(csp.includes("frame-ancestors 'none'"), "CSP: frame-ancestors 'none' (clickjacking protection)")
check(csp.includes("form-action 'self'") && csp.includes("object-src 'none'") && csp.includes("base-uri 'self'"), 'CSP: form-action, object-src and base-uri locked down')
check(/Strict-Transport-Security = "max-age=\d{8,}/.test(toml), 'HSTS enabled with a long max-age')
for (const h of ['X-Content-Type-Options = "nosniff"', 'X-Frame-Options = "DENY"', 'Referrer-Policy', 'Permissions-Policy']) check(toml.includes(h), `Header present: ${h.split(' ')[0]}`)

// 2. No third-party resources in the page shell
const html = read('index.html')
check(!/<(script|link)[^>]+(src|href)="https?:\/\//i.test(html), 'index.html loads no third-party scripts, styles or fonts')

// 3. Source code hygiene
const src = walk('src').filter((f) => /\.(jsx?|css)$/.test(f)).map((f) => [f, read(f)])
const grep = (re) => src.filter(([, s]) => re.test(s)).map(([f]) => f)
check(!grep(/dangerouslySetInnerHTML|\beval\(|new Function\(/).length, 'No dangerouslySetInnerHTML, eval or new Function')
const blank = src.flatMap(([f, s]) => [...s.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].filter((m) => !/rel="noopener noreferrer"/.test(m[0])).map(() => f))
check(!blank.length, 'Every target="_blank" link has rel="noopener noreferrer"' + (blank.length ? ` (${blank.join(', ')})` : ''))
check(!grep(/(api[_-]?key|secret|token|password)\s*[:=]\s*['"][A-Za-z0-9_\-]{16,}['"]/i).length, 'No hard-coded secrets or API keys')
check(!grep(/@ucf\.edu|@(gmail|outlook|yahoo)\.com/).length, 'No personal email addresses published in the source')

// 4. The contact form really submits (never fakes success)
const contact = read('src/sections/Contact.jsx')
check(/fetch\('\/'/.test(contact) && contact.includes("'form-name': 'contact'"), 'Contact form posts to Netlify Forms')
check(!/setTimeout\([^)]*\)\)\s*\n\s*setStatus\('success'\)/.test(contact) && /if \(!res\.ok\)/.test(contact), 'Contact form only reports success after the server accepts it')
check(contact.includes('bot-field') && html.includes('netlify-honeypot="bot-field"'), 'Contact form has a spam honeypot')
check(/maxLength=\{LIMITS\[name\]\}/.test(contact), 'Contact inputs have length limits')

// 5. Built output (only when dist/ exists, e.g. in CI after `npm run build`)
if (existsSync(join(root, 'dist/index.html'))) {
  const built = read('dist/index.html')
  const inline = [...built.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].filter((m) => m[1].trim())
  check(!inline.length, "Built page has no inline scripts (so the strict CSP won't block anything)")
  check(!/https?:\/\/(fonts\.googleapis|fonts\.gstatic|cdn\.)/.test(built), 'Built page makes no third-party requests')
}

console.log(failures.length ? `\n${failures.length} security check(s) failed.` : '\nAll security checks passed.')
process.exit(failures.length ? 1 : 0)

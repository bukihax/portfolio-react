// All site content lives here so it can be updated without touching layout code.

export const profile = {
  name: 'Adebukola Aaliyah',
  roles: ['Cybersecurity Analyst', 'Software Engineer', 'IT Support Specialist'],
  tagline: 'I build secure software, and I test it the way an attacker would.',
  location: 'Miami, FL · Open to relocation',
  linkedin: 'https://www.linkedin.com/in/ade-idowu/',
  github: 'https://github.com/bukihax',
}

export const stats = [
  { value: 6, suffix: '', label: 'Years in IT & systems' },
  { value: 100, suffix: '+', label: 'End users supported' },
  { value: 25, suffix: '%', label: 'Faster API responses' },
  { value: 10, suffix: '/10', label: 'Security checks passing' },
]

export const about = [
  "I'm a CompTIA Security+ certified IT and cybersecurity professional with 6 years of experience in IT and systems, and a 2026 graduate of the University of Central Florida.",
  "My background spans both sides of the keyboard: Tier 1 and Tier 2 support for 100+ end users, full-stack development with React, Next.js, Go and Spring Boot, and security work like log analysis, vulnerability assessment and secure code review. That mix gives me a security-first mindset when I write code, and a developer's eye when I investigate an incident.",
  "When I'm not at a keyboard, you'll find me in the gym, running my fitness business Buki Worx Studio, or exploring CTF challenges.",
]

export const chips = ['Miami, FL · Open to relocation', 'UCF Graduate · 2026', 'CompTIA Security+']

export const timeline = [
  {
    when: 'October 2026',
    title: 'CompTIA Security+ (SY0-701)',
    org: 'CompTIA',
    kind: 'cert',
    points: ['Certified across all five domains, from threats and vulnerabilities to security operations and governance.'],
  },
  {
    when: 'August 2026',
    title: "Bachelor's Degree, Digital Media – Web Design",
    org: 'University of Central Florida',
    kind: 'edu',
    points: ['Graduated with a focus on web design, interaction design and digital media.'],
  },
  {
    when: 'Summers 2024 & 2025',
    title: 'IT Systems Analyst Intern',
    org: 'CSI Computer Center · Plano, TX',
    kind: 'work',
    points: [
      'Triaged and resolved Tier 1 and Tier 2 tickets for 100+ end users, meeting SLA on 90% of tickets.',
      'Resolved password resets, Microsoft 365, VPN/Wi-Fi, printer and hardware issues; imaged and patched devices.',
      'Documented incidents and supported root-cause analysis; maintained IT/OT inventory and network diagrams.',
    ],
  },
  {
    when: 'June 2023 – Present',
    title: 'Full-Stack Developer & Security Strategist',
    org: 'IC4D Space · Orlando, FL',
    kind: 'work',
    points: [
      'Built features with Next.js, MySQL and Spring Boot; improved API response time by 25% and frontend load speed by 20%.',
      'Supported deployments with Git/GitHub, Docker and CI/CD automation.',
    ],
  },
  {
    when: 'December 2022',
    title: 'Associate Degree, Information Technology',
    org: 'Broward College',
    kind: 'edu',
    points: ['Foundations in networking, operating systems and IT support.'],
  },
]

export const featured = {
  title: 'SEC+ Arena',
  subtitle: 'Security+ training app · security hardening case study',
  description:
    'A free, gamified study app for the CompTIA Security+ exam: 9 game modes, interactive network and cloud labs, and progress tracking across all 28 exam objectives. Before releasing it publicly, I reviewed my own code the way an attacker would.',
  findings: [
    { sev: 'Medium', text: 'Script injection (XSS) through tampered saved data, confirmed with a proof-of-concept exploit, then fixed with allow-list validation and output encoding' },
    { sev: 'Medium', text: 'No Content Security Policy, so injected code could reach the network. Added a CSP that blocks every outbound connection' },
    { sev: 'Low', text: 'Debug interfaces exposed in production. Removed them' },
    { sev: 'Low', text: 'Personal data in the source. Removed it and let each user mark their own weak areas' },
    { sev: 'Low', text: 'No guard against regressions. Added automated security checks in GitHub Actions CI' },
  ],
  before: 4,
  after: 10,
  tags: ['JavaScript', 'Canvas API', 'CSP', 'Playwright', 'GitHub Actions', 'Threat Modeling'],
  demo: 'https://bukihax.github.io/sec-plus-arena/',
  github: 'https://github.com/bukihax/sec-plus-arena',
  report: 'https://github.com/bukihax/sec-plus-arena/blob/main/docs/hardening-report.md',
}

export const projects = [
  {
    title: 'Security Automation Tools',
    description:
      'Go command-line tools for blue-team work: a log analyzer that parses authentication logs and flags repeated failed logins and brute-force behavior, and an IOC lookup tool for investigating suspicious IPs and domains.',
    tags: ['Go', 'Log Analysis', 'Threat Intel', 'IOC'],
    github: 'https://github.com/bukihax',
    demo: null,
    kind: 'security',
  },
  {
    title: 'Network Security Scanner',
    description:
      'A Python CLI tool that wraps Nmap to automate host discovery and vulnerability scans, producing structured JSON reports for further analysis.',
    tags: ['Python', 'Nmap', 'CLI', 'Automation'],
    github: 'https://github.com/bukihax',
    demo: null,
    kind: 'security',
  },
  {
    title: 'BUKI-WORX STUDIO',
    description:
      'A studio website and membership platform with Supabase Auth and a PostgreSQL database locked down by Row Level Security, so each user can only read their own data. Includes an LLM studio assistant and a 10-option accessibility menu.',
    tags: ['JavaScript', 'Supabase', 'Row Level Security', 'Jest'],
    github: 'https://github.com/bukihax/buki-worx-studio',
    demo: 'https://bukihax.github.io/buki-worx-studio/',
    kind: 'web',
  },
  {
    title: 'PenPath',
    description:
      "A tablet app that teaches kids cursive handwriting, an idea I created and built with a team of two developers and three designers. I handled backend, deployment and testing on a Raspberry Pi touchscreen.",
    tags: ['React', 'Go Fiber', 'Supabase', 'Caddy', 'Raspberry Pi'],
    github: 'https://github.com/bukihax',
    demo: 'https://stellular-crepe-90918d.netlify.app/',
    kind: 'web',
  },
]

export const skills = {
  'Security Operations': ['Log Analysis', 'Splunk (SIEM)', 'Suricata (IDS/IPS)', 'Incident Response', 'Threat Detection', 'IOC Analysis', 'Vulnerability Assessment', 'Secure Code Review', 'Threat Modeling'],
  'Security Tools': ['Wireshark', 'Nmap', 'Metasploit', 'Cisco Packet Tracer', 'Playwright'],
  Development: ['JavaScript', 'React', 'Next.js', 'Go', 'Spring Boot', 'Python', 'SQL', 'Bash', 'C/C++'],
  'Cloud, Data & DevOps': ['Supabase', 'PostgreSQL', 'MySQL', 'Docker', 'GitHub Actions', 'CI/CD', 'Caddy'],
  'IT Support & Systems': ['Windows', 'macOS', 'Linux', 'Microsoft 365', 'TCP/IP', 'DNS', 'DHCP', 'VLANs', 'Remote Support'],
}

export const siteSecurity = [
  { title: 'Content Security Policy', text: 'The browser only runs code from this site. No third-party scripts, trackers or fonts.' },
  { title: 'HSTS + HTTPS only', text: 'Browsers are told to always use an encrypted connection.' },
  { title: 'Clickjacking protection', text: 'The site refuses to load inside another site’s frame.' },
  { title: 'Spam-resistant form', text: 'Input limits plus a hidden honeypot field; no API keys in the code.' },
  { title: 'Automated scanning', text: 'Every change is built, audited for vulnerable packages and scanned with CodeQL before it can merge.' },
  { title: 'Dependency updates', text: 'Dependabot opens updates for outdated or vulnerable packages weekly.' },
]

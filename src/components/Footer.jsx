import { profile } from '../data'
import { ExtLink, GitHubIcon, LinkedInIcon } from './Icons'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-surface/60 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <a href="#top" className="font-mono text-accent text-sm">&lt;buki /&gt;</a>
        <p className="text-xs text-gray-500 text-center">
          Built with React, Vite, Tailwind CSS and Framer Motion. Hardened with a strict CSP and security headers.{' '}
          <ExtLink href="https://github.com/bukihax/portfolio-react/blob/main/SECURITY.md" className="underline hover:text-accent">
            Report a vulnerability
          </ExtLink>
        </p>
        <div className="flex items-center gap-4 text-gray-500">
          <ExtLink href={profile.github} label="GitHub" className="hover:text-white transition-colors"><GitHubIcon /></ExtLink>
          <ExtLink href={profile.linkedin} label="LinkedIn" className="hover:text-white transition-colors"><LinkedInIcon /></ExtLink>
          <span className="text-xs text-gray-600">© {YEAR} {profile.name}</span>
        </div>
      </div>
    </footer>
  )
}

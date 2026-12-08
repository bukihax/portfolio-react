import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ArrowIcon, ExtLink, GitHubIcon, ShieldIcon } from '../components/Icons'
import { featured } from '../data'

const sevColor = { Medium: 'text-amber-300 border-amber-300/30 bg-amber-300/5', Low: 'text-sky-300 border-sky-300/30 bg-sky-300/5' }

// Animated before/after bar for the security check score
function ScoreBar({ label, score, tone, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <div ref={ref}>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-400">{label}</span>
        <span className={`font-mono font-semibold ${tone === 'good' ? 'text-green-400' : 'text-accent'}`}>{score}/10</span>
      </div>
      <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: inView ? `${score * 10}%` : 0 }}
          transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${tone === 'good' ? 'bg-green-400' : 'bg-accent'}`}
        />
      </div>
    </div>
  )
}

export default function Featured() {
  return (
    <section id="work" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="03"
          label="Featured case study"
          title="I hacked my own app before anyone else could."
          subtitle={featured.description}
        />

        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8">
          <Reveal className="glass rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 blur-[90px] rounded-full" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center gap-3 text-accent mb-4">
                <ShieldIcon size={26} />
                <span className="font-mono text-sm tracking-widest uppercase">{featured.title}</span>
              </div>
              <p className="text-gray-300 text-lg">{featured.subtitle}</p>

              <h3 className="mt-8 mb-4 text-sm font-mono uppercase tracking-widest text-gray-500">Findings → fixes</h3>
              <ul className="space-y-3">
                {featured.findings.map((f, i) => (
                  <motion.li
                    key={f.text}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex gap-3 items-start"
                  >
                    <span className={`shrink-0 text-[11px] font-mono border rounded px-2 py-0.5 ${sevColor[f.sev]}`}>{f.sev}</span>
                    <span className="text-gray-400 text-sm leading-relaxed">{f.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={0.1} className="glass rounded-3xl p-8">
              <h3 className="text-sm font-mono uppercase tracking-widest text-gray-500 mb-6">Automated security checks</h3>
              <div className="space-y-6">
                <ScoreBar label="Original build" score={featured.before} tone="bad" delay={0} />
                <ScoreBar label="Hardened build" score={featured.after} tone="good" delay={0.3} />
              </div>
              <p className="mt-6 text-sm text-gray-500">The same checks now run in GitHub Actions on every push, so a fix can't quietly regress.</p>
            </Reveal>

            <Reveal delay={0.2} className="glass rounded-3xl p-8 flex-1 flex flex-col">
              <div className="flex flex-wrap gap-2">
                {featured.tags.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="mt-auto pt-8 flex flex-wrap gap-3">
                <ExtLink href={featured.demo} className="btn-primary text-sm">Play it <ArrowIcon /></ExtLink>
                <ExtLink href={featured.report} className="btn-ghost text-sm">Hardening report <ArrowIcon /></ExtLink>
                <ExtLink href={featured.github} label="SEC+ Arena source code on GitHub" className="btn-ghost text-sm"><GitHubIcon size={16} /> Code</ExtLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

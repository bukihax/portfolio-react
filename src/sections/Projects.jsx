import { motion } from 'framer-motion'
import { ArrowIcon, ExtLink, GitHubIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import { projects } from '../data'

// Card with a soft spotlight that follows the cursor
function ProjectCard({ p, i }) {
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseMove={onMove}
      className="group relative glass rounded-3xl p-7 flex flex-col gap-5 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'radial-gradient(400px circle at var(--mx) var(--my), rgba(232,25,44,0.12), transparent 60%)' }}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-4">
        <span className={`chip ${p.kind === 'security' ? 'text-accent border-accent/30' : ''}`}>
          {p.kind === 'security' ? 'Security' : 'Web app'}
        </span>
        <div className="flex items-center gap-3">
          {p.demo && (
            <ExtLink href={p.demo} label={`${p.title} live demo`} className="text-xs text-gray-400 hover:text-accent border border-white/10 px-3 py-1 rounded-full inline-flex items-center gap-1">
              Live <ArrowIcon size={12} />
            </ExtLink>
          )}
          <ExtLink href={p.github} label={`${p.title} on GitHub`} className="text-gray-500 hover:text-white transition-colors">
            <GitHubIcon />
          </ExtLink>
        </div>
      </div>
      <div className="relative">
        <h3 className="text-xl font-semibold text-white group-hover:text-accent transition-colors">{p.title}</h3>
        <p className="mt-3 text-gray-400 leading-relaxed">{p.description}</p>
      </div>
      <div className="relative flex flex-wrap gap-2 mt-auto">
        {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section aria-labelledby="more-projects" className="section pt-0 md:pt-0">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h3 id="more-projects" className="font-mono text-sm tracking-widest uppercase text-gray-500 mb-8">More projects</h3>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => <ProjectCard key={p.title} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}

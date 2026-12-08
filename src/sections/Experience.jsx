import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { timeline } from '../data'

const kindLabel = { work: 'Experience', edu: 'Education', cert: 'Certification' }

export default function Experience() {
  const ref = useRef(null)
  // The red line draws itself down the timeline as the visitor scrolls through it
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })

  return (
    <section id="experience" className="section">
      <div className="max-w-4xl mx-auto">
        <SectionHeading index="02" label="Journey" title="Experience & education" />
        <div ref={ref} className="relative pl-8 md:pl-12">
          <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-white/10" aria-hidden="true" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-accent origin-top shadow-[0_0_10px_rgba(232,25,44,0.8)]"
            aria-hidden="true"
          />
          <ol className="space-y-12">
            {timeline.map((t) => (
              <Reveal as="li" key={t.title} className="relative">
                <span
                  className={`absolute -left-8 md:-left-12 top-1.5 w-[15px] h-[15px] md:w-[23px] md:h-[23px] rounded-full border-2 bg-dark ${
                    t.kind === 'work' ? 'border-accent' : 'border-white/40'
                  }`}
                  aria-hidden="true"
                />
                <div className="glass rounded-2xl p-6 hover:border-accent/30 transition-colors">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono text-xs text-accent">{t.when}</span>
                    <span className="chip">{kindLabel[t.kind]}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">{t.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{t.org}</p>
                  <ul className="mt-4 space-y-2 text-gray-400">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="text-accent mt-1.5 text-[8px]" aria-hidden="true">◆</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

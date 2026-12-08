import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { about, chips } from '../data'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20 items-start">
        <div className="md:sticky md:top-28">
          <SectionHeading index="01" label="About" title="Security-minded. Builder at heart." />
          <Reveal delay={0.1} className="flex flex-wrap gap-2">
            {chips.map((c) => (
              <span key={c} className="text-sm glass px-3 py-1.5 rounded-full text-gray-300">{c}</span>
            ))}
          </Reveal>
        </div>
        <div className="space-y-6 text-lg text-gray-400 leading-relaxed md:pt-10">
          {about.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

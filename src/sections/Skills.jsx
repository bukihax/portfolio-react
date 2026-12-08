import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { skills } from '../data'

const all = Object.values(skills).flat()
const half = Math.ceil(all.length / 2)
const rows = [all.slice(0, half), all.slice(half)]

export default function Skills() {
  return (
    <section id="skills" className="section overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="04" label="Toolbox" title="Skills & tools" />
      </div>

      {/* Two endless rows drifting in opposite directions; pauses on hover */}
      <div className="marquee-wrap fade-edges space-y-4 mb-16" aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className={`marquee ${r ? 'marquee-reverse' : ''}`}>
            {[...row, ...row].map((s, i) => (
              <span key={i} className="mx-2 whitespace-nowrap glass rounded-full px-5 py-2 text-gray-300 font-medium">
                {s}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([group, items], i) => (
          <Reveal key={group} delay={(i % 3) * 0.08} className="glass rounded-2xl p-6">
            <h3 className="text-xs font-mono text-accent uppercase tracking-widest mb-4">{group}</h3>
            <ul className="flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className="chip text-gray-300">{s}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

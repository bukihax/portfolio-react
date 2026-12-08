import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ExtLink, ShieldIcon } from '../components/Icons'
import { siteSecurity } from '../data'

export default function SiteSecurity() {
  return (
    <section id="security" className="section">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          index="05"
          label="Practice what you preach"
          title="This site is hardened too."
          subtitle="A portfolio for a security role should be secure. Here’s what protects this page."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteSecurity.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08} className="glass rounded-2xl p-6 flex gap-4">
              <span className="text-green-400 shrink-0 mt-0.5"><ShieldIcon /></span>
              <div>
                <h3 className="text-white font-semibold">{s.title}</h3>
                <p className="text-sm text-gray-400 mt-1 leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-8 text-sm text-gray-500">
          Check it yourself: run this site through{' '}
          <ExtLink href="https://securityheaders.com" className="underline hover:text-accent">
            securityheaders.com
          </ExtLink>
          , or read the{' '}
          <ExtLink href="https://github.com/bukihax/portfolio-react/blob/main/SECURITY.md" className="underline hover:text-accent">
            security policy
          </ExtLink>
          .
        </Reveal>
      </div>
    </section>
  )
}

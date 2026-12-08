import Reveal from './Reveal'

export default function SectionHeading({ index, label, title, subtitle }) {
  return (
    <Reveal className="mb-14">
      <p className="font-mono text-accent text-sm tracking-widest uppercase mb-3">
        {index && <span className="text-gray-600 mr-2">{index}</span>}
        {label}
      </p>
      <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">{title}</h2>
      {subtitle && <p className="mt-4 text-gray-400 max-w-2xl text-lg leading-relaxed">{subtitle}</p>}
    </Reveal>
  )
}

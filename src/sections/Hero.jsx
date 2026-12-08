import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useInView, animate, useReducedMotion } from 'framer-motion'
import { profile, stats } from '../data'

// Counts a number up from 0 the first time it scrolls into view
function CountUp({ to, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, reduce])
  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  )
}

// Cycles through the roles with a soft slide
function RoleRotator() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(t)
  }, [reduce])
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <motion.span
        key={i}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-white"
      >
        {profile.roles[i]}
      </motion.span>
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Parallax: content drifts up and fades, the glow rings drift slower, as the visitor scrolls away
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const ringsY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const ringsScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      <motion.div style={{ y: ringsY, scale: ringsScale }} className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        {[220, 340, 460, 580].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-accent/10"
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.7, 0.35] }}
            transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.6 }}
          />
        ))}
        <div className="absolute w-72 h-72 rounded-full bg-accent/20 blur-[100px]" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-wider sm:tracking-widest uppercase whitespace-nowrap text-gray-400 glass rounded-full px-3 sm:px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
          Open to work · Security+ certified · UCF ’26
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-white leading-[0.95] tracking-tight"
        >
          Adebukola
          <br />
          <span className="bg-gradient-to-r from-accent via-red-400 to-accent bg-clip-text text-transparent">Aaliyah</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-8 text-xl md:text-2xl text-gray-400"
        >
          <RoleRotator />
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-3 text-base md:text-lg text-gray-500"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <a href="#work" className="btn-primary">View my work</a>
          <a href="#contact" className="btn-ghost">Get in touch</a>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map(({ value, suffix, label }) => (
            <div key={label} className="glass rounded-2xl p-5">
              <dt className="sr-only">{label}</dt>
              <dd className="text-3xl font-bold text-accent tabular-nums">
                <CountUp to={value} suffix={suffix} />
              </dd>
              <p className="text-xs text-gray-500 mt-1" aria-hidden="true">{label}</p>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-9 rounded-full border border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-accent rounded-full" />
        </div>
      </motion.a>
    </section>
  )
}

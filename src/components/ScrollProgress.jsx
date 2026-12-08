import { motion, useScroll, useSpring } from 'framer-motion'

// Thin red bar across the top that fills as the visitor scrolls down the page
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-accent origin-left z-[60] shadow-[0_0_12px_rgba(232,25,44,0.7)]"
    />
  )
}

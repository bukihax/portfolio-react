import { motion } from 'framer-motion'

const TAGS = { div: motion.div, li: motion.li, section: motion.section }

// Fades and slides its children into place the first time they scroll into view
export default function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
  const Tag = TAGS[as] || motion.div
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Tag>
  )
}

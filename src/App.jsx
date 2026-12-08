import { MotionConfig } from 'framer-motion'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Featured from './sections/Featured'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import SiteSecurity from './sections/SiteSecurity'
import Contact from './sections/Contact'

export default function App() {
  return (
    // reducedMotion="user" turns animations off for visitors who ask their OS for less motion
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      <div className="backdrop" aria-hidden="true" />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Featured />
        <Projects />
        <Skills />
        <SiteSecurity />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

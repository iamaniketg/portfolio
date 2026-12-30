import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import IntroLoader from './components/IntroLoader'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Skyline from './components/Skyline'
import Footer from './components/Footer'

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

function Spotlight() {
  useEffect(() => {
    const move = (e) => {
      const root = document.documentElement
      root.style.setProperty('--mx', `${e.clientX}px`)
      root.style.setProperty('--my', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <div className="spotlight" aria-hidden="true" />
}

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      <div className="bg-orbs" aria-hidden="true">
        <i className="orb orb-1" />
        <i className="orb orb-2" />
        <i className="orb orb-3" />
        <i className="orb orb-4" />
      </div>
      <Spotlight />
      <div className="noise" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main className={ready ? 'main-in' : undefined}>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
        <Skyline />
      </main>
      <Footer />
      <IntroLoader onDone={() => setReady(true)} />
    </>
  )
}

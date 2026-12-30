import { useEffect, useRef, useState } from 'react'
import { BatMark } from './icons'

const STRAIN_MS = 1200   // doors trembling under force
const OPEN_MS = 2100     // slow heavy slide apart
const EXIT_MS = 500      // fade out

export default function IntroLoader({ onDone }) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [phase, setPhase] = useState(reduced ? 'gone' : 'strain') // strain → open → exit → gone
  const timers = useRef([])

  useEffect(() => {
    document.body.classList.add('intro-active')
    return () => document.body.classList.remove('intro-active')
  }, [])

  useEffect(() => {
    if (reduced) {
      onDone?.()
      return
    }
    timers.current.push(setTimeout(() => setPhase('open'), STRAIN_MS))
    timers.current.push(setTimeout(() => setPhase('exit'), STRAIN_MS + OPEN_MS))
    timers.current.push(
      setTimeout(() => {
        setPhase('gone')
        onDone?.()
      }, STRAIN_MS + OPEN_MS + EXIT_MS)
    )
    return () => timers.current.forEach(clearTimeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const skip = () => {
    timers.current.forEach(clearTimeout)
    setPhase('exit')
    setTimeout(() => {
      setPhase('gone')
      onDone?.()
    }, 350)
  }

  if (phase === 'gone') return null

  return (
    <div
      className={`intro-loader phase-${phase}`}
      onClick={skip}
      role="presentation"
      aria-label="Loading — click to skip"
    >
      <div className="intro-vignette" />
      <div className="intro-doors">
        <div className="door door-left">
          <i className="seam-edge" />
          <i className="hazard" />
        </div>
        <div className="door door-right">
          <i className="seam-edge" />
          <i className="hazard" />
        </div>
      </div>
      <div className="intro-seam" />
      <div className="intro-flash" />
      <div className="intro-ui">
        <BatMark size={46} className="intro-bat" />
        <div className="intro-mark">
          ~/aniket<span className="grad">.</span>
        </div>
        <div className="intro-status">
          {phase === 'strain' ? (
            <>Applying force<span className="dots" /></>
          ) : (
            <>Opening<span className="dots" /></>
          )}
        </div>
      </div>
    </div>
  )
}

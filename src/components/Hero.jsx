import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon, DownloadIcon, MapPinIcon, MailIcon } from './icons'
import BatSignal from './BatSignal'
import Reveal from './Reveal'

const TERMINAL_LINES = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'aniket-gosavi — java-backend-engineer', cls: 't-accent' },
  { kind: 'cmd', text: 'cat stack.txt' },
  { kind: 'out', text: 'java 21 · spring boot 3 · apache kafka' },
  { kind: 'out', text: 'kubernetes (gke) · aws · docker · redis' },
  { kind: 'out', text: 'spring security · jwt · mysql · mongodb', cls: 't-dim' },
  { kind: 'cmd', text: 'uptime' },
  { kind: 'out', text: 'pune, in — ● open to work', cls: 't-accent' },
]

function TerminalCard() {
  const [done, setDone] = useState([])
  const [current, setCurrent] = useState('')
  const [currentMeta, setCurrentMeta] = useState(null)
  const finished = done.length >= TERMINAL_LINES.length && !currentMeta

  useEffect(() => {
    let li = 0
    let ci = 0
    let timer

    const tick = () => {
      if (li >= TERMINAL_LINES.length) return
      const line = TERMINAL_LINES[li]
      ci += 1
      setCurrent(line.text.slice(0, ci))
      setCurrentMeta(line)
      if (ci >= line.text.length) {
        setDone((prev) => [...prev, line])
        setCurrent('')
        setCurrentMeta(null)
        li += 1
        ci = 0
        timer = setTimeout(tick, 380)
      } else {
        timer = setTimeout(tick, 16 + Math.random() * 26)
      }
    }

    timer = setTimeout(tick, 700)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <i /><i /><i />
        <span>zsh — ~/portfolio</span>
      </div>
      <div className="terminal-body">
        {done.map((line, i) => (
          <div
            key={i}
            className={`t-line ${line.kind === 'cmd' ? 't-cmd' : `t-out ${line.cls || ''}`}`}
          >
            {line.text}
          </div>
        ))}
        {currentMeta && (
          <div
            className={`t-line ${currentMeta.kind === 'cmd' ? 't-cmd' : `t-out ${currentMeta.cls || ''}`}`}
          >
            {current}
            <span className="t-cursor" />
          </div>
        )}
        {finished && <span className="t-cursor" />}
      </div>
    </div>
  )
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setRoleIdx((i) => (i + 1) % profile.rotatingRoles.length)
        setFading(false)
      }, 380)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="hero" id="top">
      <BatSignal />
      <div className="container hero-grid">
        <div>
          <Reveal>
            <div className="status-badge">
              <span className="dot" />
              {profile.availability}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1>
              <span className="mask"><span style={{ animationDelay: '0.05s' }}>Hi, I'm</span></span>{' '}
              <span className="mask"><span className="accent" style={{ animationDelay: '0.22s' }}>{profile.firstName}</span><span className="accent" style={{ animationDelay: '0.3s' }}>.</span></span>
              <br />
              <span className="mask"><span style={{ animationDelay: '0.45s' }}>I build</span></span>{' '}
              <span className="mask"><span className="accent grad-text" style={{ animationDelay: '0.6s' }}>backend systems.</span></span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <div className="role-line">
              <span className={`role-text grad-text ${fading ? 'fading' : ''}`}>
                &gt; {profile.rotatingRoles[roleIdx]}
              </span>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <p className="hero-tagline">{profile.tagline}</p>
          </Reveal>

          <Reveal delay={320}>
            <div className="hero-cta">
              <a className="btn btn-primary" href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={16} /> GitHub
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={16} /> LinkedIn
              </a>
              <a className="btn btn-ghost" href={profile.resumeUrl} download>
                <DownloadIcon size={16} /> Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="hero-meta">
              <span><MapPinIcon size={14} /> {profile.location}</span>
              <span><MailIcon size={14} /> {profile.email}</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="hero-terminal">
          <TerminalCard />
        </Reveal>
      </div>
    </section>
  )
}

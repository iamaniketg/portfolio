import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon, DownloadIcon, MapPinIcon, MailIcon } from './icons'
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
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (visible >= TERMINAL_LINES.length) return
    const t = setTimeout(() => setVisible((v) => v + 1), visible === 0 ? 500 : 420)
    return () => clearTimeout(t)
  }, [visible])

  return (
    <div className="terminal">
      <div className="terminal-bar">
        <i /><i /><i />
        <span>zsh — ~/portfolio</span>
      </div>
      <div className="terminal-body">
        {TERMINAL_LINES.slice(0, visible).map((line, i) => (
          <div
            key={i}
            className={`t-line ${line.kind === 'cmd' ? 't-cmd' : `t-out ${line.cls || ''}`}`}
          >
            {line.text}
          </div>
        ))}
        {visible < TERMINAL_LINES.length ? (
          <span className="t-cursor" />
        ) : (
          <span className="t-cursor" style={{ animationDelay: '0.4s' }} />
        )}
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
              Hi, I'm <span className="accent">{profile.firstName}</span>.
              <br />
              I build backend systems.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <div className="role-line">
              <span className={`role-text ${fading ? 'fading' : ''}`}>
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

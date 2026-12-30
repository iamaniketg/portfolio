import { useEffect, useRef, useState } from 'react'
import { about, stats } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return
        done.current = true
        const duration = 1400
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          const v = stat.value * eased
          setValue(stat.decimals ? Number(v.toFixed(stat.decimals)) : Math.round(v))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        io.disconnect()
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [stat.value])

  return (
    <Reveal delay={index * 70}>
      <div className="stat-card" ref={ref}>
        <div className="stat-value">
          {stat.prefix && <span className="prefix">{stat.prefix}</span>}
          {value}
          {stat.suffix && <span className="suffix">{stat.suffix}</span>}
        </div>
        <div className="stat-label">{stat.label}</div>
      </div>
    </Reveal>
  )
}

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHeading
          index={1}
          title="About me"
          sub="Backend engineer focused on performance, reliability and systems that hold up in production."
        />

        <div className="about-grid">
          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 100}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150}>
            <div className="currently-card">
              <h3>Currently exploring</h3>
              <ul>
                {about.currently.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

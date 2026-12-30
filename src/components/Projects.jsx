import { projects } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { ExternalIcon } from './icons'

function tilt(e, on) {
  const card = e.currentTarget
  if (!on) {
    card.style.transform = ''
    return
  }
  const r = card.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  card.style.transform =
    `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) ` +
    `rotateY(${(x * 7).toFixed(2)}deg) translateY(-4px)`
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <SectionHeading
          index={4}
          title="Selected projects"
          sub="Systems I designed and ran — event-driven, observable, deployed."
        />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 2) * 110}>
              <article
                className="project-card"
                onPointerMove={(e) => tilt(e, true)}
                onPointerLeave={(e) => tilt(e, false)}
              >
                <div className="project-top">
                  <div>
                    <h3 className="project-name">{p.name}</h3>
                    <div className="project-tagline">{p.tagline}</div>
                  </div>
                  <span className="project-metric">{p.metric}</span>
                </div>
                <p className="project-desc">{p.description}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <ExternalIcon />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

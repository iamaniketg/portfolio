import { experience } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <SectionHeading
          index={3}
          title="Experience"
          sub="Where I've shipped — with the numbers that mattered."
        />
        <Reveal>
        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 120} className={i % 2 ? 'from-right' : 'from-left'}>
              <div className="exp-item">
                <div className="exp-card">
                  <div className="exp-head">
                    <div>
                      <div className="exp-role">
                        {job.role}
                        {job.current && <span className="current-tag">Current</span>}
                      </div>
                      <div className="exp-company">{job.company}</div>
                    </div>
                    <div className="exp-period">
                      {job.period} · {job.location}
                    </div>
                  </div>
                  <p className="exp-summary">{job.summary}</p>
                  <ul className="exp-bullets">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="exp-tech">
                    {job.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        </Reveal>
      </div>
    </section>
  )
}

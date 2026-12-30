import { certifications, education } from '../data/portfolio'
import Reveal from './Reveal'

export default function Certifications() {
  return (
    <section id="credentials" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal className="section-head">
          <div className="mono-label"><span>// credentials</span></div>
          <h2 className="section-title">Certifications &amp; education</h2>
        </Reveal>
        <div className="cert-list">
          {certifications.map((c) => (
            <Reveal key={c.name} delay={60}>
              <div className="cert-item">
                <span className="cert-name">{c.name}</span>
                <span className="cert-status">{c.status}</span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={60}>
            <div className="cert-item">
              <span className="cert-name">
                {education.degree} — {education.school}
              </span>
              <span className="cert-status">
                {education.year} · {education.cgpa}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

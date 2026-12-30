import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <SectionHeading
          index={2}
          title="Tech stack"
          sub="Tools I use daily in production — not a bucket list."
        />
        <div className="skills-grid">
          {skills.map((cat, i) => (
            <Reveal key={cat.category} delay={(i % 3) * 90}>
              <div className="skill-cat">
                <h3>{cat.category}</h3>
                <div className="chips">
                  {cat.items.map((item) => (
                    <span key={item} className="chip">{item}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

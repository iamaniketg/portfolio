import Reveal from './Reveal'

export default function SectionHeading({ index, title, sub }) {
  return (
    <Reveal className="section-head">
      <div className="mono-label">
        <span>// {String(index).padStart(2, '0')}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {sub && <p className="section-sub">{sub}</p>}
    </Reveal>
  )
}

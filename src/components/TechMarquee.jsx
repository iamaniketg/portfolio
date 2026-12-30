import { marqueeItems } from '../data/portfolio'

export default function TechMarquee() {
  const items = [...marqueeItems, ...marqueeItems]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="sep">//</span>
          </span>
        ))}
      </div>
    </div>
  )
}

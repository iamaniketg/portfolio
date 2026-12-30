// Deterministic pseudo-random so the skyline is stable between renders.
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(20261230)

// [x, width, height] in a 1320x260 viewBox, bottom-anchored.
const BUILDINGS = [
  [0, 70, 110], [62, 52, 170], [110, 78, 84], [184, 58, 198],
  [238, 88, 128], [322, 56, 224], [374, 74, 104], [444, 62, 162],
  [502, 86, 118], [584, 58, 188], [638, 80, 142], [714, 64, 218],
  [774, 88, 96], [858, 58, 172], [912, 76, 132], [984, 62, 202],
  [1042, 86, 112], [1124, 68, 182], [1188, 58, 134], [1242, 78, 164],
]

const BASELINE = 260

export default function Skyline() {
  const windows = []
  BUILDINGS.forEach(([x, w, h], bi) => {
    const top = BASELINE - h
    for (let wy = top + 10; wy < BASELINE - 8; wy += 15) {
      for (let wx = x + 7; wx < x + w - 6; wx += 13) {
        if (rand() < 0.42) {
          const lit = rand()
          windows.push(
            <rect
              key={`${bi}-${wx}-${wy}`}
              x={wx}
              y={wy}
              width="4"
              height="6"
              className={lit > 0.93 ? 'win win-blink' : lit > 0.55 ? 'win' : 'win win-dim'}
            />
          )
        }
      }
    }
  })

  return (
    <div className="skyline-wrap" aria-hidden="true">
      <svg
        className="skyline"
        viewBox="0 0 1320 260"
        preserveAspectRatio="xMidYMax slice"
      >
        {BUILDINGS.map(([x, w, h], i) => (
          <rect
            key={i}
            x={x}
            y={BASELINE - h}
            width={w}
            height={h + 40}
            className="building"
          />
        ))}
        {windows}
      </svg>
    </div>
  )
}

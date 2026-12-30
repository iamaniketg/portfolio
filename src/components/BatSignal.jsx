import { BatMark } from './icons'

export default function BatSignal() {
  return (
    <div className="bat-signal" aria-hidden="true">
      <div className="bat-beam" />
      <BatMark className="bat-icon" size={110} />
    </div>
  )
}

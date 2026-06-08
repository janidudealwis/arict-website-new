import useInView from '../hooks/useInView'
import useCountUp from '../hooks/useCountUp'

const stats = [
  { n: 320, suf: '+',   l: 'Active members',    pad: false },
  { n: 48,  suf: '',    l: 'Sessions this year', pad: false },
  { n: 7,   suf: '',    l: 'Industry partners',  pad: true  },
  { n: 8,   suf: 'yrs', l: 'Since founding',     pad: true  },
]

/**
 * Each stat drives its own count-up from the shared inView trigger.
 * Stagger delay is handled via CSS [data-stagger] attribute selector.
 */
function StatItem({ n, suf, l, pad, inView, i }) {
  // format returns only the numeric display string (suffix rendered separately as .plus span)
  const numStr = useCountUp(
    n,
    1800,
    inView,
    '',
    (count) => pad ? String(count).padStart(2, '0') : String(count)
  )

  return (
    <div className="stat reveal" data-stagger={i}>
      <div className="stat-num">
        {numStr}<span className="plus">{suf}</span>
      </div>
      <div className="stat-label">{l}</div>
    </div>
  )
}

export default function Stats() {
  // A single IO on the wrapper triggers all counters simultaneously
  const [wrapRef, inView] = useInView(0.3)

  return (
    <div className="stats-wrap" ref={wrapRef}>
      <div className="stats">
        {stats.map((s, i) => (
          <StatItem key={i} {...s} inView={inView} i={i} />
        ))}
      </div>
    </div>
  )
}

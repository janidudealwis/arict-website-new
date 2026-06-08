import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import useCountUp from '../hooks/useCountUp'

const stats = [
  { end: 500, suffix: '+', label: 'Active Members' },
  { end: 20,  suffix: '+', label: 'Events Organised' },
  { end: 8,   suffix: '+', label: 'Years Active' },
  { end: 15,  suffix: '+', label: 'Workshops Held' },
]

function StatItem({ end, suffix, label, delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const value  = useCountUp(end, 1800, inView, suffix)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.35rem',
        flex: 1,
        minWidth: '120px',
      }}
    >
      <motion.span
        animate={inView && value === `${end}${suffix}` ? { scale: [1, 1.07, 1] } : {}}
        transition={{ duration: 0.4, delay: delay + 1.9 }}
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: 'clamp(2rem, 4vw, 2.75rem)',
          color: '#DC2626',
          letterSpacing: '-0.06em',
          lineHeight: 1,
          display: 'block',
        }}
      >
        {value}
      </motion.span>
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.8125rem',
          fontWeight: 400,
          color: '#9CA3AF',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          textAlign: 'center',
        }}
      >
        {label}
      </span>
    </motion.div>
  )
}

function Divider({ delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ scaleY: 0, opacity: 0 }}
      animate={inView ? { scaleY: 1, opacity: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      style={{
        width: '1px',
        height: '52px',
        background: 'rgba(220,38,38,0.15)',
        transformOrigin: 'top',
      }}
      className="stat-divider"
    />
  )
}

export default function StatsBar() {
  return (
    <section
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(220,38,38,0.1)',
        borderBottom: '1px solid rgba(220,38,38,0.1)',
        padding: '3.5rem 1.5rem',
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '2rem 0',
        }}
      >
        {stats.map((s, i) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ padding: '0 2.5rem' }}>
              <StatItem end={s.end} suffix={s.suffix} label={s.label} delay={i * 0.12} />
            </div>
            {i < stats.length - 1 && <Divider delay={i * 0.12 + 0.2} />}
          </div>
        ))}
      </div>
      <style>{`
        @media (max-width: 600px) {
          .stat-divider { display: none !important; }
        }
      `}</style>
    </section>
  )
}

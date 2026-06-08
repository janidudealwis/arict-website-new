import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Filter } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import EventCard from '../components/EventCard'
import { events } from '../data/events'

const categories = ['All', 'Upcoming', 'Past']

function FadeInSection({ children, delay = 0 }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Events() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered  = activeFilter === 'All' ? events : events.filter(e => e.category === activeFilter)
  const upcoming  = events.filter(e => e.category === 'Upcoming')
  const past      = events.filter(e => e.category === 'Past')

  return (
    <div style={{ background: '#000000', paddingTop: '72px' }}>

      {/* ─── PAGE HERO ────────────────────────────────────────── */}
      <section
        className="bg-dot-grid"
        style={{ padding: '6rem 1.5rem 5rem', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(220,38,38,0.08)' }}
      >
        <div style={{ position: 'absolute', top: '-100px', left: '60%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#6B7280' }}>
              <Link to="/" style={{ color: '#6B7280', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')} onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}>Home</Link>
              <span>/</span>
              <span style={{ color: '#9CA3AF' }}>Events</span>
            </div>

            <div className="overline" style={{ marginBottom: '1.25rem' }}>Events & Programmes</div>

            <h1 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFFFFF', lineHeight: 1.08, letterSpacing: '-0.06em', marginBottom: '1.5rem' }}>
              Workshops, seminars &{' '}
              <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                tech meetups.
              </span>
            </h1>

            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: '560px' }}>
              Explore everything ARICT organises — from our monthly Techy meetups to intensive bootcamps and the flagship Annual Conference. Something for every level of ICT enthusiast.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── QUICK STATS ROW ──────────────────────────────────── */}
      <section style={{ padding: '2.5rem 1.5rem', background: '#0D0D0D', borderBottom: '1px solid rgba(220,38,38,0.08)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Calendar size={18} color="#DC2626" />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9CA3AF' }}>
              <span style={{ fontWeight: 300, color: '#FFFFFF', marginRight: '0.35rem' }}>{upcoming.length}</span>
              Upcoming events
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Filter size={18} color="#9CA3AF" />
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9CA3AF' }}>
              <span style={{ fontWeight: 300, color: '#FFFFFF', marginRight: '0.35rem' }}>{past.length}</span>
              Past events
            </span>
          </div>

          {/* Pulsing live indicator */}
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#6B7280' }}>
            <span
              className="pulse-dot"
              style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#DC2626', boxShadow: '0 0 6px #DC2626', display: 'inline-block', position: 'relative', flexShrink: 0 }}
            />
            Upcoming soon
          </div>
        </div>
      </section>

      {/* ─── FILTER + GRID ────────────────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

          {/* Filter tabs with sliding indicator */}
          <FadeInSection>
            <div style={{ display: 'flex', gap: '0', marginBottom: '3.5rem', flexWrap: 'wrap', background: '#0D0D0D', border: '1px solid rgba(220,38,38,0.12)', borderRadius: '10px', padding: '4px', width: 'fit-content' }}>
              {categories.map(cat => {
                const active = cat === activeFilter
                return (
                  <div key={cat} style={{ position: 'relative' }}>
                    {active && (
                      <motion.div
                        layoutId="filter-pill"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background: '#DC2626',
                          borderRadius: '7px',
                          zIndex: 0,
                        }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <button
                      onClick={() => setActiveFilter(cat)}
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 300,
                        fontSize: '0.875rem',
                        padding: '0.55rem 1.4rem',
                        borderRadius: '7px',
                        border: 'none',
                        background: 'transparent',
                        color: active ? '#000000' : '#9CA3AF',
                        cursor: 'pointer',
                        transition: 'color 0.2s',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {cat}
                      <span style={{ marginLeft: '0.4rem', fontSize: '0.75rem', opacity: 0.75 }}>
                        {cat === 'All' ? events.length : events.filter(e => e.category === cat).length}
                      </span>
                    </button>
                  </div>
                )
              })}
            </div>
          </FadeInSection>

          {/* Events grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}
            >
              {filtered.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.97, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                >
                  <EventCard event={event} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '5rem 0', color: '#6B7280', fontFamily: 'Inter, sans-serif' }}>
              No events in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* ─── SUGGEST AN EVENT CTA ─────────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: '#0D0D0D', borderTop: '1px solid rgba(220,38,38,0.08)', textAlign: 'center' }}>
        <FadeInSection>
          <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#FFFFFF', marginBottom: '1rem', letterSpacing: '-0.05em' }}>
            Have an idea for an{' '}
            <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ARICT event?
            </span>
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: '#9CA3AF', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem', lineHeight: 1.7 }}>
            We welcome ideas from the community. Reach out to us with your proposal and let's make it happen together.
          </p>
          <Link to="/contact" className="btn-cyan">Propose an Event</Link>
        </FadeInSection>
      </section>

    </div>
  )
}

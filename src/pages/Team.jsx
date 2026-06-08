import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import TeamCard from '../components/TeamCard'
import { teamMembers, facultyAdvisor } from '../data/team'

function FadeInSection({ children, delay = 0 }) {
  const ref = useRef(null)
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

const leadership = teamMembers.filter(m => m.featured)
const committee = teamMembers.filter(m => !m.featured)

export default function Team() {
  return (
    <div style={{ background: '#000000', paddingTop: '72px' }}>

      {/* ─── PAGE HERO ────────────────────────────────────────── */}
      <section
        className="bg-dot-grid"
        style={{
          padding: '6rem 1.5rem 5rem',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(220,38,38,0.08)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: '-150px',
            left: '5%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 70%)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Breadcrumb */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginBottom: '1.5rem',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.8125rem',
                color: '#6B7280',
              }}
            >
              <Link to="/" style={{ color: '#6B7280', textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')}
                onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
              >Home</Link>
              <span>/</span>
              <span style={{ color: '#9CA3AF' }}>Team</span>
            </div>

            <div className="overline" style={{ marginBottom: '1.25rem' }}>
              The People
            </div>

            <h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                color: '#FFFFFF',
                lineHeight: 1.08,
                letterSpacing: '-0.06em',
                marginBottom: '1.5rem',
              }}
            >
              Meet the{' '}
              <span style={{ color: '#DC2626' }}>2026 Executive Committee.</span>
            </h1>

            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.0625rem',
                color: '#9CA3AF',
                lineHeight: 1.7,
                maxWidth: '560px',
              }}
            >
              A dedicated team of ICT students driving the vision, events, and
              community of ARICT. Every member plays an integral role in making
              the society thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── LEADERSHIP ───────────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader
              overline="Leadership"
              title="The core"
              titleAccent="leadership team."
              subtitle="The president, vice presidents, and secretary who set the strategic direction for ARICT."
            />
          </FadeInSection>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '1.5rem',
              marginTop: '4rem',
            }}
          >
            {leadership.map((member, i) => (
              <FadeInSection key={member.id} delay={i * 0.1}>
                <TeamCard member={member} large />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMMITTEE ────────────────────────────────────────── */}
      <section
        style={{
          padding: '7rem 1.5rem',
          background: '#0D0D0D',
          borderTop: '1px solid rgba(220,38,38,0.08)',
          borderBottom: '1px solid rgba(220,38,38,0.08)',
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader
              overline="Executive Committee"
              title="The full"
              titleAccent="committee."
              subtitle="Every department covered — from events and media to web and treasury."
            />
          </FadeInSection>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1.25rem',
              marginTop: '4rem',
            }}
          >
            {committee.map((member, i) => (
              <FadeInSection key={member.id} delay={i * 0.07}>
                <TeamCard member={member} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FACULTY ADVISOR ──────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader
              overline="Faculty Advisor"
              title="Academic"
              titleAccent="guidance."
              subtitle="ARICT is guided by a dedicated faculty advisor from Rajarata University's Department of ICT."
            />

            <div
              style={{
                marginTop: '3rem',
                background: 'linear-gradient(135deg, rgba(220,38,38,0.06), #0D0D0D)',
                border: '1px solid rgba(220,38,38,0.2)',
                borderRadius: '16px',
                padding: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '2rem',
                flexWrap: 'wrap',
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'rgba(220,38,38,0.1)',
                  border: '2px solid rgba(220,38,38,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: '1.5rem',
                  color: '#DC2626',
                  flexShrink: 0,
                }}
              >
                {facultyAdvisor.initials}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
                  <Star size={14} fill="#DC2626" color="#DC2626" />
                  <span
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 300,
                      fontSize: '0.7rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#DC2626',
                    }}
                  >
                    Faculty Advisor
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '1.25rem',
                    color: '#FFFFFF',
                    marginBottom: '0.3rem',
                  }}
                >
                  {facultyAdvisor.name}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    color: '#9CA3AF',
                    lineHeight: 1.5,
                  }}
                >
                  {facultyAdvisor.department}
                  <br />
                  {facultyAdvisor.faculty}
                </p>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ─── JOIN CTA ─────────────────────────────────────────── */}
      <section
        style={{
          padding: '5rem 1.5rem',
          background: '#0D0D0D',
          borderTop: '1px solid rgba(220,38,38,0.08)',
          textAlign: 'center',
        }}
      >
        <FadeInSection>
          <h2
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              color: '#FFFFFF',
              marginBottom: '1rem',
              letterSpacing: '-0.05em',
            }}
          >
            Want to be part of{' '}
            <span style={{ color: '#DC2626' }}>the committee?</span>
          </h2>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              color: '#9CA3AF',
              fontSize: '0.9375rem',
              marginBottom: '2rem',
              maxWidth: '480px',
              margin: '0 auto 2rem',
              lineHeight: 1.7,
            }}
          >
            Elections for the next executive committee are held annually.
            Follow our social media channels to stay informed.
          </p>
          <Link to="/contact" className="btn-cyan">
            Get Involved
          </Link>
        </FadeInSection>
      </section>

    </div>
  )
}

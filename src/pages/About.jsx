import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Target, Eye, BookOpen, Users, Zap, Award } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import useMouseTilt from '../hooks/useMouseTilt'

function FadeInSection({ children, delay = 0 }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function TiltCard({ children, style = {} }) {
  const { ref, handlers } = useMouseTilt(5)
  return (
    <div ref={ref} {...handlers} style={{ height: '100%', willChange: 'transform', ...style }}>
      {children}
    </div>
  )
}

const objectives = [
  {
    icon: BookOpen,
    title: 'Uplift ICT Knowledge',
    description:
      'We keep members current with the latest industrial trends, emerging technologies, and best practices through curated programmes and expert-led sessions.',
    color: '#DC2626',
  },
  {
    icon: Zap,
    title: 'Develop Technical Skills',
    description:
      'Practical, hands-on workshops and bootcamps ensure members gain real-world technical competencies — from coding to cloud, design to data science.',
    color: '#DC2626',
  },
  {
    icon: Users,
    title: 'Build Industry Networks',
    description:
      "We connect our members to Sri Lanka's thriving IT industry — creating pathways to internships, careers, and collaborations with leading companies.",
    color: '#DC2626',
  },
]

const milestones = [
  { year: '2016', event: 'ARICT founded at the Faculty of Applied Sciences, RUSL' },
  { year: '2018', event: 'Launched the annual A/L ICT Student Empowerment Seminar' },
  { year: '2020', event: 'Introduced "Techy" — our monthly technical meetup series' },
  { year: '2022', event: 'Expanded industry partnerships with Sri Lankan tech companies' },
  { year: '2024', event: 'Reached 500+ active members across all departments' },
  { year: '2026', event: 'Launched the ARICT Annual Conference as a flagship event' },
]

const values = [
  { icon: Target, label: 'Innovation', desc: "Always exploring what's next in technology" },
  { icon: Users,  label: 'Community',  desc: 'Stronger together, growing as one' },
  { icon: Award,  label: 'Excellence', desc: 'High standards in everything we deliver' },
  { icon: Eye,    label: 'Transparency', desc: 'Open, accountable, and inclusive leadership' },
]

function AnimatedTimeline() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
      {milestones.map((m, i) => (
        <div
          key={m.year}
          style={{ display: 'flex', gap: '1.25rem', position: 'relative' }}
        >
          {/* Dot + line column */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.35, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#DC2626',
                boxShadow: '0 0 10px rgba(220,38,38,0.7)',
                flexShrink: 0,
                marginTop: '4px',
              }}
            />
            {i < milestones.length - 1 && (
              <motion.div
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.18 + 0.2, ease: 'easeOut' }}
                style={{
                  width: '1px',
                  flex: 1,
                  background: 'rgba(220,38,38,0.2)',
                  minHeight: '40px',
                  margin: '4px 0',
                  transformOrigin: 'top',
                }}
              />
            )}
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.18 + 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ paddingBottom: i < milestones.length - 1 ? '1.5rem' : '0' }}
          >
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: '0.875rem',
                color: '#DC2626',
                letterSpacing: '0.05em',
              }}
            >
              {m.year}
            </span>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
                color: '#9CA3AF',
                lineHeight: 1.6,
                marginTop: '0.2rem',
              }}
            >
              {m.event}
            </p>
          </motion.div>
        </div>
      ))}
    </div>
  )
}

export default function About() {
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
        <div style={{
          position: 'absolute', top: '-150px', right: '10%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#6B7280' }}>
              <Link to="/" style={{ color: '#6B7280', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')}
                onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}
              >Home</Link>
              <span>/</span>
              <span style={{ color: '#9CA3AF' }}>About</span>
            </div>

            <div className="overline" style={{ marginBottom: '1.25rem' }}>About ARICT</div>

            <h1 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFFFFF', lineHeight: 1.08, letterSpacing: '-0.06em', marginBottom: '1.5rem' }}>
              Empowering ICT enthusiasts
              <br />at{' '}
              <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Rajarata University.
              </span>
            </h1>

            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.125rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: '600px' }}>
              ARICT — the Association of Rajarata ICT — has been the heartbeat of
              technology culture at RUSL since 2016, uniting students passionate
              about ICT under one dynamic, community-driven society.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Mission */}
          <FadeInSection delay={0}>
            <TiltCard>
              <div className="feature-card spotlight-card" style={{ height: '100%', borderColor: 'rgba(220,38,38,0.22)', background: 'linear-gradient(135deg, rgba(220,38,38,0.05), #0D0D0D)' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(220,38,38,0.12)', border: '1px solid rgba(220,38,38,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Target size={24} color="#DC2626" />
                </div>
                <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.5rem', color: '#DC2626', marginBottom: '1rem' }}>Our Mission</h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: '#9CA3AF', lineHeight: 1.75 }}>
                  To uplift the knowledge of our members on Information & Communication Technology, make them aware of industrial trends, and provide a platform to develop both technical and soft skills through meaningful programmes and industry engagement.
                </p>
              </div>
            </TiltCard>
          </FadeInSection>

          {/* Vision */}
          <FadeInSection delay={0.15}>
            <TiltCard>
              <div className="feature-card spotlight-card" style={{ height: '100%', borderColor: 'rgba(220,38,38,0.22)', background: 'linear-gradient(135deg, rgba(220,38,38,0.05), #0D0D0D)' }}>
                <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: 'rgba(220,38,38,0.12)', border: '1px solid rgba(220,38,38,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <Eye size={24} color="#DC2626" />
                </div>
                <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.5rem', color: '#DC2626', marginBottom: '1rem' }}>Our Vision</h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: '#9CA3AF', lineHeight: 1.75 }}>
                  To be the leading ICT student community in Sri Lanka — a society that not only nurtures technically excellent graduates but also shapes responsible, innovative, and industry-ready ICT professionals who contribute meaningfully to the digital future of Sri Lanka and beyond.
                </p>
              </div>
            </TiltCard>
          </FadeInSection>
        </div>
      </section>

      {/* ─── OUR STORY + TIMELINE ─────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem', background: '#0D0D0D', borderTop: '1px solid rgba(220,38,38,0.08)', borderBottom: '1px solid rgba(220,38,38,0.08)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          <FadeInSection>
            <SectionHeader
              overline="Our Story"
              title="A decade of"
              titleAccent="tech community."
              subtitle="Founded within the Faculty of Applied Sciences at Rajarata University of Sri Lanka, ARICT started as a small gathering of ICT enthusiasts and has since grown into the university's most active student society."
              centered={false}
            />
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: '#9CA3AF', lineHeight: 1.8, marginTop: '1.5rem' }}>
              Over the years, ARICT has built lasting partnerships with Sri Lanka's technology industry, expanded its membership to over 500 students, and established programmes — like the A/L ICT Seminar and monthly Techy meetups — that have become integral to the tech education landscape of the region.
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: '#9CA3AF', lineHeight: 1.8, marginTop: '1rem' }}>
              ARICT membership is open to all undergraduates and academics at RUSL with an interest in ICT — from curious first-years to seasoned final-year specialists.
            </p>
          </FadeInSection>

          {/* Animated timeline */}
          <AnimatedTimeline />
        </div>
      </section>

      {/* ─── OBJECTIVES ───────────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader
              overline="Our Objectives"
              title="What drives"
              titleAccent="everything we do."
              subtitle="Three core pillars guide every event, workshop, and initiative that ARICT organises."
            />
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '4rem' }}>
            {objectives.map((obj, i) => {
              const Icon = obj.icon
              return (
                <FadeInSection key={obj.title} delay={i * 0.12}>
                  <TiltCard>
                    <div className="feature-card spotlight-card" style={{ height: '100%' }}>
                      <div style={{ width: '52px', height: '52px', borderRadius: '12px', background: `${obj.color}16`, border: `1px solid ${obj.color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                        <Icon size={22} color={obj.color} />
                      </div>
                      <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.125rem', color: '#FFFFFF', marginBottom: '0.75rem' }}>{obj.title}</h3>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9CA3AF', lineHeight: 1.75 }}>{obj.description}</p>
                    </div>
                  </TiltCard>
                </FadeInSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── VALUES GRID ──────────────────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: '#0D0D0D', borderTop: '1px solid rgba(220,38,38,0.08)', borderBottom: '1px solid rgba(220,38,38,0.08)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader overline="Our Values" title="What we" titleAccent="stand for." />
          </FadeInSection>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '3.5rem' }}>
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <FadeInSection key={v.label} delay={i * 0.1}>
                  <TiltCard>
                    <div className="feature-card spotlight-card" style={{ textAlign: 'center', padding: '2rem 1.5rem', height: '100%' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                        <Icon size={20} color="#DC2626" />
                      </div>
                      <h4 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1rem', color: '#FFFFFF', marginBottom: '0.4rem' }}>{v.label}</h4>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#9CA3AF', lineHeight: 1.6 }}>{v.desc}</p>
                    </div>
                  </TiltCard>
                </FadeInSection>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── FACULTY AFFILIATION ──────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <FadeInSection>
            <div className="overline" style={{ justifyContent: 'center', marginBottom: '1.5rem' }}>Affiliation</div>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#FFFFFF', lineHeight: 1.2, letterSpacing: '-0.05em', marginBottom: '1.25rem' }}>
              Proudly affiliated with the{' '}
              <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Faculty of Applied Sciences
              </span>
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: '#9CA3AF', lineHeight: 1.75, marginBottom: '2.5rem' }}>
              ARICT operates under the Faculty of Applied Sciences at Rajarata University of Sri Lanka (RUSL), located in Mihintale, North Central Province. Our work is guided by the faculty's commitment to academic excellence and practical ICT education.
            </p>

            <div
              className="feature-card spotlight-card"
              style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1.75rem 2.5rem' }}
            >
              <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.25rem', color: '#FFFFFF' }}>
                Rajarata University of Sri Lanka
              </span>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9CA3AF' }}>
                Faculty of Applied Sciences · Mihintale, Sri Lanka
              </span>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8rem', color: '#DC2626', marginTop: '0.25rem' }}>
                aps.rjt.ac.lk
              </span>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 1.5rem', background: '#0D0D0D', borderTop: '1px solid rgba(220,38,38,0.08)', textAlign: 'center' }}>
        <FadeInSection>
          <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)', color: '#FFFFFF', marginBottom: '1rem', letterSpacing: '-0.05em' }}>
            Become part of the{' '}
            <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ARICT family.
            </span>
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', color: '#9CA3AF', fontSize: '1rem', marginBottom: '2rem' }}>
            Open to all undergraduates and academics at RUSL interested in ICT.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn-cyan">Get in Touch <ArrowRight size={16} /></Link>
            <Link to="/events" className="btn-outline">See Our Events</Link>
          </div>
        </FadeInSection>
      </section>

    </div>
  )
}

import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import {
  ArrowRight,
  BookOpen,
  Users,
  Zap,
  Star,
} from 'lucide-react'

import HeroVisual from '../components/HeroVisual'
import StatsBar from '../components/StatsBar'
import Marquee from '../components/Marquee'
import SectionHeader from '../components/SectionHeader'
import EventCard from '../components/EventCard'
import TeamCard from '../components/TeamCard'
import useMouseTilt from '../hooks/useMouseTilt'
import { events } from '../data/events'
import { teamMembers } from '../data/team'

const HERO_WORDS = ['Curiosity.', 'Innovation.', 'Impact.']

const whatWeDo = [
  {
    icon: BookOpen,
    title: 'Workshops & Training',
    description:
      'Hands-on technical workshops and training sessions led by industry professionals and academics, covering everything from web development to machine learning.',
    color: '#DC2626',
  },
  {
    icon: Zap,
    title: 'Techy Meetups',
    description:
      "Our flagship monthly technical meetup series — \"Techy\" — where members explore the latest industry trends, emerging technologies, and share insights with peers.",
    color: '#DC2626',
  },
  {
    icon: Users,
    title: 'Industry Networking',
    description:
      "We bridge the gap between academia and industry, giving ARICT members access to corporate professionals, internship opportunities, and a growing network across Sri Lanka's tech sector.",
    color: '#DC2626',
  },
]

function FadeInSection({ children, delay = 0 }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function TiltCard({ item }) {
  const { ref, handlers } = useMouseTilt(7)
  const [hovered, setHovered] = useState(false)
  const Icon = item.icon

  return (
    <div
      ref={ref}
      {...handlers}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); handlers.onMouseLeave() }}
      className="feature-card"
      style={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        willChange: 'transform',
      }}
    >
      {/* Decorative corner accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '80px', height: '80px',
        background: `radial-gradient(circle at top right, ${item.color}15, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '12px',
          background: `${item.color}16`,
          border: `1px solid ${item.color}28`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.5rem',
          boxShadow: hovered ? `0 0 20px ${item.color}30` : 'none',
          transition: 'box-shadow 0.3s',
        }}
      >
        <Icon size={22} color={item.color} />
      </div>

      <h3
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: '1.1875rem',
          color: '#FFFFFF',
          marginBottom: '0.75rem',
        }}
      >
        {item.title}
      </h3>
      <p
        style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: '0.9rem',
          color: '#9CA3AF',
          lineHeight: 1.7,
        }}
      >
        {item.description}
      </p>
    </div>
  )
}

export default function Home() {
  const previewEvents = events.slice(0, 3)
  const previewTeam   = teamMembers.filter(m => m.featured)
  const [wordIdx, setWordIdx] = useState(0)

  // Cycle hero accent word every 3s
  useEffect(() => {
    const id = setInterval(() => setWordIdx(i => (i + 1) % HERO_WORDS.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ background: '#000000' }}>

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        className="bg-dot-grid"
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Ambient orbs */}
        <div style={{
          position: 'absolute', top: '-200px', left: '-200px',
          width: '700px', height: '700px',
          background: 'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-100px', right: '20%',
          width: '500px', height: '500px',
          background: 'radial-gradient(circle, rgba(220,38,38,0.06) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        <div
          className="hero-grid"
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '4rem 1.5rem',
            width: '100%',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '4rem',
            alignItems: 'center',
          }}
        >
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Star badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 1rem',
                borderRadius: '100px',
                background: 'rgba(220,38,38,0.08)',
                border: '1px solid rgba(220,38,38,0.2)',
                marginBottom: '1.75rem',
              }}
            >
              <Star size={12} fill="#DC2626" color="#DC2626" />
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 300,
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#DC2626',
                }}
              >
                Rajarata University ICT Society
              </span>
            </motion.div>

            {/* Headline with rotating word */}
            <h1
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: 'clamp(2.75rem, 5.5vw, 4.5rem)',
                color: '#FFFFFF',
                lineHeight: 1.05,
                letterSpacing: '-0.06em',
                marginBottom: '1.5rem',
              }}
            >
              Where Technology
              <br />
              Meets{' '}
              <span style={{ display: 'inline-block', minWidth: '6ch', position: 'relative' }}>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      display: 'inline-block',
                      background: 'linear-gradient(135deg, #DC2626 0%, #FF6B6B 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {HERO_WORDS[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.125rem',
                color: '#9CA3AF',
                lineHeight: 1.7,
                maxWidth: '480px',
                marginBottom: '2.5rem',
              }}
            >
              ARICT is the official ICT society at Rajarata University of Sri Lanka —
              empowering tech enthusiasts with workshops, mentorship, and industry
              connections that turn knowledge into careers.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <Link to="/events" className="btn-cyan">
                Explore Events <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn-outline">
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: floating panels */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroVisual />
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .hero-grid { grid-template-columns: 1fr !important; }
            .hero-visual { display: none !important; }
          }
        `}</style>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────── */}
      <StatsBar />

      {/* ─── MARQUEE ──────────────────────────────────────────── */}
      <Marquee />

      {/* ─── WHAT WE DO ───────────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <SectionHeader
              overline="What We Do"
              title="Bridging knowledge"
              titleAccent="and industry."
              subtitle="From beginner-friendly workshops to deep-dive technical sessions, ARICT provides every member with the tools, community, and exposure to thrive in the technology sector."
            />
          </FadeInSection>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.5rem',
              marginTop: '4rem',
            }}
          >
            {whatWeDo.map((item, i) => (
              <FadeInSection key={item.title} delay={i * 0.1}>
                <TiltCard item={item} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EVENTS PREVIEW ───────────────────────────────────── */}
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
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.5rem',
                marginBottom: '3.5rem',
              }}
            >
              <SectionHeader
                overline="Latest Events"
                title="Stay in the"
                titleAccent="loop."
                subtitle="From technical meetups to industry seminars — there's always something happening at ARICT."
                centered={false}
              />
              <Link
                to="/events"
                className="btn-outline"
                style={{ whiteSpace: 'nowrap', flexShrink: 0, alignSelf: 'flex-end' }}
              >
                View All Events <ArrowRight size={15} />
              </Link>
            </div>
          </FadeInSection>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {previewEvents.map((event, i) => (
              <FadeInSection key={event.id} delay={i * 0.1}>
                <EventCard event={event} />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM PREVIEW ─────────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <FadeInSection>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.5rem',
                marginBottom: '3.5rem',
              }}
            >
              <SectionHeader
                overline="The Team"
                title="Meet the people"
                titleAccent="behind ARICT."
                subtitle="Our executive committee is a passionate group of ICT students driving the society forward."
                centered={false}
              />
              <Link
                to="/team"
                className="btn-outline"
                style={{ whiteSpace: 'nowrap', flexShrink: 0, alignSelf: 'flex-end' }}
              >
                Meet the Team <ArrowRight size={15} />
              </Link>
            </div>
          </FadeInSection>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {previewTeam.map((member, i) => (
              <FadeInSection key={member.id} delay={i * 0.1}>
                <TeamCard member={member} large />
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────── */}
      <section
        style={{
          padding: '6rem 1.5rem',
          background: 'linear-gradient(135deg, #0D0D0D 0%, #000000 50%, #0D0D0D 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 8s ease infinite',
          borderTop: '1px solid rgba(220,38,38,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow behind CTA */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          width: '700px', height: '350px',
          background: 'radial-gradient(ellipse, rgba(220,38,38,0.12) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        {/* Decorative large number */}
        <div style={{
          position: 'absolute', right: '-2rem', top: '50%', transform: 'translateY(-50%)',
          fontFamily: 'Inter, sans-serif', fontWeight: 300,
          fontSize: 'clamp(8rem, 18vw, 16rem)',
          color: 'rgba(220,38,38,0.04)',
          letterSpacing: '-0.1em', lineHeight: 1,
          userSelect: 'none', pointerEvents: 'none',
        }}>
          01
        </div>

        <FadeInSection>
          <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <h2
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 300,
                fontSize: 'clamp(1.875rem, 4vw, 3rem)',
                color: '#FFFFFF',
                lineHeight: 1.1,
                letterSpacing: '-0.05em',
                marginBottom: '1.25rem',
              }}
            >
              Ready to level up your{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #DC2626 0%, #FF6B6B 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                ICT skills?
              </span>
            </h2>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.0625rem',
                color: '#9CA3AF',
                lineHeight: 1.7,
                marginBottom: '2.5rem',
              }}
            >
              Join ARICT and become part of the most active ICT community at
              Rajarata University. Workshops, networking, and opportunities await.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn-cyan">
                Join ARICT <ArrowRight size={16} />
              </Link>
              <Link to="/events" className="btn-outline">
                Upcoming Events
              </Link>
            </div>
          </div>
        </FadeInSection>
      </section>

    </div>
  )
}

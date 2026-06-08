import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Mail, Send, CheckCircle } from 'lucide-react'
import { FaFacebook, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import SectionHeader from '../components/SectionHeader'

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

// Floating-label input wrapper
function FloatField({ label, type = 'text', name, value, onChange, required, multiline }) {
  const Tag = multiline ? 'textarea' : 'input'
  return (
    <div className="float-label-wrap">
      <Tag
        type={multiline ? undefined : type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder=" "
        required={required}
        className="form-input"
        style={multiline ? { minHeight: '140px', resize: 'vertical' } : {}}
      />
      <label>{label}{required ? ' *' : ''}</label>
    </div>
  )
}

// Confetti particle for success state
const CONFETTI_COLORS = ['#DC2626', '#FF6B6B', '#FFFFFF', '#9CA3AF', '#FF8C8C']
const confettiItems = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 240,
  y: -(Math.random() * 160 + 40),
  rotate: Math.random() * 360,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  size: Math.random() * 8 + 6,
}))

const contactInfo = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Faculty of Applied Sciences\nRajarata University of Sri Lanka\nMihintale 50300, Sri Lanka',
    color: '#DC2626',
    link: null,
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'arict@rjt.ac.lk',
    color: '#DC2626',
    link: 'mailto:arict@rjt.ac.lk',
  },
]

const socials = [
  { icon: FaFacebook,   label: 'Facebook',  handle: '@arict.rjt', href: 'https://www.facebook.com/arict.rjt/', color: '#DC2626' },
  { icon: FaLinkedinIn, label: 'LinkedIn',  handle: 'arict',      href: 'https://lk.linkedin.com/company/arict', color: '#DC2626' },
  { icon: FaInstagram,  label: 'Instagram', handle: '@arict.rjt', href: '#', color: '#DC2626' },
]

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 6000)
    }, 1500)
  }

  return (
    <div style={{ background: '#000000', paddingTop: '72px' }}>

      {/* ─── PAGE HERO ────────────────────────────────────────── */}
      <section
        className="bg-dot-grid"
        style={{ padding: '6rem 1.5rem 5rem', position: 'relative', overflow: 'hidden', borderBottom: '1px solid rgba(220,38,38,0.08)' }}
      >
        <div style={{ position: 'absolute', top: '-120px', right: '15%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(220,38,38,0.07) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: '#6B7280' }}>
              <Link to="/" style={{ color: '#6B7280', textDecoration: 'none' }} onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')} onMouseLeave={e => (e.currentTarget.style.color = '#6B7280')}>Home</Link>
              <span>/</span>
              <span style={{ color: '#9CA3AF' }}>Contact</span>
            </div>

            <div className="overline" style={{ marginBottom: '1.25rem' }}>Get in Touch</div>

            <h1 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: '#FFFFFF', lineHeight: 1.08, letterSpacing: '-0.06em', marginBottom: '1.5rem' }}>
              {"We'd love to"}{' '}
              <span style={{ background: 'linear-gradient(135deg, #DC2626, #FF6B6B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                hear from you.
              </span>
            </h1>

            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: '#9CA3AF', lineHeight: 1.7, maxWidth: '520px' }}>
              Whether you want to join ARICT, propose an event, discuss a partnership, or just say hello — reach out and we'll get back to you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT SPLIT ────────────────────────────────────── */}
      <section style={{ padding: '7rem 1.5rem' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '3.5rem', alignItems: 'start' }}>

          {/* ── Left: Form ── */}
          <FadeInSection>
            <h2 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.375rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>Send us a message</h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: '#9CA3AF', marginBottom: '2rem', lineHeight: 1.6 }}>
              Fill in the form below and we'll respond within 1–2 business days.
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                /* ── Success state with confetti ── */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{ position: 'relative', overflow: 'visible' }}
                >
                  {/* Confetti particles */}
                  {confettiItems.map(p => (
                    <motion.div
                      key={p.id}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0, rotate: 0 }}
                      animate={{ opacity: 0, x: p.x, y: p.y, scale: 1, rotate: p.rotate }}
                      transition={{ duration: 1.2, delay: p.id * 0.04, ease: 'easeOut' }}
                      style={{
                        position: 'absolute',
                        top: '50%', left: '50%',
                        width: p.size, height: p.size,
                        borderRadius: '2px',
                        background: p.color,
                        pointerEvents: 'none',
                        zIndex: 10,
                      }}
                    />
                  ))}

                  <div
                    style={{
                      background: 'rgba(220,38,38,0.08)',
                      border: '1px solid rgba(220,38,38,0.3)',
                      borderRadius: '12px',
                      padding: '2.5rem',
                      textAlign: 'center',
                    }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.15 }}
                      style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}
                    >
                      <CheckCircle size={48} color="#DC2626" />
                    </motion.div>
                    <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>Message sent!</h3>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9CA3AF' }}>
                      Thanks for reaching out — we'll be in touch shortly.
                    </p>
                  </div>
                </motion.div>
              ) : (
                /* ── Form ── */
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  {/* Name + Email row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <FloatField label="Full Name" name="name" value={form.name} onChange={handleChange} required />
                    <FloatField label="Email Address" type="email" name="email" value={form.email} onChange={handleChange} required />
                  </div>

                  <FloatField label="Subject" name="subject" value={form.subject} onChange={handleChange} required />
                  <FloatField label="Your Message" name="message" value={form.message} onChange={handleChange} required multiline />

                  <button
                    type="submit"
                    className="btn-cyan"
                    disabled={loading}
                    style={{ alignSelf: 'flex-start', opacity: loading ? 0.75 : 1, cursor: loading ? 'wait' : 'pointer', minWidth: '160px', justifyContent: 'center' }}
                  >
                    {loading ? (
                      <><span className="spinner" /> Sending…</>
                    ) : (
                      <>Send Message <Send size={15} /></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </FadeInSection>

          {/* ── Right: Info + socials ── */}
          <FadeInSection delay={0.12}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {contactInfo.map(({ icon: Icon, label, value, color, link }) => (
                <div key={label} className="feature-card spotlight-card" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: `${color}14`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={18} color={color} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '0.8125rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: color, marginBottom: '0.4rem' }}>{label}</div>
                      {link ? (
                        <a href={link} style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: '#FFFFFF', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => (e.currentTarget.style.color = '#DC2626')} onMouseLeave={e => (e.currentTarget.style.color = '#FFFFFF')}>{value}</a>
                      ) : (
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', color: '#9CA3AF', lineHeight: 1.65, whiteSpace: 'pre-line' }}>{value}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {/* Social media */}
              <div className="feature-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, fontSize: '0.8125rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#DC2626', marginBottom: '1.25rem' }}>Follow ARICT</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {socials.map(({ icon: Icon, label, handle, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', textDecoration: 'none', padding: '0.75rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s, border-color 0.2s, transform 0.2s' }}
                      onMouseEnter={e => { e.currentTarget.style.background = `${color}0C`; e.currentTarget.style.borderColor = `${color}25`; e.currentTarget.style.transform = 'translateX(4px)' }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'translateX(0)' }}
                    >
                      <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: `${color}15`, border: `1px solid ${color}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Icon size={16} color={color} />
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 400, fontSize: '0.875rem', color: '#FFFFFF' }}>{label}</div>
                        <div style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.775rem', color: '#9CA3AF' }}>{handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

    </div>
  )
}

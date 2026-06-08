import { useState, useEffect, useRef } from 'react'
import { gsap } from '../gsap/index'
import { Sun, Moon } from 'lucide-react'
import arictLogoDark from '../assets/arict-logo-white.png'
import arictLogoLight from '../assets/arict-logo.png'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('arict-theme-v2')
    return saved ? saved !== 'light' : false
  })
  const navRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    localStorage.setItem('arict-theme-v2', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    /* ── Scroll state for background change ── */
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    /* ── GSAP entrance: slide down from above ── */
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -72, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', delay: 0.12 }
      )

      /* Nav links: subtle stagger on entrance */
      gsap.fromTo(
        '.nav-pill',
        { opacity: 0, y: -12 },
        {
          opacity: 1, y: 0,
          duration: 0.45, stagger: 0.06,
          ease: 'power2.out', delay: 0.4,
        }
      )
    }, navRef)

    return () => {
      window.removeEventListener('scroll', onScroll)
      ctx.revert()
    }
  }, [])

  return (
    <nav
      ref={navRef}
      className="nav"
      style={{
        background: dark
          ? 'rgba(10, 10, 10, 0.55)'
          : 'rgba(244, 241, 236, 0.55)',
        backdropFilter: 'blur(18px) saturate(160%)',
        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
        borderBottom: `1px solid ${dark ? 'rgba(244,241,236,0.08)' : 'rgba(10,10,10,0.08)'}`,
        transition: 'background 0.35s ease, border-color 0.35s ease',
      }}
    >
      {/* Left */}
      <div className="nav-left">
        <a href="#" className="nav-logo" aria-label="ARICT Home">
          <img src={dark ? arictLogoDark : arictLogoLight} alt="ARICT" />
        </a>
      </div>

      {/* Centre pills */}
      <div className="nav-center">
        <a className="nav-pill" href="#about">About</a>
        <a className="nav-pill" href="#work">What we do</a>
        <a className="nav-pill" href="#events">Events</a>
        <a className="nav-pill" href="#team">Team</a>
      </div>

      {/* Right */}
      <div className="nav-right">
        <button
          className="nav-theme-btn"
          onClick={() => setDark(d => !d)}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={14} /> : <Moon size={14} />}
        </button>
        <a className="nav-pill accent" href="#join">Join ARICT →</a>
      </div>
    </nav>
  )
}

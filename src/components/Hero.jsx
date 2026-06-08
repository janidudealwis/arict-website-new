/* Hero — interactive editorial poster
   Depth through ghost text · Atmosphere via red glow ·
   GSAP timeline on load · Parallax on scroll · Touch on every letter */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../gsap/index'

function Marquee() {
  const items = [
    'Association of Rajarata ICT',
    'Faculty of Applied Sciences',
    'Workshops · Mentorship · Talks',
    'Techy Meet-ups',
    'A/L ICT Seminar',
    'Rajarata University of Sri Lanka',
  ]
  const stream = [...items, ...items, ...items]
  return (
    <div className="h-marquee">
      <div className="h-marquee-track">
        {stream.map((t, i) => (
          <span key={i}>
            {t}&nbsp;&nbsp;<span className="h-dot-accent">◆</span>&nbsp;&nbsp;
          </span>
        ))}
      </div>
    </div>
  )
}

/* Five letters — each one independently hoverable */
const LETTERS = ['A', 'R', 'I', 'C', 'T']

export default function Hero() {
  const nameRef   = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── 1. Set initial states before first paint ── */
      gsap.set('.h-ghost',      { opacity: 0 })
      gsap.set('.h-glow',       { opacity: 0 })
      gsap.set(['.h-tl', '.h-tr'], { opacity: 0 })
      gsap.set('.h-preline',    { opacity: 0, y: 28 })
      gsap.set('.h-name-letter',{ opacity: 0, y: 44, scale: 0.88 })
      gsap.set('.h-reg',        { opacity: 0 })
      gsap.set('.h-rule',       { scaleX: 0, transformOrigin: 'left center' })
      gsap.set('.h-tagline',    { opacity: 0, y: 18 })
      gsap.set('.h-cta-wrap',   { opacity: 0, y: 18 })
      gsap.set('.h-right-panel',{ opacity: 0, x: 40 })
      gsap.set('.h-foot',       { opacity: 0, y: 14 })
      gsap.set('.h-marquee',    { opacity: 0, y: 10 })

      /* ── 2. Orchestrated load timeline ── */
      const tl = gsap.timeline()

      tl
        /* atmosphere fades in first — sets the stage */
        .to('.h-ghost', {
          opacity: 1, duration: 1.4, ease: 'power2.out',
        }, 0)
        .to('.h-glow', {
          opacity: 1, duration: 1.8, ease: 'power1.out',
        }, 0.1)

        /* corner metadata slides in from their edges */
        .to('.h-tl', {
          opacity: 1, x: 0, duration: 0.55, ease: 'power3.out',
        }, 0.28)
        .to('.h-tr', {
          opacity: 1, x: 0, duration: 0.55, ease: 'power3.out',
        }, 0.35)

        /* pre-line slides up */
        .to('.h-preline', {
          opacity: 1, y: 0, duration: 0.72, ease: 'power3.out',
        }, 0.45)

        /* letters pop up one by one with a spring */
        .to('.h-name-letter', {
          opacity: 1, y: 0, scale: 1,
          duration: 0.58, stagger: 0.068,
          ease: 'back.out(1.6)',
        }, 0.52)

        /* ® fades in */
        .to('.h-reg', {
          opacity: 1, duration: 0.4, ease: 'power2.out',
        }, 0.95)

        /* crimson rule wipes from left */
        .to('.h-rule', {
          scaleX: 1, duration: 0.85, ease: 'power3.inOut',
        }, 1.0)

        /* tagline fades up */
        .to('.h-tagline', {
          opacity: 1, y: 0, duration: 0.68, ease: 'power3.out',
        }, 1.12)

        /* CTA button enters */
        .to('.h-cta-wrap', {
          opacity: 1, y: 0, duration: 0.72, ease: 'power3.out',
        }, 1.28)

        /* bottom bar fades up */
        .to('.h-foot', {
          opacity: 1, y: 0, duration: 0.58, ease: 'power3.out',
        }, 1.18)

        /* right stats panel slides in */
        .to('.h-right-panel', {
          opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
        }, 1.22)

        /* marquee slides up */
        .to('.h-marquee', {
          opacity: 1, y: 0, duration: 0.55, ease: 'power3.out',
        }, 1.35)

        /* scroll indicator fades in + line grows */
        .to('.h-scroll-ind', {
          opacity: 0.4, duration: 0.7, ease: 'power2.out',
        }, 1.5)
        .to('.h-scroll-line', {
          scaleY: 1, duration: 1.1, ease: 'power3.out',
        }, 1.55)

      /* ── 3. Scroll parallax (scrub) ── */

      /* Ghost drifts up faster than page scroll */
      gsap.to('.h-ghost', {
        y: -170, ease: 'none',
        scrollTrigger: {
          trigger: '.h-poster',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.6,
        },
      })

      /* Glow drifts at a slower rate */
      gsap.to('.h-glow', {
        y: -70, ease: 'none',
        scrollTrigger: {
          trigger: '.h-poster',
          start: 'top top',
          end: 'bottom top',
          scrub: 2.2,
        },
      })

      /* Main wordmark parallax */
      if (nameRef.current) {
        gsap.to(nameRef.current, {
          y: -55, ease: 'none',
          scrollTrigger: {
            trigger: '.h-poster',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }

      /* ── 4. Subtle hero exit: body fades + scales as it leaves viewport ── */
      gsap.to('.h-body', {
        opacity: 0, scale: 0.97, ease: 'none',
        scrollTrigger: {
          trigger: '.h-poster',
          start: '60% top',
          end: 'bottom top',
          scrub: 1,
        },
      })

    }) // end gsap.context

    /* ── 5. Custom cursor follower ── */
    const cursor = cursorRef.current
    let rafId

    const onMove = (e) => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (!cursor) return
        cursor.style.left = e.clientX + 'px'
        cursor.style.top  = e.clientY + 'px'
        cursor.classList.add('active')
      })
    }

    const onLeave = () => cursor?.classList.remove('active')

    const poster = document.querySelector('.h-poster')
    poster?.addEventListener('mousemove', onMove)
    poster?.addEventListener('mouseleave', onLeave)

    return () => {
      ctx.revert()
      poster?.removeEventListener('mousemove', onMove)
      poster?.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <header className="h-poster">

      {/* ── Tracking cursor (hidden on mobile) ── */}
      <div className="h-cursor" ref={cursorRef} aria-hidden="true" />

      {/* ── Background atmosphere ── */}
      <div className="h-ghost" aria-hidden="true">ARICT</div>
      <div className="h-glow"  aria-hidden="true" />


      {/* ── Top-left: GPS coordinates of RUSL ── */}
      <div className="h-corner h-tl" aria-hidden="true">
        <div className="h-coords">
          <span>↑ 8.3639°N</span>
          <span>→ 80.4994°E</span>
        </div>
      </div>

      {/* ── Top-right corner metadata ── */}
      <div className="h-corner h-tr">
        <span>EST. 2018</span>
        <span className="h-sep">·</span>
        <span>v6.0</span>
      </div>

      {/* ── Main typographic block ── */}
      <div className="h-body">

        {/* Whispered pre-line */}
        <div className="h-preline">
          <span className="h-arrows" aria-hidden="true">← ← ←</span>
          <span className="h-preline-label">BY · ARICT · SOCIETY</span>
        </div>

        {/* THE name — split into hoverable letters */}
        <h1 className="h-name" ref={nameRef} aria-label="ARICT">
          {LETTERS.map((letter, i) => (
            <span
              key={letter}
              className="h-name-letter"
              style={{ '--i': i }}
              aria-hidden="true"
            >
              {letter}
            </span>
          ))}
          <sup className="h-reg" aria-hidden="true">®</sup>
        </h1>

        {/* Crimson rule — wipes in on load */}
        <div className="h-rule" aria-hidden="true" />

        {/* One-line tagline */}
        <p className="h-tagline">
          Association of Rajarata Information &amp; Communication Technology
          <span className="h-sep-lg">—</span>
          Faculty of Applied Sciences · RUSL
        </p>

        {/* Primary CTA */}
        <div className="h-cta-wrap">
          <a className="h-cta-main" href="#join">
            Join ARICT <span className="h-cta-arrow">→</span>
          </a>
          <span className="h-cta-note">Open enrollment · No experience needed</span>
        </div>
      </div>

      {/* ── Right side stats panel ── */}
      <div className="h-right-panel" aria-hidden="true">
        <div className="h-rp-item">
          <span className="h-rp-num">320<span className="h-rp-plus">+</span></span>
          <span className="h-rp-label">Members</span>
        </div>
        <div className="h-rp-divider" />
        <div className="h-rp-item">
          <span className="h-rp-num">50<span className="h-rp-plus">+</span></span>
          <span className="h-rp-label">Events</span>
        </div>
        <div className="h-rp-divider" />
        <div className="h-rp-item">
          <span className="h-rp-num">06</span>
          <span className="h-rp-label">Years Active</span>
        </div>
        <div className="h-rp-divider" />
        <div className="h-rp-item">
          <span className="h-rp-num">04</span>
          <span className="h-rp-label">Domains</span>
        </div>
      </div>

      {/* ── Bottom bar: location + CTA ── */}
      <div className="h-foot">
        <span className="h-foot-left">
          <span className="h-live-dot" aria-hidden="true" />
          Mihintale · 50300 LK · A—001 / RUSL
        </span>
        <div className="h-foot-right">
          <span className="h-members">320+ members</span>
        </div>
      </div>

      {/* ── Marquee as section separator ── */}
      <Marquee />
    </header>
  )
}

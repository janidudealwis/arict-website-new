import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap/index'
import Navbar   from './components/Navbar'
import Hero     from './components/Hero'
import About    from './components/About'
import WhatWeDo from './components/WhatWeDo'
import Events   from './components/Events'
import Stats    from './components/Stats'
import Team     from './components/Team'
import CTA      from './components/CTA'
import Footer   from './components/Footer'

export default function App() {
  const progressRef = useRef(null)

  useEffect(() => {
    /* ── Lenis smooth scroll ── */
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)

    /* ── Scroll progress bar ── */
    const bar = progressRef.current
    const onProgress = ({ scroll, limit }) => {
      if (bar && limit > 0) bar.style.transform = `scaleX(${scroll / limit})`
    }
    lenis.on('scroll', onProgress)

    /* ── GSAP ScrollTrigger: snappy per-element-type reveals ── */
    const ctx = gsap.context(() => {
      const snap = (el) => ({ trigger: el, start: 'top 85%', toggleActions: 'play none none none' })

      /* Pillar cards + flagship event: individual triggers */
      gsap.utils.toArray('.pillar, .event-card.flagship').forEach((el) => {
        const d = parseInt(el.dataset.stagger || 0) * 0.065
        gsap.fromTo(el,
          { opacity: 0, y: 30, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.48, delay: d, ease: 'back.out(1.3)', scrollTrigger: snap(el) }
        )
      })

      /* Team cards: single trigger on the grid so all 8 fire as one staggered wave */
      const teamGrid = document.querySelector('.team-grid')
      if (teamGrid) {
        const members = gsap.utils.toArray('.member', teamGrid)
        gsap.set(members, { opacity: 0, y: 36, scale: 0.93 })
        gsap.to(members, {
          opacity: 1, y: 0, scale: 1,
          duration: 0.45,
          stagger: { each: 0.07, from: 'start' },
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: teamGrid,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        })
      }

      /* Events right column: slides in from the right */
      gsap.utils.toArray('.events-right').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, x: 28 },
          { opacity: 1, x: 0, duration: 0.5, delay: 0.07, ease: 'power4.out', scrollTrigger: snap(el) }
        )
      })

      /* Stats: quick vertical drop */
      gsap.utils.toArray('.stat').forEach((el) => {
        const d = parseInt(el.dataset.stagger || 0) * 0.055
        gsap.fromTo(el,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, delay: d, ease: 'power4.out', scrollTrigger: snap(el) }
        )
      })

      /* Everything else with .reveal: fast fade + slide */
      gsap.utils.toArray('.reveal').forEach((el) => {
        if (el.matches('.pillar, .member, .event-card, .events-right, .stat')) return // .member handled by grid trigger
        const d = parseInt(el.dataset.stagger || 0) * 0.07
        gsap.fromTo(el,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.55, delay: d, ease: 'power4.out', scrollTrigger: snap(el) }
        )
      })
    })

    return () => {
      ctx.revert()
      lenis.destroy()
      gsap.ticker.remove((time) => lenis.raf(time * 1000))
    }
  }, [])

  return (
    <>
      {/* Thin crimson line that fills as you scroll */}
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <Navbar />
      <Hero />
      <About />
      <WhatWeDo />
      <Events />
      <Stats />
      <Team />
      <CTA />
      <Footer />
    </>
  )
}

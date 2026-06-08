import { useEffect, useRef } from 'react'
import { gsap } from '../gsap/index'

export default function CTA() {
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = {
        trigger: ctaRef.current,
        start: 'top 78%',
        toggleActions: 'play none none none',
      }

      /* Top meta bar */
      gsap.fromTo(
        '.cta-meta',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', scrollTrigger: trigger }
      )

      /* Each title line bursts up individually */
      const lines = ctaRef.current.querySelectorAll('.cta-title > div')
      gsap.fromTo(
        lines,
        { opacity: 0, y: 80, skewX: -5 },
        {
          opacity: 1, y: 0, skewX: 0,
          duration: 0.9, stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: trigger,
          delay: 0.1,
        }
      )

      /* Divider wipes in */
      gsap.fromTo(
        '.cta-divider',
        { scaleX: 0, transformOrigin: 'center' },
        { scaleX: 1, duration: 0.7, ease: 'power3.inOut', scrollTrigger: trigger, delay: 0.55 }
      )

      /* Sub-text fades up */
      gsap.fromTo(
        '.cta-sub',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', scrollTrigger: trigger, delay: 0.65 }
      )

      /* Buttons: scale in from slightly smaller */
      gsap.fromTo(
        '.cta-action .cta-button',
        { opacity: 0, y: 24, scale: 0.94 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.65, stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: trigger,
          delay: 0.75,
        }
      )
    }, ctaRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="cta" id="join" ref={ctaRef}>
      {/* Top metadata bar */}
      <div className="cta-meta">
        <span className="cta-meta-num">/05</span>
        <div className="cta-eyebrow">◆ MEMBERSHIP — OPEN YEAR ROUND ◆</div>
        <span className="cta-meta-stat">320<span className="cta-meta-plus">+</span> members</span>
      </div>

      <div className="cta-title">
        <div>BECOME PART OF</div>
        <div><span className="red">ARICT.</span></div>
      </div>

      {/* Rule + supporting line */}
      <div className="cta-divider" />
      <p className="cta-sub">
        Free to join · Open to all undergraduates · Faculty of Applied Sciences, RUSL
      </p>

      <div className="cta-action">
        <a className="cta-button alt" href="mailto:arict@rjt.ac.lk">
          <span>Join the society →</span>
        </a>
        <a className="cta-button" href="#events">
          <span>View events</span>
        </a>
      </div>
    </section>
  )
}

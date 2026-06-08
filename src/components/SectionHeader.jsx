/**
 * SectionHeader — brutalist oversized display title + section number
 * title: Array of { text, underscore? }
 * number: string e.g. "/01"
 *
 * Owns its own GSAP ScrollTrigger (no .reveal needed).
 */
import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../gsap/index'

export default function SectionHeader({ title, number }) {
  const headerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el      = headerRef.current
      const lines   = el.querySelectorAll('.s-title > div')
      const numEl   = el.querySelector('.s-number')
      const trigger = { trigger: el, start: 'top 86%', toggleActions: 'play none none none' }

      /* Title lines: stagger up with a small skew */
      gsap.fromTo(
        lines,
        { opacity: 0, y: 40, skewX: -5 },
        { opacity: 1, y: 0, skewX: 0, duration: 0.62, stagger: 0.08, ease: 'power4.out', scrollTrigger: trigger }
      )

      /* Section number: slides in from the right */
      gsap.fromTo(
        numEl,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.5, ease: 'power4.out', delay: 0.08, scrollTrigger: trigger }
      )

      /* Rule below header (if present) */
      const rule = el.nextElementSibling?.classList.contains('s-rule')
        ? el.nextElementSibling : null
      if (rule) {
        gsap.fromTo(
          rule,
          { scaleX: 0, transformOrigin: 'left' },
          { scaleX: 1, duration: 0.8, ease: 'power3.inOut', scrollTrigger: trigger }
        )
      }
    }, headerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="s-header" ref={headerRef}>
      <div className="s-title">
        {title.map((line, i) => (
          <div key={i}>
            {line.underscore
              ? <span className="underscore">{line.text}</span>
              : <span>{line.text}</span>}
          </div>
        ))}
      </div>
      <div className="s-number">{number}</div>
    </div>
  )
}

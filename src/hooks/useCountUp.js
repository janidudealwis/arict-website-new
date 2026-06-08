import { useState, useEffect, useRef } from 'react'

/**
 * Animates a number from 0 to `end` over `duration` ms.
 * Only starts when `inView` becomes true (fires once).
 *
 * @param {number}   end      - Target number
 * @param {number}   duration - Animation duration in ms (default 1800)
 * @param {boolean}  inView   - Trigger flag; animation starts when true
 * @param {string}   suffix   - Appended to the return string (default '+')
 * @param {Function} format   - Optional (count, suffix) => string override.
 *                              When provided, return value is format(count, suffix).
 *                              When null, returns `${count}${suffix}`.
 */
export default function useCountUp(end, duration = 1800, inView = false, suffix = '+', format = null) {
  const [count, setCount] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return

    // Respect prefers-reduced-motion — jump straight to final value
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(end)
      started.current = true
      return
    }

    started.current = true
    const startTime = performance.now()

    function tick(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * end))

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        setCount(end)
      }
    }

    requestAnimationFrame(tick)
  }, [inView, end, duration])

  return format ? format(count, suffix) : `${count}${suffix}`
}

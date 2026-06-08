import { useState, useEffect, useRef } from 'react'

/**
 * Returns [ref, inView].
 * inView becomes true once the attached element enters the viewport —
 * fires once then disconnects the observer.
 */
export default function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold }
    )
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])

  return [ref, inView]
}

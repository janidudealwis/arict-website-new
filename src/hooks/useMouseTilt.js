import { useRef, useCallback } from 'react'

/**
 * Returns { ref, handlers } for a 3-D card tilt effect.
 * Attach `ref` to the card element and spread `handlers` on it.
 * Max tilt angle: `maxDeg` (default 8°).
 */
export default function useMouseTilt(maxDeg = 8) {
  const ref = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width  / 2
    const cy = rect.top  + rect.height / 2
    const dx = (e.clientX - cx) / (rect.width  / 2)   // -1 … 1
    const dy = (e.clientY - cy) / (rect.height / 2)   // -1 … 1

    el.style.transform = `perspective(900px) rotateX(${-dy * maxDeg}deg) rotateY(${dx * maxDeg}deg) scale(1.03)`
    el.style.transition = 'transform 0.1s ease'
  }, [maxDeg])

  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)'
    el.style.transition = 'transform 0.45s ease'
  }, [])

  return {
    ref,
    handlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  }
}

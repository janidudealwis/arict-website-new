/* ─────────────────────────────────────────────────────
   GSAP — central setup
   Register all plugins here so they're available site-wide.
───────────────────────────────────────────────────── */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Shared eases used across components */
export const EASE      = 'power3.out'
export const EASE_SOFT = 'power2.out'
export const EASE_SPRING = 'back.out(1.5)'

export { gsap, ScrollTrigger }

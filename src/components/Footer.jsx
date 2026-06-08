import arictLogoDark  from '../assets/arict-logo-white.png'
import arictLogoLight from '../assets/arict-logo.png'

/* Inline SVG icons — no external dependency */
const Icons = {
  facebook: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  linkedin: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  ),
  instagram: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  ),
  youtube: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0a0a0a"/>
    </svg>
  ),
}

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-brand-logo">
        <img src={arictLogoDark}  alt="ARICT" className="foot-logo foot-logo-dark"  />
        <img src={arictLogoLight} alt="ARICT" className="foot-logo foot-logo-light" />
      </div>

      <div className="foot-cols">
        <div className="foot-col">
          <h4>Society</h4>
          <a href="#about">About</a>
          <a href="#work">What we do</a>
          <a href="#events">Events</a>
          <a href="#team">Council</a>
        </div>

        <div className="foot-col">
          <h4>Connect</h4>
          <a className="foot-social" href="https://www.facebook.com/arict.rjt/" target="_blank" rel="noopener noreferrer">
            {Icons.facebook} Facebook
          </a>
          <a className="foot-social" href="https://lk.linkedin.com/company/arict" target="_blank" rel="noopener noreferrer">
            {Icons.linkedin} LinkedIn
          </a>
          <a className="foot-social" href="#" target="_blank" rel="noopener noreferrer">
            {Icons.instagram} Instagram
          </a>
          <a className="foot-social" href="https://www.youtube.com/@arict" target="_blank" rel="noopener noreferrer">
            {Icons.youtube} YouTube
          </a>
        </div>

        <div className="foot-col">
          <h4>Find us</h4>
          <a href="#">Faculty of Applied Sciences</a>
          <a href="#">Rajarata University</a>
          <a href="#">Mihintale, 50300, LK</a>
          <a href="mailto:arict@rjt.ac.lk">arict@rjt.ac.lk</a>
        </div>
      </div>

      <div className="foot-bottom">
        <span>© {new Date().getFullYear()} ARICT — Association of Rajarata ICT. All rights reserved.</span>
        <span>v6.0 · Rev 2026.05 · Built by the Web Team</span>
      </div>
    </footer>
  )
}

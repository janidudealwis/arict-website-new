import SectionHeader from './SectionHeader'

export default function Events() {
  return (
    <section className="s" id="events">
      <SectionHeader
        number="/03"
        title={[
          { text: 'EVENT' },
          { text: 'ARCHIVE', underscore: true },
        ]}
      />

      {/* ── Featured flagship card ── */}
      <div className="ev-featured reveal" data-stagger="0">
        <div className="ev-featured-art">
          <span className="ev-featured-glyph" aria-hidden="true">A/L</span>
        </div>
        <div className="ev-featured-body">
          <div className="ev-featured-badges">
            <span className="ev-badge ev-badge-live">◉ Applications Open</span>
            <span className="ev-badge">Flagship · Annual</span>
          </div>
          <div className="ev-featured-mid">
            <div className="ev-featured-title">
              A/L ICT<br />Seminar 2026
            </div>
            <p className="ev-featured-desc">
              Island-wide seminar for Advanced Level students following ICT — built to empower
              Sri Lanka's next generation with IT literacy and career clarity.
            </p>
          </div>
          <div className="ev-featured-foot">
            <a className="ev-btn" href="#join">Apply Now →</a>
            <span className="ev-featured-stat">Island-wide · A/L Students · 2026</span>
          </div>
        </div>
      </div>

      {/* ── 3-column secondary grid ── */}
      <div className="ev-grid-3">
        <div className="ev-card reveal" data-stagger="1">
          <div className="ev-card-art" data-art="grid">
            <span className="ev-card-glyph" aria-hidden="true">CAMP</span>
          </div>
          <div className="ev-card-body">
            <div className="ev-card-meta">
              <span>Workshop · 4 Nights</span>
              <span>Jul · 2025</span>
            </div>
            <div className="ev-card-title">Full-Stack Camp</div>
            <p className="ev-card-desc">
              Four-night intensive on building production web apps — React, Node, Postgres.
            </p>
          </div>
        </div>

        <div className="ev-card reveal" data-stagger="2">
          <div className="ev-card-art" data-art="circuit">
            <span className="ev-card-glyph" aria-hidden="true">AI</span>
          </div>
          <div className="ev-card-body">
            <div className="ev-card-meta">
              <span>Talk · Industry</span>
              <span>Sep · 2025</span>
            </div>
            <div className="ev-card-title">Techy #07 · AI Day</div>
            <p className="ev-card-desc">
              Engineers from Colombo on shipping ML systems in production environments.
            </p>
          </div>
        </div>

        <div className="ev-card reveal" data-stagger="3">
          <div className="ev-card-art" data-art="dots">
            <span className="ev-card-glyph" aria-hidden="true">CONF</span>
          </div>
          <div className="ev-card-body">
            <div className="ev-card-meta">
              <span>Conference · Flagship</span>
              <span>Sep · 2026</span>
            </div>
            <div className="ev-card-title">Annual Conference 2026</div>
            <p className="ev-card-desc">
              Keynotes, project showcases, and career networking with industry professionals.
            </p>
          </div>
        </div>
      </div>

      <div className="s-footer reveal" style={{ marginTop: 40 }}>
        <span>↳ 12 sessions · 4 workshops · 1 seminar — academic year 25/26</span>
        <a href="#join">View full archive →</a>
      </div>
    </section>
  )
}

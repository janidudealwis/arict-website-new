import SectionHeader from './SectionHeader'

const pillars = [
  {
    n: '01',
    t: 'Workshops',
    d: 'Hands-on sessions with academic & industry experts — from web dev and data to cloud and AI. Members ship, not just listen.',
  },
  {
    n: '02',
    t: 'Techy Meet-ups',
    d: 'Regular technical meet-ups inside the university — short talks, lightning demos, and open Q&A among members.',
  },
  {
    n: '03',
    t: 'Industry Bridge',
    d: 'Partnered sessions with Sri Lankan IT companies, giving members exposure to real product teams and current industry trends.',
  },
  {
    n: '04',
    t: 'A/L ICT Seminar',
    d: 'Our flagship outreach — an annual seminar that empowers Advanced Level ICT students across the country with IT literacy.',
  },
]

export default function WhatWeDo() {
  return (
    <section className="s" id="work">
      <SectionHeader
        number="/02"
        title={[
          { text: 'WHAT WE' },
          { text: 'DO', underscore: true },
        ]}
      />

      {/* Each pillar staggered — 80ms apart */}
      <div className="pillars">
        {pillars.map((p, i) => (
          <div className="pillar reveal" data-stagger={i} key={p.n}>
            {/* Ghost watermark number — tints red on hover */}
            <span className="pillar-watermark" aria-hidden="true">{p.n}</span>
            <span className="pillar-num">/{p.n}</span>
            <div>
              <div className="pillar-title">{p.t}</div>
              <div className="pillar-desc">{p.d}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="s-footer reveal" style={{ marginTop: 40 }}>
        <span>↳ Four pillars · One society</span>
        <span>RUSL · APS · ARICT</span>
      </div>
    </section>
  )
}

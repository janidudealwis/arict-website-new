import SectionHeader from './SectionHeader'
import { teamMembers, committeeMembers } from '../data/team'

const BATCHES = ['21 / 22', '22 / 23', '23 / 24']

export default function Team() {
  return (
    <section className="s" id="team">
      <SectionHeader
        number="/04"
        title={[
          { text: 'THE' },
          { text: 'COUNCIL', underscore: true },
        ]}
      />

      {/* Executive committee — 8-card grid */}
      <div className="team-grid">
        {teamMembers.map((m, i) => (
          <div className="member reveal" data-stagger={Math.min(i, 7)} key={m.id}>
            <div className="member-photo">
              <span className="member-initials">{m.initials}</span>
              <span className="index">M—{String(i + 1).padStart(2, '0')}</span>
              <span className="corner">RUSL · APS</span>
              <a
                className="member-linkedin"
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                ↗ LinkedIn
              </a>
            </div>
            <div className="member-name">{m.name}</div>
            <div className="member-role">{m.role}</div>
          </div>
        ))}
      </div>

      {/* Committee members — batch directory */}
      <div className="committee-wrap reveal">
        <div className="committee-top">
          <span>Committee Members 2026</span>
        </div>
        <div className="committee-batches">
          {BATCHES.map(batch => (
            <div key={batch} className="committee-batch">
              <div className="committee-batch-label">Batch {batch}</div>
              {committeeMembers
                .filter(m => m.batch === batch)
                .map(m => (
                  <div key={m.id} className="committee-row">
                    <span className="committee-initials">{m.initials}</span>
                    <span className="committee-name">{m.name}</span>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      <div className="s-footer reveal" style={{ marginTop: 40 }}>
        <span>↳ Executive Committee & Members 2026</span>
        <a href="#join">Apply for council →</a>
      </div>
    </section>
  )
}

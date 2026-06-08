import { useState } from 'react'
import { ArrowRight, Calendar } from 'lucide-react'

export default function EventCard({ event, compact = false }) {
  const { title, date, category, tags, description, color } = event
  const [hovered, setHovered] = useState(false)
  const isUpcoming = category === 'Upcoming'

  return (
    <div
      className="feature-card spotlight-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top accent bar — expands to full width on hover */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '3px',
          width: hovered ? '100%' : '60%',
          background: hovered
            ? color
            : `linear-gradient(90deg, ${color}, transparent)`,
          borderRadius: '12px 12px 0 0',
          transition: 'width 0.4s ease, background 0.3s ease',
        }}
      />

      {/* Category badge + date */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.25rem',
          paddingTop: '0.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {isUpcoming && (
            <span
              className="pulse-dot"
              style={{
                display: 'inline-block',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: color,
                flexShrink: 0,
                position: 'relative',
              }}
            />
          )}
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '0.6875rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              padding: '0.3rem 0.75rem',
              borderRadius: '100px',
              background: isUpcoming ? 'rgba(220,38,38,0.12)' : 'rgba(255,255,255,0.05)',
              color: isUpcoming ? '#DC2626' : '#9CA3AF',
              border: `1px solid ${isUpcoming ? 'rgba(220,38,38,0.25)' : 'rgba(255,255,255,0.08)'}`,
            }}
          >
            {category}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: '#6B7280',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.8rem',
          }}
        >
          <Calendar size={12} />
          {date}
        </div>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: compact ? '1.0625rem' : '1.1875rem',
          color: '#FFFFFF',
          lineHeight: 1.3,
          marginBottom: '0.75rem',
        }}
      >
        {title}
      </h3>

      {/* Description */}
      {!compact && (
        <p
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            color: '#9CA3AF',
            lineHeight: 1.7,
            marginBottom: '1.25rem',
            flex: 1,
          }}
        >
          {description}
        </p>
      )}

      {/* Tags */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.4rem',
          marginTop: compact ? 'auto' : '0',
          marginBottom: '1.25rem',
        }}
      >
        {tags.map(tag => (
          <span
            key={tag}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.7rem',
              fontWeight: 400,
              padding: '0.2rem 0.6rem',
              borderRadius: '4px',
              background: hovered ? 'rgba(220,38,38,0.1)' : 'rgba(220,38,38,0.06)',
              color: hovered ? '#DC2626' : '#9CA3AF',
              border: `1px solid ${hovered ? 'rgba(220,38,38,0.25)' : 'rgba(220,38,38,0.1)'}`,
              transition: 'background 0.3s, color 0.3s, border-color 0.3s',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: hovered ? '0.75rem' : '0.4rem',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.875rem',
          color: '#DC2626',
          marginTop: 'auto',
          transition: 'gap 0.25s ease',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        Learn More <ArrowRight size={14} />
      </div>
    </div>
  )
}

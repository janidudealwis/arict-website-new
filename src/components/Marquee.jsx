// Tech items with icons (unicode / emoji) and optional emphasis
const techItems = [
  { label: 'React',           icon: '⚛',  accent: false },
  { label: 'Python',          icon: '🐍', accent: true  },
  { label: 'JavaScript',      icon: '⚡', accent: false },
  { label: 'AWS',             icon: '☁',  accent: false },
  { label: 'Node.js',         icon: '🟢', accent: true  },
  { label: 'Machine Learning',icon: '🤖', accent: false },
  { label: 'Cybersecurity',   icon: '🛡',  accent: true  },
  { label: 'Google Cloud',    icon: '🔵', accent: false },
  { label: 'TypeScript',      icon: '📘', accent: false },
  { label: 'IEEE',            icon: '🔬', accent: true  },
  { label: 'Docker',          icon: '🐳', accent: false },
  { label: 'Linux',           icon: '🐧', accent: false },
  { label: 'Data Science',    icon: '📊', accent: true  },
  { label: 'Flutter',         icon: '💙', accent: false },
  { label: 'MongoDB',         icon: '🍃', accent: false },
  { label: 'TensorFlow',      icon: '🧠', accent: true  },
  { label: 'GraphQL',         icon: '◈',  accent: false },
  { label: 'ISACA',           icon: '🔒', accent: true  },
]

export default function Marquee() {
  // Duplicate for seamless loop
  const items = [...techItems, ...techItems]

  return (
    <div
      style={{
        background: '#0D0D0D',
        borderTop: '1px solid rgba(220,38,38,0.1)',
        borderBottom: '1px solid rgba(220,38,38,0.1)',
        padding: '1.125rem 0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Fade edges */}
      <div
        style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: '140px',
          background: 'linear-gradient(to right, #0D0D0D, transparent)',
          zIndex: 2, pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', top: 0, right: 0, bottom: 0,
          width: '140px',
          background: 'linear-gradient(to left, #0D0D0D, transparent)',
          zIndex: 2, pointerEvents: 'none',
        }}
      />

      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0 2rem',
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: '0.8125rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: item.accent ? '#DC2626' : '#6B7280',
              whiteSpace: 'nowrap',
            }}
          >
            {/* Divider dot */}
            <span
              style={{
                width: '3px',
                height: '3px',
                borderRadius: '50%',
                background: item.accent ? '#DC2626' : '#374151',
                flexShrink: 0,
                marginRight: '0.25rem',
              }}
            />
            {/* Icon */}
            <span style={{ fontSize: '0.85rem', lineHeight: 1 }}>{item.icon}</span>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  )
}

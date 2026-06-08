import { Cpu, Globe, Shield } from 'lucide-react'
import { useRef, useState, useCallback } from 'react'

const panels = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence',
    subtitle: 'Deep learning · Neural networks · NLP',
    color: '#DC2626',
    depth: 0.4,
    className: 'float-slow',
    style: {
      position: 'absolute',
      top: '8%',
      right: '0%',
      width: '300px',
      zIndex: 3,
    },
  },
  {
    icon: Globe,
    title: 'Web Development',
    subtitle: 'React · Node.js · Cloud Deployment',
    color: '#DC2626',
    depth: 0.7,
    className: 'float-mid',
    style: {
      position: 'absolute',
      top: '38%',
      right: '8%',
      width: '280px',
      zIndex: 2,
    },
  },
  {
    icon: Shield,
    title: 'Cybersecurity',
    subtitle: 'Ethical hacking · CTF · Network security',
    color: '#DC2626',
    depth: 1.0,
    className: 'float-fast',
    style: {
      position: 'absolute',
      top: '66%',
      right: '2%',
      width: '270px',
      zIndex: 1,
    },
  },
]

export default function HeroVisual() {
  const wrapRef = useRef(null)
  const [mouse, setMouse] = useState({ dx: 0, dy: 0 })

  const handleMouseMove = useCallback((e) => {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const dx = ((e.clientX - rect.left) / rect.width  - 0.5) * 24
    const dy = ((e.clientY - rect.top)  / rect.height - 0.5) * 16
    setMouse({ dx, dy })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setMouse({ dx: 0, dy: 0 })
  }, [])

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', width: '100%', height: '480px' }}
    >
      {/* Glow orb */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '440px',
          height: '440px',
          background: 'radial-gradient(circle, rgba(220,38,38,0.14) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      {panels.map(({ icon: Icon, title, subtitle, color, depth, className, style }) => {
        const tx = mouse.dx * depth
        const ty = mouse.dy * depth
        return (
          <div
            key={title}
            className={className}
            style={{
              ...style,
              transform: `translate(${tx}px, ${ty}px)`,
              willChange: 'transform',
              transition: 'transform 0.12s ease-out',
            }}
          >
            <div
              style={{
                background: 'rgba(0,0,0,0.9)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                border: `1px solid ${color}30`,
                borderRadius: '14px',
                padding: '1.25rem 1.5rem',
                boxShadow: `0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px ${color}18`,
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                transition: 'border-color 0.3s, box-shadow 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${color}70`
                e.currentTarget.style.boxShadow = `0 8px 40px rgba(0,0,0,0.6), 0 0 30px ${color}25`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = `${color}30`
                e.currentTarget.style.boxShadow = `0 8px 40px rgba(0,0,0,0.6), 0 0 0 1px ${color}18`
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: `${color}18`,
                  border: `1px solid ${color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={20} color={color} />
              </div>

              {/* Text */}
              <div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontSize: '0.9375rem',
                    color: '#FFFFFF',
                    marginBottom: '0.2rem',
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    color: '#9CA3AF',
                  }}
                >
                  {subtitle}
                </div>
              </div>

              {/* Accent dot */}
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: color,
                  boxShadow: `0 0 10px ${color}`,
                  marginLeft: 'auto',
                  flexShrink: 0,
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

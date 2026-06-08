import { useState } from 'react'
import { FaLinkedinIn } from 'react-icons/fa'
import useMouseTilt from '../hooks/useMouseTilt'

export default function TeamCard({ member, large = false }) {
  const { name, role, department, year, linkedin, initials, color } = member
  const [hovered, setHovered] = useState(false)
  const { ref, handlers }     = useMouseTilt(6)

  return (
    <div
      ref={ref}
      {...handlers}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); handlers.onMouseLeave() }}
      className="feature-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: large ? '2.5rem 2rem' : '1.75rem 1.5rem',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: hovered
          ? '0 20px 60px rgba(220,38,38,0.15), 0 0 0 1px rgba(220,38,38,0.25)'
          : 'none',
        borderColor: hovered ? 'rgba(220,38,38,0.3)' : 'rgba(220,38,38,0.12)',
        willChange: 'transform',
      }}
    >
      {/* Background glow — intensifies on hover */}
      <div
        style={{
          position: 'absolute',
          top: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '200px',
          height: '200px',
          background: `radial-gradient(circle, ${color}${hovered ? '22' : '12'} 0%, transparent 70%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
          transition: 'background 0.4s',
        }}
      />

      {/* Bottom gradient overlay on hover */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '60%',
          background: hovered
            ? `linear-gradient(to top, ${color}08, transparent)`
            : 'transparent',
          pointerEvents: 'none',
          transition: 'background 0.4s',
          borderRadius: '0 0 12px 12px',
        }}
      />

      {/* Avatar */}
      <div
        style={{
          width: large ? '80px' : '64px',
          height: large ? '80px' : '64px',
          borderRadius: '50%',
          background: `${color}1A`,
          border: `2px solid ${hovered ? color + 'AA' : color + '35'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: large ? '1.375rem' : '1.125rem',
          color: color,
          marginBottom: '1.1rem',
          position: 'relative',
          zIndex: 1,
          flexShrink: 0,
          boxShadow: hovered ? `0 0 0 6px ${color}18` : 'none',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {initials}
      </div>

      {/* Name */}
      <h3
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 300,
          fontSize: large ? '1.125rem' : '1rem',
          color: '#FFFFFF',
          marginBottom: '0.3rem',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {name}
      </h3>

      {/* Role */}
      <span
        style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 400,
          fontSize: '0.8125rem',
          color: color,
          marginBottom: '0.5rem',
          position: 'relative',
          zIndex: 1,
          transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
          transition: 'transform 0.3s',
          display: 'block',
        }}
      >
        {role}
      </span>

      {/* Year · Department */}
      {year && (
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.75rem',
            color: '#6B7280',
            marginBottom: '1.25rem',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {year} · {department}
        </span>
      )}

      {/* LinkedIn */}
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '34px',
          height: '34px',
          borderRadius: '8px',
          background: hovered ? 'rgba(220,38,38,0.15)' : 'rgba(220,38,38,0.07)',
          border: `1px solid ${hovered ? 'rgba(220,38,38,0.4)' : 'rgba(220,38,38,0.15)'}`,
          color: hovered ? '#DC2626' : '#9CA3AF',
          textDecoration: 'none',
          transition: 'background 0.2s, color 0.2s, border-color 0.2s, transform 0.2s',
          position: 'relative',
          zIndex: 1,
          marginTop: 'auto',
          transform: hovered ? 'scale(1.1)' : 'scale(1)',
        }}
      >
        <FaLinkedinIn size={14} />
      </a>
    </div>
  )
}

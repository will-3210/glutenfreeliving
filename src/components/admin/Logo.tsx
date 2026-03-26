import React from 'react'

export const Logo: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0' }}>
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          background: '#3a6b3a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 700,
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        GF
      </div>
      <span
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--color-base-800)',
          fontFamily: 'Georgia, serif',
          letterSpacing: '-0.02em',
        }}
      >
        GlutenFreeLiving
      </span>
    </div>
  )
}

export default Logo

import React from 'react';

export function Logo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const height = size === 'sm' ? 30 : size === 'lg' ? 42 : 36;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        userSelect: 'none',
      }}
    >
      <svg
        width={height}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? '#FFFFFF' : '#0F4C81'}
        />
        <path
          d="M11 25C11 18.9249 15.9249 14 22 14H29V17.5H22C17.8579 17.5 14.5 20.8579 14.5 25V27.5H11V25Z"
          fill={isLight ? '#0F4C81' : '#38BDF8'}
        />
        <path
          d="M17.5 25C17.5 22.5147 19.5147 20.5 22 20.5H29V24H22C21.4477 24 21 24.4477 21 25V27.5H17.5V25Z"
          fill={isLight ? '#0EA5E9' : '#FFFFFF'}
        />
        <circle cx="26.5" cy="12" r="2" fill={isLight ? '#0EA5E9' : '#38BDF8'} />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: size === 'sm' ? '1.05rem' : size === 'lg' ? '1.4rem' : '1.22rem',
            letterSpacing: '-0.02em',
            color: isLight ? '#FFFFFF' : '#0F172A',
          }}
        >
          Air<span style={{ color: isLight ? '#38BDF8' : '#0F4C81' }}>Vault</span>
        </span>
        <span
          style={{
            fontSize: '0.625rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: isLight ? 'rgba(255,255,255,0.72)' : '#64748B',
            marginTop: '2px',
          }}
        >
          Advanced Air Parts
        </span>
      </span>
    </span>
  );
}

import React from 'react';
import { Button } from './Button';

export function EmptyState({ icon, title, description, badgeText, actionLabel, actionTo }) {
  return (
    <div
      className="card"
      style={{
        padding: '48px 24px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '14px',
          background: 'var(--av-primary-soft)',
          color: 'var(--av-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '4px',
        }}
      >
        {icon}
      </div>
      {badgeText && <span className="badge badge-neutral">{badgeText}</span>}
      <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{title}</h3>
      <p
        style={{
          maxWidth: '460px',
          fontSize: '0.93rem',
          color: 'var(--av-text-secondary)',
          lineHeight: 1.6,
        }}
      >
        {description}
      </p>
      {actionLabel && actionTo && (
        <div style={{ marginTop: '8px' }}>
          <Button to={actionTo} variant="secondary" size="sm">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}

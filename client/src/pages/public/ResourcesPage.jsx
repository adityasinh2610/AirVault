import React from 'react';
import { FiBookOpen, FiClock } from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import './PublicPages.css';

export function ResourcesPage() {
  return (
    <>
      <section className="av-page-banner">
        <div className="container">
          <h1>Trade Resources</h1>
          <p>
            Technical guides, specification sheets, and HVAC reference documentation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            className="card"
            style={{
              maxWidth: '640px',
              margin: '0 auto',
              padding: '56px 32px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '16px',
                background: 'var(--av-primary-soft)',
                color: 'var(--av-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '18px',
              }}
            >
              <FiBookOpen size={28} />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <span className="badge badge-primary">
                <FiClock size={12} /> Coming Soon
              </span>
            </div>
            <h2 style={{ fontSize: '1.65rem', marginBottom: '12px' }}>
              Technical Resources Library Coming Soon
            </h2>
            <p
              style={{
                color: 'var(--av-text-secondary)',
                marginBottom: '28px',
                lineHeight: 1.7,
              }}
            >
              We are preparing technical datasheets, sizing references, and product
              documentation for licensed HVAC tradespeople. Check back soon or register
              your trade account for updates.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button to="/products" variant="secondary">
                Browse Categories
              </Button>
              <Button to="/register" variant="primary">
                Register Trade Account
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

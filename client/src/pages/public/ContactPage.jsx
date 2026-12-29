import React from 'react';
import { FiMail, FiPhone, FiMapPin, FiClock, FiFileText } from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import { COMPANY_INFO } from '../../data/categories';
import './PublicPages.css';

export function ContactPage() {
  const contactDetails = [
    {
      icon: <FiMail size={20} />,
      label: 'Business Email',
      value: COMPANY_INFO.placeholders.email,
    },
    {
      icon: <FiPhone size={20} />,
      label: 'Phone Number',
      value: COMPANY_INFO.placeholders.phone,
    },
    {
      icon: <FiFileText size={20} />,
      label: 'Australian Business Number (ABN)',
      value: COMPANY_INFO.placeholders.abn,
    },
    {
      icon: <FiClock size={20} />,
      label: 'Business Hours',
      value: COMPANY_INFO.placeholders.hours,
    },
    {
      icon: <FiMapPin size={20} />,
      label: 'Full Street Address',
      value: COMPANY_INFO.placeholders.address,
    },
  ];

  return (
    <>
      <section className="av-page-banner">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Connect with {COMPANY_INFO.legalName} in {COMPANY_INFO.location}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="av-grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="section-eyebrow">Company Details</span>
              <h2 className="section-title">{COMPANY_INFO.legalName}</h2>
              <p
                style={{
                  color: 'var(--av-text-secondary)',
                  marginBottom: '24px',
                  lineHeight: 1.7,
                }}
              >
                Verified business contact details and trading hours will be published
                here. In the meantime, licensed tradespeople can register a trade account
                to access the AirVault Customer Dashboard.
              </p>

              <div className="card" style={{ padding: '24px', background: 'var(--av-bg-subtle)' }}>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>
                  Need a Trade Account?
                </h3>
                <p
                  style={{
                    fontSize: '0.92rem',
                    color: 'var(--av-text-secondary)',
                    marginBottom: '18px',
                  }}
                >
                  Complete our multi-step trade registration with your ABN and business
                  details to get started.
                </p>
                <Button to="/register" variant="primary">
                  Register Trade Account
                </Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {contactDetails.map((item) => (
                <div key={item.label} className="av-contact-item">
                  <div className="av-feature-icon" style={{ marginBottom: 0, flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="av-contact-label">{item.label}</div>
                    <div className="av-contact-value">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

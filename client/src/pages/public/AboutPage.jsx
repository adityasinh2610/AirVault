import React from 'react';
import { FiMapPin, FiUsers, FiCheckSquare } from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import { COMPANY_INFO } from '../../data/categories';
import './PublicPages.css';

export function AboutPage() {
  return (
    <>
      <section className="av-page-banner">
        <div className="container">
          <h1>About {COMPANY_INFO.legalName}</h1>
          <p>
            Australian HVAC spare parts distribution built for licensed tradespeople
            and commercial service businesses.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="av-grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="section-eyebrow">Company Overview</span>
              <h2 className="section-title">Who We Are</h2>
              <p style={{ color: 'var(--av-text-secondary)', marginBottom: '16px', lineHeight: 1.75 }}>
                <strong>{COMPANY_INFO.legalName}</strong> is an Australian HVAC spare
                parts distributor located in <strong>{COMPANY_INFO.location}</strong>.
                We focus on supplying reliable replacement components and consumables to
                licensed Australian tradespeople across the heating, ventilation, air
                conditioning, and refrigeration sectors.
              </p>
              <p style={{ color: 'var(--av-text-secondary)', marginBottom: '24px', lineHeight: 1.75 }}>
                <strong>AirVault</strong> is our digital trade platform, designed to give
                registered trade customers a clean, secure portal for managing their
                business account and preparing for upcoming online ordering, trade pricing,
                and quotation workflows.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Button to="/products" variant="primary">Explore Product Categories</Button>
                <Button to="/register" variant="secondary">Register Trade Account</Button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="av-feature-card">
                <div className="av-feature-icon"><FiMapPin size={22} /></div>
                <h3>Location</h3>
                <p>{COMPANY_INFO.location}</p>
              </div>
              <div className="av-feature-card">
                <div className="av-feature-icon"><FiUsers size={22} /></div>
                <h3>Who We Serve</h3>
                <p>
                  Licensed Australian HVAC&amp;R technicians, mechanical contractors, and
                  trade businesses requiring dependable replacement parts.
                </p>
              </div>
              <div className="av-feature-card">
                <div className="av-feature-icon"><FiCheckSquare size={22} /></div>
                <h3>Core Focus</h3>
                <p>
                  Air Filtration Media, Compressors, Fan Motors, Run Capacitors,
                  Refrigeration Brassware, and HVAC Spare Parts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

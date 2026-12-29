import React from 'react';
import {
  FiCheckCircle,
  FiArrowRight,
  FiShield,
  FiTruck,
  FiTool,
  FiLayers,
  FiMapPin,
  FiBriefcase,
} from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import { CategoryCard } from '../../components/common/CategoryCard';
import { HVAC_CATEGORIES, COMPANY_INFO } from '../../data/categories';
import './PublicPages.css';

export function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="av-hero">
        <div className="container av-hero-grid">
          <div>
            <div className="av-hero-eyebrow">
              <FiMapPin size={14} />
              <span>{COMPANY_INFO.legalName} &bull; {COMPANY_INFO.location}</span>
            </div>
            <h1 className="av-hero-title">
              HVAC Spare Parts &amp; Components for Licensed Australian Trades
            </h1>
            <p className="av-hero-subtitle">
              AirVault is the trade distribution platform of {COMPANY_INFO.legalName},
              supplying quality air filtration media, compressors, fan motors, run capacitors,
              and refrigeration brassware to HVAC professionals across Australia.
            </p>
            <div className="av-hero-actions">
              <Button to="/register" variant="primary" size="lg" style={{ background: '#0EA5E9' }}>
                Register Trade Account
                <FiArrowRight size={18} />
              </Button>
              <Button to="/products" variant="outline-light" size="lg">
                Browse Categories
              </Button>
            </div>
          </div>

          <div className="av-hero-panel">
            <h2 className="av-hero-panel-title">Built for Australian HVAC Professionals</h2>
            <ul className="av-hero-list">
              <li>
                <FiCheckCircle size={18} style={{ color: '#38BDF8', flexShrink: 0, marginTop: 2 }} />
                <span>Dedicated B2B trade accounts with ABN verification</span>
              </li>
              <li>
                <FiCheckCircle size={18} style={{ color: '#38BDF8', flexShrink: 0, marginTop: 2 }} />
                <span>Six core HVAC &amp; refrigeration spare parts categories</span>
              </li>
              <li>
                <FiCheckCircle size={18} style={{ color: '#38BDF8', flexShrink: 0, marginTop: 2 }} />
                <span>Based in Guildford, NSW 2161 supporting licensed technicians</span>
              </li>
              <li>
                <FiCheckCircle size={18} style={{ color: '#38BDF8', flexShrink: 0, marginTop: 2 }} />
                <span>Centralized Customer Dashboard for future ordering &amp; quotations</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="section">
        <div className="container">
          <div className="av-grid-2" style={{ alignItems: 'center' }}>
            <div>
              <span className="section-eyebrow">About {COMPANY_INFO.legalName}</span>
              <h2 className="section-title">
                A Trusted Partner for HVAC &amp; Refrigeration Trade Supply
              </h2>
              <p style={{ color: 'var(--av-text-secondary)', marginBottom: '16px', lineHeight: 1.7 }}>
                Operating from Guildford, NSW 2161, {COMPANY_INFO.legalName} focuses on
                supplying dependable HVAC replacement parts and components to licensed
                Australian tradespeople, service contractors, and facility maintenance teams.
              </p>
              <p style={{ color: 'var(--av-text-secondary)', marginBottom: '24px', lineHeight: 1.7 }}>
                Through the AirVault platform, we are establishing a streamlined digital
                trade experience designed around verified business accounts, clear product
                categorization, and responsive trade support.
              </p>
              <Button to="/about" variant="secondary">
                Learn More About Us
              </Button>
            </div>

            <div className="av-grid-2" style={{ gap: '16px' }}>
              <div className="av-feature-card" style={{ padding: '22px' }}>
                <div className="av-feature-icon"><FiShield size={22} /></div>
                <h3 style={{ fontSize: '1rem' }}>Trade-Focused</h3>
                <p style={{ fontSize: '0.86rem' }}>
                  Tailored exclusively for licensed HVAC and refrigeration tradespeople.
                </p>
              </div>
              <div className="av-feature-card" style={{ padding: '22px' }}>
                <div className="av-feature-icon"><FiMapPin size={22} /></div>
                <h3 style={{ fontSize: '1rem' }}>NSW Distribution</h3>
                <p style={{ fontSize: '0.86rem' }}>
                  Strategically located in Guildford, NSW 2161, Australia.
                </p>
              </div>
              <div className="av-feature-card" style={{ padding: '22px' }}>
                <div className="av-feature-icon"><FiLayers size={22} /></div>
                <h3 style={{ fontSize: '1rem' }}>Core Categories</h3>
                <p style={{ fontSize: '0.86rem' }}>
                  Six essential HVAC spare part groups for service and installation.
                </p>
              </div>
              <div className="av-feature-card" style={{ padding: '22px' }}>
                <div className="av-feature-icon"><FiBriefcase size={22} /></div>
                <h3 style={{ fontSize: '1rem' }}>Verified Accounts</h3>
                <p style={{ fontSize: '0.86rem' }}>
                  ABN-registered trade onboarding with dedicated account access.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section section-subtle">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Product Range</span>
            <h2 className="section-title">Core HVAC &amp; Refrigeration Categories</h2>
            <p className="section-subtitle">
              Explore our six primary spare part categories supporting residential,
              commercial, and industrial HVAC maintenance.
            </p>
          </div>

          <div className="av-grid-3">
            {HVAC_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Button to="/products" variant="primary">
              View All Product Categories
              <FiArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* Business Services */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Trade Services</span>
            <h2 className="section-title">Supporting Every Stage of Trade Supply</h2>
            <p className="section-subtitle">
              Structured services designed to keep licensed technicians equipped and on schedule.
            </p>
          </div>

          <div className="av-grid-3">
            <div className="av-feature-card">
              <div className="av-feature-icon"><FiTool size={22} /></div>
              <h3>Trade Parts Supply</h3>
              <p>
                Consistent access to essential HVAC replacement components, controls,
                motors, and refrigeration brassware for field service and project work.
              </p>
            </div>
            <div className="av-feature-card">
              <div className="av-feature-icon"><FiBriefcase size={22} /></div>
              <h3>Business Account Portal</h3>
              <p>
                Dedicated AirVault customer accounts for registered Australian businesses,
                providing a unified portal for upcoming quotations and order tracking.
              </p>
            </div>
            <div className="av-feature-card">
              <div className="av-feature-icon"><FiTruck size={22} /></div>
              <h3>Planned Dispatch Integration</h3>
              <p>
                Future platform releases will integrate streamlined online ordering and
                Australian carrier dispatch workflows for trade deliveries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="av-cta-box">
            <div>
              <h2>Ready to Register Your Trade Account?</h2>
              <p>
                Create your AirVault business account today or get in touch with{' '}
                {COMPANY_INFO.legalName} in Guildford, NSW.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Button to="/register" variant="primary" size="lg" style={{ background: '#0EA5E9' }}>
                Register Now
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React from 'react';
import { FiPackage, FiClipboard, FiUserCheck, FiTruck } from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import { COMPANY_INFO } from '../../data/categories';
import './PublicPages.css';

export function ServicesPage() {
  const services = [
    {
      icon: <FiPackage size={22} />,
      title: 'HVAC Spare Parts Distribution',
      description:
        'Supplying air filtration media, compressors, fan motors, run capacitors, refrigeration brassware, and general HVAC service spares to licensed Australian tradespeople.',
    },
    {
      icon: <FiUserCheck size={22} />,
      title: 'Trade Account Onboarding',
      description:
        'Structured business registration with ABN verification so trade customers can establish an account with Advanced Air Parts Pty Ltd.',
    },
    {
      icon: <FiClipboard size={22} />,
      title: 'Quotations & Trade Enquiries (Upcoming)',
      description:
        'AirVault is being built to support digital trade quotations and project parts lists directly through the Customer Dashboard.',
    },
    {
      icon: <FiTruck size={22} />,
      title: 'Streamlined Dispatch Workflows (Upcoming)',
      description:
        'Future platform updates will introduce online ordering and Australia Post / StarTrack dispatch tracking for trade deliveries.',
    },
  ];

  return (
    <>
      <section className="av-page-banner">
        <div className="container">
          <h1>Business Services</h1>
          <p>
            Trade-oriented distribution and digital account services from{' '}
            {COMPANY_INFO.legalName}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="av-grid-2">
            {services.map((service) => (
              <div key={service.title} className="av-feature-card">
                <div className="av-feature-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px', textAlign: 'center' }}>
            <Button to="/contact" variant="primary" size="lg">
              Contact Our Trade Team
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

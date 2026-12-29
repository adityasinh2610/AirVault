import React from 'react';
import { FiInfo } from 'react-icons/fi';
import { CategoryCard } from '../../components/common/CategoryCard';
import { Button } from '../../components/common/Button';
import { HVAC_CATEGORIES } from '../../data/categories';
import './PublicPages.css';

export function ProductsPage() {
  return (
    <>
      <section className="av-page-banner">
        <div className="container">
          <h1>HVAC Product Categories</h1>
          <p>
            An overview of the six core HVAC and refrigeration component categories
            distributed by Advanced Air Parts Pty Ltd.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="alert alert-info" style={{ marginBottom: '32px' }}>
            <FiInfo size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Informational Category Overview:</strong> The categories below
              outline our core distribution range. Online catalogue browsing, trade
              pricing, and ordering will be enabled inside your Customer Dashboard in an
              upcoming release.
            </div>
          </div>

          <div className="av-grid-3">
            {HVAC_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Button to="/register" variant="primary" size="lg">
              Register for a Trade Account
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

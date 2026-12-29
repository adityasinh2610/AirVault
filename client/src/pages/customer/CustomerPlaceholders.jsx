import React from 'react';
import { FiPackage, FiShoppingBag, FiFileText, FiSettings } from 'react-icons/fi';
import { EmptyState } from '../../components/common/EmptyState';
import { CategoryCard } from '../../components/common/CategoryCard';
import { HVAC_CATEGORIES } from '../../data/categories';

export function CustomerProducts() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
          Trade Product Categories
        </h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Full SKU catalogue, trade pricing, and stock availability will be enabled in
          upcoming releases.
        </p>
      </div>

      <div className="av-grid-3">
        {HVAC_CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </>
  );
}

export function CustomerOrders() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Orders</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Track trade orders and Australia Post / StarTrack dispatches.
        </p>
      </div>
      <EmptyState
        icon={<FiShoppingBag size={26} />}
        badgeText="Future Release"
        title="No Orders Yet"
        description="Online order placement, invoicing, and Australia Post / StarTrack dispatch tracking are reserved for upcoming development phases."
      />
    </>
  );
}

export function CustomerQuotations() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Quotations</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Request and review project parts quotations.
        </p>
      </div>
      <EmptyState
        icon={<FiFileText size={26} />}
        badgeText="Future Release"
        title="No Quotations Yet"
        description="Digital trade quotation requests and approvals will be available here in an upcoming release."
      />
    </>
  );
}

export function CustomerSettings() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Account Settings</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Manage your AirVault security and notification preferences.
        </p>
      </div>
      <EmptyState
        icon={<FiSettings size={26} />}
        badgeText="Coming Soon"
        title="Self-Service Account Settings"
        description="Password updates, profile editing, and notification preferences will be enabled in a future update."
      />
    </>
  );
}

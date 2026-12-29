import React from 'react';
import { FiPackage, FiShoppingCart, FiFileText, FiSettings } from 'react-icons/fi';
import { EmptyState } from '../../components/common/EmptyState';
import { CategoryCard } from '../../components/common/CategoryCard';
import { HVAC_CATEGORIES } from '../../data/categories';
import { useAuth } from '../../context/AuthContext';

export function AdminCatalog() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Product Catalog</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          SKU management, trade pricing tiers, and inventory controls.
        </p>
      </div>
      <EmptyState
        icon={<FiPackage size={26} />}
        badgeText="Future Release"
        title="Product Catalog Management Placeholder"
        description="Full SKU creation, pricing rules, and stock management will be implemented in upcoming phases."
      />
    </>
  );
}

export function AdminCategories() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Product Categories</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          The six core HVAC distribution categories configured for AirVault.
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

export function AdminOrders() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Order Management</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Process trade orders and Australia Post / StarTrack dispatches.
        </p>
      </div>
      <EmptyState
        icon={<FiShoppingCart size={26} />}
        badgeText="Future Release"
        title="Order Management Placeholder"
        description="Order processing, fulfilment status, and carrier dispatch workflows are reserved for future weeks."
      />
    </>
  );
}

export function AdminQuotations() {
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Quotations</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Review and issue trade quotations to registered customers.
        </p>
      </div>
      <EmptyState
        icon={<FiFileText size={26} />}
        badgeText="Future Release"
        title="Quotations Management Placeholder"
        description="Quotation review and pricing approval tools will be activated in an upcoming release."
      />
    </>
  );
}

export function AdminSettings() {
  const { user } = useAuth();
  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Profile &amp; Settings</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Administrator account details and platform settings.
        </p>
      </div>
      <div className="card" style={{ padding: '24px', maxWidth: '560px' }}>
        <h2 style={{ fontSize: '1.08rem', marginBottom: '16px' }}>
          Current Administrator
        </h2>
        <div className="av-info-list">
          <div className="av-info-row">
            <span className="av-info-key">Full Name</span>
            <span className="av-info-val">{user?.fullName}</span>
          </div>
          <div className="av-info-row">
            <span className="av-info-key">Email</span>
            <span className="av-info-val">{user?.email}</span>
          </div>
          <div className="av-info-row">
            <span className="av-info-key">Phone</span>
            <span className="av-info-val">{user?.phone}</span>
          </div>
          <div className="av-info-row">
            <span className="av-info-key">Role</span>
            <span className="av-info-val" style={{ textTransform: 'capitalize' }}>
              {user?.role}
            </span>
          </div>
        </div>
      </div>
      <EmptyState
        icon={<FiSettings size={24} />}
        badgeText="Coming Soon"
        title="Additional Platform Settings"
        description="Extended system configuration controls will be added in future releases."
      />
    </>
  );
}

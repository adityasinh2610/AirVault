import React from 'react';
import {
  FiCheckCircle,
  FiShoppingBag,
  FiFileText,
  FiActivity,
  FiBriefcase,
  FiUser,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { EmptyState } from '../../components/common/EmptyState';
import { Button } from '../../components/common/Button';
import '../Dashboard.css';

export function CustomerOverview() {
  const { user } = useAuth();

  return (
    <>
      <div className="av-dash-welcome">
        <div>
          <h1>Welcome, {user?.fullName}</h1>
          <p>
            {user?.businessName || 'Trade Account'} &bull; AirVault Customer Portal
          </p>
        </div>
        <span
          className={`badge ${user?.isEmailVerified ? 'badge-success' : 'badge-warning'}`}
        >
          <FiCheckCircle size={13} />
          {user?.isEmailVerified ? 'Email Verified' : 'Pending Verification'}
        </span>
      </div>

      {/* Overview Stats — real status & clean zero-state placeholders */}
      <div className="av-stat-grid">
        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Account Status</span>
            <FiUser size={16} />
          </div>
          <div className="av-stat-value" style={{ fontSize: '1.25rem', textTransform: 'capitalize' }}>
            {user?.accountStatus?.replace('_', ' ') || 'Active'}
          </div>
          <div className="av-stat-sub">Trade customer role</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Active Orders</span>
            <FiShoppingBag size={16} />
          </div>
          <div className="av-stat-value">0</div>
          <div className="av-stat-sub">Online ordering coming soon</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Open Quotations</span>
            <FiFileText size={16} />
          </div>
          <div className="av-stat-value">0</div>
          <div className="av-stat-sub">Quote requests coming soon</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>ABN on File</span>
            <FiBriefcase size={16} />
          </div>
          <div className="av-stat-value" style={{ fontSize: '1.15rem' }}>
            {user?.abn || '—'}
          </div>
          <div className="av-stat-sub">Registered Australian business</div>
        </div>
      </div>

      {/* Business Information + Recent Activity */}
      <div className="av-dash-grid-2">
        <div className="card" style={{ padding: '24px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
            }}
          >
            <h2 style={{ fontSize: '1.1rem' }}>Business &amp; Verification Summary</h2>
            <Button to="/dashboard/profile" variant="secondary" size="sm">
              View Profile
            </Button>
          </div>
          <div className="av-info-list">
            <div className="av-info-row">
              <span className="av-info-key">Business Name</span>
              <span className="av-info-val">{user?.businessName || '—'}</span>
            </div>
            <div className="av-info-row">
              <span className="av-info-key">ABN</span>
              <span className="av-info-val">{user?.abn || '—'}</span>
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
              <span className="av-info-key">Business Address</span>
              <span className="av-info-val">{user?.businessAddress || '—'}</span>
            </div>
          </div>
        </div>

        <EmptyState
          icon={<FiActivity size={24} />}
          badgeText="Activity Feed"
          title="No Recent Activity Yet"
          description="Your recent orders, quotation updates, and account notifications will appear here once ordering and quotation modules are activated."
        />
      </div>

      {/* Orders & Quotations Empty States */}
      <div className="av-dash-grid-2">
        <EmptyState
          icon={<FiShoppingBag size={24} />}
          badgeText="Orders Overview"
          title="No Orders Placed"
          description="Online trade ordering and Australia Post / StarTrack dispatch tracking will be available in an upcoming release."
          actionLabel="Explore Categories"
          actionTo="/dashboard/products"
        />
        <EmptyState
          icon={<FiFileText size={24} />}
          badgeText="Quotations"
          title="No Quotations Requested"
          description="Submit and track project part quotations directly from this dashboard once the quotation workflow is enabled."
          actionLabel="View Quotations Section"
          actionTo="/dashboard/quotations"
        />
      </div>
    </>
  );
}

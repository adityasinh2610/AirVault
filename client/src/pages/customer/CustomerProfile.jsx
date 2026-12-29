import React from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import '../Dashboard.css';

export function CustomerProfile() {
  const { user } = useAuth();

  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>
          Customer Profile &amp; Business Details
        </h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          Your registered trade contact and Australian business information.
        </p>
      </div>

      <div className="av-dash-grid-2">
        <div className="card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', marginBottom: '18px' }}>
            Contact Information
          </h2>
          <div className="av-info-list">
            <div className="av-info-row">
              <span className="av-info-key">Full Name</span>
              <span className="av-info-val">{user?.fullName}</span>
            </div>
            <div className="av-info-row">
              <span className="av-info-key">Email Address</span>
              <span className="av-info-val">{user?.email}</span>
            </div>
            <div className="av-info-row">
              <span className="av-info-key">Phone Number</span>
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

        <div className="card" style={{ padding: '24px' }}>
          <h2 style={{ fontSize: '1.08rem', marginBottom: '18px' }}>
            Business &amp; Verification
          </h2>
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
              <span className="av-info-key">Business Address</span>
              <span className="av-info-val">{user?.businessAddress || '—'}</span>
            </div>
            <div className="av-info-row">
              <span className="av-info-key">Email Verification</span>
              <span className="av-info-val">
                <span
                  className={`badge ${user?.isEmailVerified ? 'badge-success' : 'badge-warning'}`}
                >
                  <FiCheckCircle size={12} />
                  {user?.isEmailVerified ? 'Verified' : 'Pending'}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

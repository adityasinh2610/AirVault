import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FiArrowLeft, FiAlertCircle } from 'react-icons/fi';
import { api } from '../../services/api';
import { Button } from '../../components/common/Button';
import '../Dashboard.css';

export function AdminCustomerDetail() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get(`/admin/customers/${id}`);
        if (!cancelled) setCustomer(res.customer);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Could not load customer details.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Button to="/admin/customers" variant="secondary" size="sm">
          <FiArrowLeft size={15} />
          Back to Customers
        </Button>
      </div>

      {loading && <p style={{ color: 'var(--av-text-muted)' }}>Loading customer details...</p>}

      {error && (
        <div className="alert alert-error">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {customer && (
        <div className="av-dash-grid-2">
          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '18px' }}>
              Customer Contact Details
            </h2>
            <div className="av-info-list">
              <div className="av-info-row">
                <span className="av-info-key">Full Name</span>
                <span className="av-info-val">{customer.fullName}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Email</span>
                <span className="av-info-val">{customer.email}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Phone</span>
                <span className="av-info-val">{customer.phone}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Registered</span>
                <span className="av-info-val">
                  {new Date(customer.createdAt).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '1.1rem', marginBottom: '18px' }}>
              Business &amp; Verification Status
            </h2>
            <div className="av-info-list">
              <div className="av-info-row">
                <span className="av-info-key">Business Name</span>
                <span className="av-info-val">{customer.businessName || '—'}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">ABN</span>
                <span className="av-info-val">{customer.abn || '—'}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Business Address</span>
                <span className="av-info-val">{customer.businessAddress || '—'}</span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Email Verification</span>
                <span className="av-info-val">
                  <span
                    className={`badge ${
                      customer.isEmailVerified ? 'badge-success' : 'badge-warning'
                    }`}
                  >
                    {customer.isEmailVerified ? 'Verified' : 'Pending'}
                  </span>
                </span>
              </div>
              <div className="av-info-row">
                <span className="av-info-key">Account Status</span>
                <span className="av-info-val" style={{ textTransform: 'capitalize' }}>
                  {customer.accountStatus?.replace('_', ' ')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

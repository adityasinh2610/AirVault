import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiCheckCircle, FiClock, FiShield, FiAlertCircle } from 'react-icons/fi';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/common/Button';
import '../Dashboard.css';

export function AdminOverview() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await api.get('/admin/overview');
        if (!cancelled) setData(res);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load admin overview.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <div className="av-dash-welcome">
        <div>
          <h1>Admin Overview</h1>
          <p>
            Signed in as {user?.fullName} ({user?.email}) &bull; Advanced Air Parts Pty Ltd
          </p>
        </div>
        <Button to="/admin/admins" variant="outline-light" size="sm">
          <FiShield size={15} />
          Manage Admins
        </Button>
      </div>

      {error && (
        <div className="alert alert-error">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="av-stat-grid">
        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Registered Customers</span>
            <FiUsers size={16} />
          </div>
          <div className="av-stat-value">
            {loading ? '—' : data?.stats?.totalCustomers ?? 0}
          </div>
          <div className="av-stat-sub">Total trade accounts</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Verified Accounts</span>
            <FiCheckCircle size={16} />
          </div>
          <div className="av-stat-value">
            {loading ? '—' : data?.stats?.verifiedCustomers ?? 0}
          </div>
          <div className="av-stat-sub">Email verified</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Pending Verification</span>
            <FiClock size={16} />
          </div>
          <div className="av-stat-value">
            {loading ? '—' : data?.stats?.pendingCustomers ?? 0}
          </div>
          <div className="av-stat-sub">Awaiting email confirmation</div>
        </div>

        <div className="av-stat-card">
          <div className="av-stat-label">
            <span>Administrators</span>
            <FiShield size={16} />
          </div>
          <div className="av-stat-value">
            {loading ? '—' : data?.stats?.totalAdmins ?? 0}
          </div>
          <div className="av-stat-sub">Authorized staff accounts</div>
        </div>
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '18px',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <h2 style={{ fontSize: '1.1rem' }}>Recently Registered Customers</h2>
          <Button to="/admin/customers" variant="secondary" size="sm">
            View All Customers
          </Button>
        </div>

        {loading ? (
          <p style={{ color: 'var(--av-text-muted)' }}>Loading customer records...</p>
        ) : data?.recentCustomers?.length === 0 ? (
          <p style={{ color: 'var(--av-text-muted)' }}>
            No customer accounts have been registered yet.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Business</th>
                  <th>Email</th>
                  <th>Verification</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentCustomers?.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <Link
                        to={`/admin/customers/${c.id}`}
                        style={{ color: 'var(--av-primary)', fontWeight: 600 }}
                      >
                        {c.fullName}
                      </Link>
                    </td>
                    <td>{c.businessName || '—'}</td>
                    <td>{c.email}</td>
                    <td>
                      <span
                        className={`badge ${
                          c.isEmailVerified ? 'badge-success' : 'badge-warning'
                        }`}
                      >
                        {c.isEmailVerified ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td style={{ textTransform: 'capitalize' }}>
                      {c.accountStatus?.replace('_', ' ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

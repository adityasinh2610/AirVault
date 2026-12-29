import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiAlertCircle } from 'react-icons/fi';
import { api } from '../../services/api';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import '../Dashboard.css';

export function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchCustomers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (status !== 'all') params.set('status', status);
      const res = await api.get(`/admin/customers?${params.toString()}`);
      setCustomers(res.customers || []);
    } catch (err) {
      setError(err.message || 'Failed to load customers.');
    } finally {
      setLoading(false);
    }
  }, [search, status]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  return (
    <>
      <div>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Customer Management</h1>
        <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
          View registered trade customers, ABN details, and email verification status.
        </p>
      </div>

      <div
        className="card"
        style={{
          padding: '18px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ flex: '1 1 280px' }}>
          <Input
            name="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, business, email, phone, or ABN..."
            icon={<FiSearch size={16} />}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="av-input"
            style={{ width: 'auto', minWidth: '180px' }}
            aria-label="Filter by account status"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="pending_verification">Pending Verification</option>
            <option value="suspended">Suspended</option>
          </select>
          <Button variant="secondary" size="sm" onClick={fetchCustomers}>
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="card" style={{ padding: '20px' }}>
        {loading ? (
          <p style={{ color: 'var(--av-text-muted)' }}>Loading registered customers...</p>
        ) : customers.length === 0 ? (
          <p style={{ color: 'var(--av-text-muted)' }}>
            No registered customers match the current filter.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Business Name</th>
                  <th>ABN</th>
                  <th>Phone</th>
                  <th>Verification</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{c.fullName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--av-text-muted)' }}>
                        {c.email}
                      </div>
                    </td>
                    <td>{c.businessName || '—'}</td>
                    <td>{c.abn || '—'}</td>
                    <td>{c.phone}</td>
                    <td>
                      <span
                        className={`badge ${
                          c.isEmailVerified ? 'badge-success' : 'badge-warning'
                        }`}
                      >
                        {c.isEmailVerified ? 'Verified' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-neutral" style={{ textTransform: 'capitalize' }}>
                        {c.accountStatus?.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <Link
                        to={`/admin/customers/${c.id}`}
                        style={{ color: 'var(--av-primary)', fontWeight: 600, fontSize: '0.86rem' }}
                      >
                        Details
                      </Link>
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

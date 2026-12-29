import React, { useEffect, useState, useCallback } from 'react';
import { FiUserPlus, FiShield, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { api } from '../../services/api';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import '../Dashboard.css';

export function AdminManagement() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const loadAdmins = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/admin/admins');
      setAdmins(res.admins || []);
    } catch (err) {
      setError(err.message || 'Failed to load administrators.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAdmins();
  }, [loadAdmins]);

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      const res = await api.post('/admin/create', form);
      setSuccessMsg(res.message || 'Administrator created.');
      setForm({ fullName: '', email: '', phone: '', password: '' });
      setModalOpen(false);
      await loadAdmins();
    } catch (err) {
      setFormError(err.message || 'Failed to create administrator.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '6px' }}>Admin Management</h1>
          <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem' }}>
            Authorized administrators can provision additional admin accounts here.
          </p>
        </div>
        <Button variant="primary" onClick={() => setModalOpen(true)}>
          <FiUserPlus size={16} />
          Create Admin Account
        </Button>
      </div>

      {successMsg && (
        <div className="alert alert-success">
          <FiCheckCircle size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="alert alert-error">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="card" style={{ padding: '20px' }}>
        {loading ? (
          <p style={{ color: 'var(--av-text-muted)' }}>Loading administrator accounts...</p>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a) => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600 }}>{a.fullName}</td>
                    <td>{a.email}</td>
                    <td>{a.phone}</td>
                    <td>
                      <span className="badge badge-primary">
                        <FiShield size={11} /> Admin
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-success" style={{ textTransform: 'capitalize' }}>
                        {a.accountStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Administrator Account"
      >
        {formError && (
          <div className="alert alert-error" style={{ marginBottom: '14px' }}>
            <FiAlertCircle size={18} />
            <span>{formError}</span>
          </div>
        )}

        <form
          onSubmit={handleCreateAdmin}
          style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
        >
          <Input
            label="Full Name"
            name="fullName"
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            placeholder="e.g. Alex Taylor"
            required
          />
          <Input
            label="Admin Email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            placeholder="alex@airvault.local"
            required
          />
          <Input
            label="Australian Phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            placeholder="0412 345 678"
            required
          />
          <Input
            label="Temporary Strong Password"
            name="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
            placeholder="8+ chars, upper, lower, number, symbol"
            required
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Admin'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

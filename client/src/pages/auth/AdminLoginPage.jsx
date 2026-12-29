import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShield, FiMail, FiLock, FiAlertCircle } from 'react-icons/fi';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import './AuthPages.css';

export function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Administrator email and password are required.');
      return;
    }

    setLoading(true);
    try {
      await login({
        identifier: email.trim(),
        password,
        expectedRole: 'admin',
      });
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Administrator sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="av-admin-auth-page">
      <div className="av-auth-card">
        <div className="av-auth-header">
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: '14px',
              background: '#0f4c81',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
            }}
          >
            <FiShield size={24} />
          </div>
          <h1>Administrator Portal</h1>
          <p>Authorized Advanced Air Parts Pty Ltd staff only</p>
        </div>

        {error && (
          <div className="alert alert-error" style={{ marginBottom: '18px' }}>
            <FiAlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="av-auth-form" noValidate>
          <Input
            label="Administrator Email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@airvault.local"
            icon={<FiMail size={16} />}
            required
            autoComplete="email"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter administrator password"
            icon={<FiLock size={16} />}
            required
            autoComplete="current-password"
          />

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Verifying Credentials...' : 'Sign In to Admin Portal'}
          </Button>
        </form>

        <div className="av-auth-footer">
          Looking for the customer portal?{' '}
          <Link to="/login" className="av-auth-link">
            Customer Login
          </Link>
        </div>
      </div>
    </section>
  );
}

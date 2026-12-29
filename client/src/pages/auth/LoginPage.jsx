import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiLock, FiAlertCircle, FiCheckCircle, FiClock } from 'react-icons/fi';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import './AuthPages.css';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [unverifiedEmail, setUnverifiedEmail] = useState('');
  const [resendMessage, setResendMessage] = useState('');
  const [resendPreviewUrl, setResendPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setUnverifiedEmail('');
    setResendMessage('');
    setResendPreviewUrl('');

    if (!identifier.trim() || !password) {
      setError('Please enter your email or phone number and password.');
      return;
    }

    setLoading(true);
    try {
      const data = await login({
        identifier: identifier.trim(),
        password,
        expectedRole: 'customer',
      });
      if (data.user?.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setError(err.message || 'Sign in failed.');
      if (err.code === 'EMAIL_NOT_VERIFIED' && err.data?.email) {
        setUnverifiedEmail(err.data.email);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    try {
      const data = await api.post('/auth/resend-verification', { email: unverifiedEmail });
      setResendMessage(data.message);
      if (data.verificationPreviewUrl) {
        setResendPreviewUrl(data.verificationPreviewUrl);
      }
    } catch (err) {
      setError(err.message || 'Could not resend verification email.');
    }
  };

  return (
    <section className="av-auth-page">
      <div className="av-auth-card">
        <div className="av-auth-header">
          <h1>Customer Login</h1>
          <p>Sign in with your registered email address or phone number</p>
        </div>

        {error && (
          <div className="alert alert-error" style={{ marginBottom: '18px' }}>
            <FiAlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div>{error}</div>
              {unverifiedEmail && (
                <button
                  type="button"
                  onClick={handleResend}
                  style={{
                    marginTop: '8px',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    color: 'var(--av-primary)',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  Resend verification link to {unverifiedEmail}
                </button>
              )}
            </div>
          </div>
        )}

        {resendMessage && (
          <div className="alert alert-success" style={{ marginBottom: '18px' }}>
            <FiCheckCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <div>{resendMessage}</div>
              {resendPreviewUrl && (
                <a
                  href={resendPreviewUrl}
                  className="av-auth-link"
                  style={{ fontSize: '0.84rem', wordBreak: 'break-all' }}
                >
                  Verify now (local dev link)
                </a>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="av-auth-form" noValidate>
          <Input
            label="Email or Phone Number"
            name="identifier"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="name@company.com.au or 0412 345 678"
            icon={<FiUser size={16} />}
            required
            autoComplete="username"
          />

          <Input
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            icon={<FiLock size={16} />}
            required
            autoComplete="current-password"
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: '0.86rem',
                color: 'var(--av-primary)',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Forgot Password?
            </button>
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </Button>
        </form>

        <div className="av-auth-footer">
          <div>
            New trade customer?{' '}
            <Link to="/register" className="av-auth-link">
              Register your business
            </Link>
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.82rem' }}>
            Administrator?{' '}
            <Link to="/admin/login" className="av-auth-link">
              Use Admin Portal
            </Link>
          </div>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Password Recovery"
        footer={
          <Button variant="primary" size="sm" onClick={() => setForgotOpen(false)}>
            Close
          </Button>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>
            <FiClock size={12} /> Coming Soon
          </span>
          <p style={{ color: 'var(--av-text-secondary)', fontSize: '0.94rem', lineHeight: 1.6 }}>
            Self-service password recovery is scheduled for an upcoming release of
            AirVault. For immediate account assistance, please contact Advanced Air Parts
            Pty Ltd.
          </p>
        </div>
      </Modal>
    </section>
  );
}

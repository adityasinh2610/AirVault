import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiCheckCircle, FiAlertCircle, FiMail } from 'react-icons/fi';
import { Button } from '../../components/common/Button';
import { api } from '../../services/api';
import './AuthPages.css';

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [status, setStatus] = useState(token ? 'verifying' : 'missing');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    (async () => {
      try {
        const res = await api.post('/auth/verify-email', { token });
        if (!cancelled) {
          setStatus('success');
          setMessage(res.message);
        }
      } catch (err) {
        if (!cancelled) {
          setStatus('error');
          setMessage(err.message || 'Verification failed.');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  return (
    <section className="av-auth-page">
      <div className="av-auth-card" style={{ textAlign: 'center' }}>
        {status === 'verifying' && (
          <>
            <div style={{ marginBottom: '12px', color: 'var(--av-primary)' }}>
              <FiMail size={36} />
            </div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Verifying Your Email...
            </h1>
            <p style={{ color: 'var(--av-text-secondary)' }}>
              Please wait while we confirm your AirVault trade account.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div style={{ marginBottom: '12px', color: 'var(--av-success)' }}>
              <FiCheckCircle size={40} />
            </div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Email Verified
            </h1>
            <p style={{ color: 'var(--av-text-secondary)', marginBottom: '24px' }}>
              {message}
            </p>
            <Button to="/login" variant="primary" fullWidth>
              Sign In to Customer Dashboard
            </Button>
          </>
        )}

        {(status === 'error' || status === 'missing') && (
          <>
            <div style={{ marginBottom: '12px', color: 'var(--av-danger)' }}>
              <FiAlertCircle size={40} />
            </div>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Verification Unavailable
            </h1>
            <p style={{ color: 'var(--av-text-secondary)', marginBottom: '24px' }}>
              {status === 'missing'
                ? 'No verification token was provided in the link.'
                : message}
            </p>
            <Button to="/login" variant="secondary" fullWidth>
              Return to Customer Login
            </Button>
          </>
        )}
      </div>
    </section>
  );
}

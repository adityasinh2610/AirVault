import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUser,
  FiMail,
  FiLock,
  FiBriefcase,
  FiPhone,
  FiFileText,
  FiMapPin,
  FiCheck,
  FiAlertCircle,
  FiArrowRight,
  FiArrowLeft,
} from 'react-icons/fi';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import './AuthPages.css';

const STEPS = [
  { num: 1, label: 'Account Details' },
  { num: 2, label: 'Business & Trade' },
  { num: 3, label: 'Review & Submit' },
];

function validateAbnClient(rawAbn) {
  const abn = (rawAbn || '').replace(/[\s-]/g, '');
  if (!/^\d{11}$/.test(abn)) return false;
  const weights = [10, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const digits = abn.split('').map(Number);
  digits[0] -= 1;
  const sum = digits.reduce((acc, d, idx) => acc + d * weights[idx], 0);
  return sum % 89 === 0;
}

function validateAusPhoneClient(rawPhone) {
  let cleaned = (rawPhone || '').replace(/[\s\-().]/g, '');
  if (cleaned.startsWith('+61')) cleaned = '0' + cleaned.slice(3);
  else if (cleaned.startsWith('61') && cleaned.length === 11) cleaned = '0' + cleaned.slice(2);
  return /^0[23478]\d{8}$/.test(cleaned) || /^1[38]00\d{6}$/.test(cleaned);
}

export function RegisterPage() {
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    phone: '',
    abn: '',
    businessAddress: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const pwChecks = {
    length: form.password.length >= 8,
    upper: /[A-Z]/.test(form.password),
    lower: /[a-z]/.test(form.password),
    number: /\d/.test(form.password),
    special: /[^A-Za-z0-9]/.test(form.password),
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (serverError) setServerError('');
  };

  const validateStep1 = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!Object.values(pwChecks).every(Boolean)) {
      nextErrors.password = 'Password does not meet all strength requirements.';
    }
    if (form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = () => {
    const nextErrors = {};
    if (!form.businessName.trim() || form.businessName.trim().length < 2) {
      nextErrors.businessName = 'Business or company name is required.';
    }
    if (!validateAusPhoneClient(form.phone)) {
      nextErrors.phone =
        'Enter a valid Australian phone number (e.g. 0412 345 678 or 02 9123 4567).';
    }
    if (!validateAbnClient(form.abn)) {
      nextErrors.abn = 'Enter a valid 11-digit Australian Business Number (ABN).';
    }
    if (!form.businessAddress.trim() || form.businessAddress.trim().length < 5) {
      nextErrors.businessAddress = 'Please enter your complete business address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    setSubmitting(true);
    try {
      const response = await register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        businessName: form.businessName.trim(),
        phone: form.phone.trim(),
        abn: form.abn.trim(),
        businessAddress: form.businessAddress.trim(),
      });
      setResult(response);
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
      if (err.errors) {
        setErrors(err.errors);
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <section className="av-auth-page">
        <div className="av-auth-card wide">
          <div className="av-auth-header">
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: '14px',
                background: 'var(--av-success-bg)',
                color: 'var(--av-success)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '14px',
              }}
            >
              <FiCheck size={28} />
            </div>
            <h1>Trade Account Created</h1>
            <p>{result.message}</p>
          </div>

          {result.requiresEmailVerification ? (
            <div className="alert alert-info" style={{ marginBottom: '20px' }}>
              <FiMail size={20} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Email Verification Required:</strong> Please verify{' '}
                <strong>{form.email}</strong> before signing in to your Customer
                Dashboard.
                {result.verificationPreviewUrl && (
                  <div style={{ marginTop: '10px' }}>
                    <span style={{ fontSize: '0.82rem', display: 'block', marginBottom: '4px' }}>
                      Local verification link (console mode):
                    </span>
                    <a
                      href={result.verificationPreviewUrl}
                      className="av-auth-link"
                      style={{ wordBreak: 'break-all', fontSize: '0.85rem' }}
                    >
                      {result.verificationPreviewUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button to="/login" variant="primary">
              Go to Customer Login
            </Button>
            <Button to="/" variant="secondary">
              Return Home
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="av-auth-page">
      <div className="av-auth-card wide">
        <div className="av-auth-header">
          <h1>Register Trade Account</h1>
          <p>
            Create your AirVault business account for Advanced Air Parts Pty Ltd
          </p>
        </div>

        <div className="av-stepper" aria-label="Registration progress">
          {STEPS.map((s) => {
            const stateClass =
              step === s.num ? 'active' : step > s.num ? 'completed' : '';
            return (
              <div key={s.num} className={`av-step ${stateClass}`}>
                <div className="av-step-circle">
                  {step > s.num ? <FiCheck size={15} /> : s.num}
                </div>
                <span className="av-step-label">{s.label}</span>
              </div>
            );
          })}
        </div>

        {serverError && (
          <div className="alert alert-error" style={{ marginBottom: '18px' }}>
            <FiAlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="av-auth-form" noValidate>
          {step === 1 && (
            <>
              <Input
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="e.g. Jordan Smith"
                icon={<FiUser size={16} />}
                error={errors.fullName}
                required
                autoComplete="name"
              />
              <Input
                label="Business Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jordan@example.com.au"
                icon={<FiMail size={16} />}
                error={errors.email}
                required
                autoComplete="email"
              />
              <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                icon={<FiLock size={16} />}
                error={errors.password}
                required
                autoComplete="new-password"
              />
              <div className="av-pw-rules">
                <span className={`av-pw-rule ${pwChecks.length ? 'met' : ''}`}>
                  <FiCheck size={13} /> 8+ characters
                </span>
                <span className={`av-pw-rule ${pwChecks.upper ? 'met' : ''}`}>
                  <FiCheck size={13} /> One uppercase letter
                </span>
                <span className={`av-pw-rule ${pwChecks.lower ? 'met' : ''}`}>
                  <FiCheck size={13} /> One lowercase letter
                </span>
                <span className={`av-pw-rule ${pwChecks.number ? 'met' : ''}`}>
                  <FiCheck size={13} /> One number
                </span>
                <span className={`av-pw-rule ${pwChecks.special ? 'met' : ''}`}>
                  <FiCheck size={13} /> One special character
                </span>
              </div>
              <Input
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                icon={<FiLock size={16} />}
                error={errors.confirmPassword}
                required
                autoComplete="new-password"
              />
              <Button type="button" variant="primary" fullWidth onClick={handleNext}>
                Continue to Business Details
                <FiArrowRight size={16} />
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <Input
                label="Business / Company Name"
                name="businessName"
                value={form.businessName}
                onChange={handleChange}
                placeholder="e.g. Metro Climate Control Pty Ltd"
                icon={<FiBriefcase size={16} />}
                error={errors.businessName}
                required
              />
              <Input
                label="Australian Phone Number"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="0412 345 678 or 02 9123 4567"
                icon={<FiPhone size={16} />}
                error={errors.phone}
                hint="You can also use this phone number to sign in."
                required
                autoComplete="tel"
              />
              <Input
                label="Australian Business Number (ABN)"
                name="abn"
                value={form.abn}
                onChange={handleChange}
                placeholder="11 digits (e.g. 51 824 753 556)"
                icon={<FiFileText size={16} />}
                error={errors.abn}
                hint="Must be a valid 11-digit Australian Business Number."
                required
              />
              <Input
                label="Business Address"
                name="businessAddress"
                value={form.businessAddress}
                onChange={handleChange}
                placeholder="Unit / Street, Suburb, State, Postcode"
                icon={<FiMapPin size={16} />}
                error={errors.businessAddress}
                required
                autoComplete="street-address"
              />
              <div style={{ display: 'flex', gap: '12px' }}>
                <Button type="button" variant="secondary" onClick={() => setStep(1)}>
                  <FiArrowLeft size={16} />
                  Back
                </Button>
                <Button type="button" variant="primary" style={{ flex: 1 }} onClick={handleNext}>
                  Review Details
                  <FiArrowRight size={16} />
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="av-review-box">
                <div className="av-review-row">
                  <span className="av-review-key">Full Name</span>
                  <span className="av-review-val">{form.fullName}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">Email Address</span>
                  <span className="av-review-val">{form.email}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">Business Name</span>
                  <span className="av-review-val">{form.businessName}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">Phone Number</span>
                  <span className="av-review-val">{form.phone}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">ABN</span>
                  <span className="av-review-val">{form.abn}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">Business Address</span>
                  <span className="av-review-val">{form.businessAddress}</span>
                </div>
                <div className="av-review-row">
                  <span className="av-review-key">Account Type</span>
                  <span className="av-review-val">Trade Customer</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <Button type="button" variant="secondary" onClick={() => setStep(2)}>
                  <FiArrowLeft size={16} />
                  Edit Details
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  style={{ flex: 1 }}
                  disabled={submitting}
                >
                  {submitting ? 'Creating Account...' : 'Complete Registration'}
                </Button>
              </div>
            </>
          )}
        </form>

        <div className="av-auth-footer">
          Already have a trade account?{' '}
          <Link to="/login" className="av-auth-link">
            Sign in here
          </Link>
        </div>
      </div>
    </section>
  );
}

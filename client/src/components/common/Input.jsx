import React from 'react';
import './Input.css';

export function Input({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  hint,
  icon,
  autoComplete,
  disabled = false,
  ...rest
}) {
  const inputId = id || name;

  return (
    <div className="av-field">
      {label && (
        <label htmlFor={inputId} className="av-label">
          {label}
          {required && <span className="av-required" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="av-input-wrap">
        {icon && <span className="av-input-icon">{icon}</span>}
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          disabled={disabled}
          className={`av-input ${icon ? 'has-icon' : ''} ${error ? 'has-error' : ''}`}
          aria-invalid={Boolean(error)}
          {...rest}
        />
      </div>
      {error && <span className="av-input-error">{error}</span>}
      {!error && hint && <span className="av-input-hint">{hint}</span>}
    </div>
  );
}

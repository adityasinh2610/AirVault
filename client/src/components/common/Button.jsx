import React from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  to,
  type = 'button',
  className = '',
  disabled = false,
  ...rest
}) {
  const classes = [
    'av-btn',
    `av-btn-${variant}`,
    `av-btn-${size}`,
    fullWidth ? 'av-btn-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiShield } from 'react-icons/fi';
import { Logo } from './Logo';
import { Button } from './Button';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const PUBLIC_NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const dashboardPath = isAdmin ? '/admin' : '/dashboard';

  return (
    <header className="av-header">
      <div className="container av-header-inner">
        <Link to="/" aria-label="AirVault Home">
          <Logo variant="dark" />
        </Link>

        <nav className="av-nav-desktop" aria-label="Primary Navigation">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `av-nav-link ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="av-header-actions">
          {isAuthenticated ? (
            <Button to={dashboardPath} variant="primary" size="sm">
              <FiUser size={15} />
              {isAdmin ? 'Admin Portal' : 'Customer Dashboard'}
            </Button>
          ) : (
            <>
              <Link to="/admin/login" className="av-admin-link">
                Admin Login
              </Link>
              <Button to="/login" variant="secondary" size="sm">
                Customer Login
              </Button>
              <Button to="/register" variant="primary" size="sm">
                Register
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="av-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="av-mobile-drawer">
          {PUBLIC_NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `av-mobile-link ${isActive ? 'active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="av-mobile-divider" />

          <div className="av-mobile-actions">
            {isAuthenticated ? (
              <Button to={dashboardPath} variant="primary" fullWidth>
                <FiUser size={16} />
                {isAdmin ? 'Go to Admin Portal' : 'Go to Customer Dashboard'}
              </Button>
            ) : (
              <>
                <Button to="/login" variant="secondary" fullWidth>
                  Customer Login
                </Button>
                <Button to="/register" variant="primary" fullWidth>
                  Register Trade Account
                </Button>
                <Button to="/admin/login" variant="ghost" fullWidth>
                  <FiShield size={15} />
                  Admin Login
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

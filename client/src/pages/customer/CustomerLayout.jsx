import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FiHome,
  FiUser,
  FiPackage,
  FiShoppingBag,
  FiFileText,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
} from 'react-icons/fi';
import { Logo } from '../../components/common/Logo';
import { useAuth } from '../../context/AuthContext';
import '../Dashboard.css';

const NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: <FiHome size={18} />, end: true },
  { label: 'Profile & Business', to: '/dashboard/profile', icon: <FiUser size={18} /> },
  { label: 'Products', to: '/dashboard/products', icon: <FiPackage size={18} /> },
  { label: 'Orders', to: '/dashboard/orders', icon: <FiShoppingBag size={18} /> },
  { label: 'Quotations', to: '/dashboard/quotations', icon: <FiFileText size={18} /> },
  { label: 'Account Settings', to: '/dashboard/settings', icon: <FiSettings size={18} /> },
];

export function CustomerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="av-dash-shell">
      <div
        className={`av-drawer-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`av-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="av-sidebar-brand">
          <Logo variant="dark" size="sm" />
          <button
            type="button"
            className="av-dash-menu-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="av-sidebar-nav" aria-label="Customer Navigation">
          <div className="av-sidebar-section-label">Trade Portal</div>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `av-sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div className="av-sidebar-section-label" style={{ marginTop: '12px' }}>
            Public Site
          </div>
          <NavLink to="/" className="av-sidebar-link">
            <FiExternalLink size={18} />
            <span>Back to Website</span>
          </NavLink>
        </nav>

        <div className="av-sidebar-footer">
          <button
            type="button"
            onClick={handleLogout}
            className="av-sidebar-link"
            style={{
              width: '100%',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--av-danger)',
            }}
          >
            <FiLogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <div className="av-dash-main">
        <header className="av-dash-topbar">
          <div className="av-dash-topbar-left">
            <button
              type="button"
              className="av-dash-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <FiMenu size={20} />
            </button>
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>
              Customer Dashboard
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="badge badge-primary">
              {user?.businessName || 'Trade Account'}
            </span>
          </div>
        </header>

        <main className="av-dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

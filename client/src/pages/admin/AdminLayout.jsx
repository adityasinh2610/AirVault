import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  FiGrid,
  FiUsers,
  FiPackage,
  FiShoppingCart,
  FiFileText,
  FiLayers,
  FiShield,
  FiSettings,
  FiLogOut,
  FiMenu,
  FiX,
  FiExternalLink,
} from 'react-icons/fi';
import { Logo } from '../../components/common/Logo';
import { useAuth } from '../../context/AuthContext';
import '../Dashboard.css';

const ADMIN_NAV = [
  { label: 'Overview', to: '/admin', icon: <FiGrid size={18} />, end: true },
  { label: 'Customer Management', to: '/admin/customers', icon: <FiUsers size={18} /> },
  { label: 'Admin Management', to: '/admin/admins', icon: <FiShield size={18} /> },
  { label: 'Product Catalog', to: '/admin/catalog', icon: <FiPackage size={18} />, future: true },
  { label: 'Product Categories', to: '/admin/categories', icon: <FiLayers size={18} /> },
  { label: 'Order Management', to: '/admin/orders', icon: <FiShoppingCart size={18} />, future: true },
  { label: 'Quotations', to: '/admin/quotations', icon: <FiFileText size={18} />, future: true },
  { label: 'Profile & Settings', to: '/admin/settings', icon: <FiSettings size={18} /> },
];

export function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="av-dash-shell av-admin-shell">
      <div
        className={`av-drawer-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`av-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="av-sidebar-brand">
          <Logo variant="light" size="sm" />
          <button
            type="button"
            className="av-dash-menu-btn"
            style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="av-sidebar-nav" aria-label="Admin Navigation">
          <div className="av-sidebar-section-label">Administration</div>
          {ADMIN_NAV.map((item) => (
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
              <span style={{ flex: 1 }}>{item.label}</span>
            </NavLink>
          ))}

          <div className="av-sidebar-section-label" style={{ marginTop: '12px' }}>
            Storefront
          </div>
          <NavLink to="/" className="av-sidebar-link">
            <FiExternalLink size={18} />
            <span>Public Website</span>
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
              color: '#fca5a5',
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
              Admin Control Center
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="badge badge-primary">
              <FiShield size={12} />
              {user?.fullName}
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

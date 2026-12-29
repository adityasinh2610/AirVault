import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import { Logo } from './Logo';
import { COMPANY_INFO } from '../../data/categories';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="av-footer">
      <div className="container">
        <div className="av-footer-grid">
          <div>
            <Logo variant="light" />
            <p className="av-footer-desc">
              {COMPANY_INFO.legalName} distributes HVAC spare parts, components,
              and refrigeration supplies for licensed Australian tradespeople.
            </p>
          </div>

          <div>
            <h4 className="av-footer-heading">Company</h4>
            <ul className="av-footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="av-footer-heading">Trade Portals</h4>
            <ul className="av-footer-links">
              <li><Link to="/login">Customer Login</Link></li>
              <li><Link to="/register">Register Trade Account</Link></li>
              <li><Link to="/admin/login">Admin Portal</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="av-footer-heading">Location &amp; Contact</h4>
            <div className="av-footer-contact-item">
              <FiMapPin size={16} style={{ flexShrink: 0, marginTop: 3, color: '#38BDF8' }} />
              <span>{COMPANY_INFO.location}</span>
            </div>
            <div className="av-footer-contact-item">
              <FiMail size={16} style={{ flexShrink: 0, marginTop: 3, color: '#38BDF8' }} />
              <span>{COMPANY_INFO.placeholders.email}</span>
            </div>
            <div className="av-footer-contact-item">
              <FiPhone size={16} style={{ flexShrink: 0, marginTop: 3, color: '#38BDF8' }} />
              <span>{COMPANY_INFO.placeholders.phone}</span>
            </div>
          </div>
        </div>

        <div className="av-footer-bottom">
          <span>
            &copy; {year} {COMPANY_INFO.legalName}. All rights reserved.
          </span>
          <span>AirVault Trade Platform &bull; Guildford, NSW 2161</span>
        </div>
      </div>
    </footer>
  );
}

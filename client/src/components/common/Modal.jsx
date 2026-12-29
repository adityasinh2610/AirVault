import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import './Modal.css';

export function Modal({ isOpen, onClose, title, children, footer }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="av-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="av-modal-title"
    >
      <div className="av-modal">
        <div className="av-modal-header">
          <h3 id="av-modal-title" className="av-modal-title">
            {title}
          </h3>
          <button
            type="button"
            className="av-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>
        </div>
        <div className="av-modal-body">{children}</div>
        {footer && <div className="av-modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

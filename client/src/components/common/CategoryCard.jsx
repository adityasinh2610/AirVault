import React from 'react';
import './CategoryCard.css';

function CategoryIllustration({ type, color }) {
  switch (type) {
    case 'filtration':
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="64" height="60" rx="6" stroke={color} strokeWidth="2.5" fill="#FFFFFF" />
          <path d="M24 24L32 72L40 24L48 72L56 24L64 72L72 24" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="16" y1="30" x2="80" y2="30" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="16" y1="66" x2="80" y2="66" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'compressor':
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="26" y="22" width="44" height="54" rx="14" stroke={color} strokeWidth="2.5" fill="#FFFFFF" />
          <path d="M20 76H76" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M38 22V14H46" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 22V16H68" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="49" r="11" stroke="#0EA5E9" strokeWidth="2.5" />
          <circle cx="48" cy="49" r="3.5" fill={color} />
        </svg>
      );
    case 'motor':
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="28" stroke={color} strokeWidth="2.5" fill="#FFFFFF" />
          <circle cx="48" cy="48" r="7" fill={color} />
          <path d="M48 41C48 28 60 24 62 34C64 42 54 46 48 48Z" fill="#0EA5E9" fillOpacity="0.85" />
          <path d="M54 52C66 56 64 68 54 66C46 64 46 54 48 48Z" fill="#0EA5E9" fillOpacity="0.85" />
          <path d="M42 52C32 60 24 52 32 44C38 38 44 44 48 48Z" fill="#0EA5E9" fillOpacity="0.85" />
        </svg>
      );
    case 'capacitor':
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="30" y="24" width="36" height="52" rx="6" stroke={color} strokeWidth="2.5" fill="#FFFFFF" />
          <rect x="36" y="14" width="6" height="10" rx="2" fill="#0EA5E9" />
          <rect x="54" y="14" width="6" height="10" rx="2" fill="#0EA5E9" />
          <line x1="30" y1="36" x2="66" y2="36" stroke={color} strokeWidth="2" />
          <path d="M45 46L41 54H49L45 62" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'brassware':
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <path d="M22 44H74V54H22V44Z" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <rect x="38" y="34" width="20" height="30" rx="4" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <path d="M44 22H52V34H44V22Z" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <rect x="16" y="40" width="8" height="18" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          <rect x="72" y="40" width="8" height="18" rx="2" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
        </svg>
      );
    default:
      return (
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <rect x="20" y="22" width="56" height="52" rx="8" fill="#FFFFFF" stroke={color} strokeWidth="2.5" />
          <circle cx="38" cy="44" r="9" stroke="#0EA5E9" strokeWidth="2.5" />
          <path d="M54 38H68M54 48H68M28 60H68" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CategoryCard({ category }) {
  return (
    <article className="av-cat-card">
      <div className="av-cat-visual">
        <CategoryIllustration type={category.imageType} color={category.accentColor} />
      </div>
      <div className="av-cat-body">
        <h3 className="av-cat-title">{category.title}</h3>
        <p className="av-cat-desc">{category.shortDesc}</p>
        <div className="av-cat-tags">
          {category.applications.map((app) => (
            <span key={app} className="av-cat-tag">
              {app}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { Language } from '../types';

interface LanguageSelectorProps {
  lang: Language;
  onChange: (lang: Language) => void;
}

export const FlagSvg: React.FC<{ code: Language }> = ({ code }) => {
  switch (code) {
    case 'it':
      return (
        <svg width="20" height="14" viewBox="0 0 3 2" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="1" height="2" x="0" fill="#009246" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#CE2B37" />
        </svg>
      );
    case 'en':
      return (
        <svg width="20" height="14" viewBox="0 0 60 40" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
          <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="12" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7" />
        </svg>
      );
    case 'fr':
      return (
        <svg width="20" height="14" viewBox="0 0 3 2" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="1" height="2" x="0" fill="#0055A4" />
          <rect width="1" height="2" x="1" fill="#FFFFFF" />
          <rect width="1" height="2" x="2" fill="#EF4135" />
        </svg>
      );
    case 'es':
      return (
        <svg width="20" height="14" viewBox="0 0 3 2" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="3" height="2" fill="#AA151B" />
          <rect width="3" height="1" y="0.5" fill="#F1BF00" />
        </svg>
      );
    case 'fil':
      return (
        <svg width="20" height="14" viewBox="0 0 60 40" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="60" height="20" y="0" fill="#0038A8" />
          <rect width="60" height="20" y="20" fill="#CE1126" />
          <polygon points="0,0 28,20 0,40" fill="#FFFFFF" />
          <circle cx="10" cy="20" r="4" fill="#FCD116" />
        </svg>
      );
    case 'si':
      return (
        <svg width="20" height="14" viewBox="0 0 60 40" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="60" height="40" fill="#FFBE29" />
          <rect width="10" height="32" x="4" y="4" fill="#00534E" />
          <rect width="10" height="32" x="14" y="4" fill="#EB7400" />
          <rect width="30" height="32" x="26" y="4" fill="#8D153A" />
          <circle cx="41" cy="20" r="6" fill="#FFBE29" />
        </svg>
      );
    case 'tr':
      return (
        <svg width="20" height="14" viewBox="0 0 60 40" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="60" height="40" fill="#E30A17" />
          <circle cx="24" cy="20" r="9" fill="#FFFFFF" />
          <circle cx="26.5" cy="20" r="7.2" fill="#E30A17" />
          <polygon points="36,20 40,18.5 38.5,22 38.5,18 40,21.5" fill="#FFFFFF" />
        </svg>
      );
    case 'ar':
      return (
        <svg width="20" height="14" viewBox="0 0 60 40" style={{ borderRadius: 2, flexShrink: 0 }}>
          <rect width="60" height="40" fill="#006C35" />
          <rect width="26" height="4" x="17" y="16" rx="2" fill="#FFFFFF" />
          <rect width="22" height="2.5" x="19" y="24" rx="1" fill="#FFFFFF" />
        </svg>
      );
  }
};

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ lang, onChange }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGE_OPTIONS.find((o) => o.code === lang) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={wrapRef} className="lang-dropdown-wrap">
      <button
        type="button"
        className="select-pill lang-dropdown-btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <FlagSvg code={current.code} />
        <span>{current.label}</span>
        <ChevronDown size={14} color="var(--ink-secondary)" />
      </button>

      {open && (
        <div className="lang-dropdown-menu" role="listbox">
          {LANGUAGE_OPTIONS.map((opt) => (
            <button
              key={opt.code}
              type="button"
              role="option"
              aria-selected={opt.code === lang}
              className={`lang-dropdown-item ${opt.code === lang ? 'active' : ''}`}
              onClick={() => {
                onChange(opt.code);
                setOpen(false);
              }}
            >
              <FlagSvg code={opt.code} />
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { KeyRound, Lock, X } from 'lucide-react';
import { Translations } from '../i18n/translations';

interface OperatorLoginModalProps {
  t: Translations;
  expectedPin: string;
  onSuccess: () => void;
  onClose: () => void;
}

export const OperatorLoginModal: React.FC<OperatorLoginModalProps> = ({
  t,
  expectedPin,
  onSuccess,
  onClose,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === expectedPin) {
      setError(false);
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'var(--terracotta-soft)',
                color: 'var(--terracotta)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Lock size={18} />
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
              {t.operator.loginTitle}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.actions.close}>
            <X size={20} />
          </button>
        </div>

        <p style={{ margin: '0 0 16px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
          {t.operator.loginSubtitle}
        </p>

        <form onSubmit={handleSubmit} className="form-grid">
          <div>
            <label className="field-label">{t.operator.pinLabel}</label>
            <input
              type="password"
              className="field-input"
              autoFocus
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              placeholder={t.operator.pinPlaceholder}
            />
          </div>

          {error && (
            <div style={{ color: 'var(--danger)', fontSize: '0.84rem', fontWeight: 600 }}>
              {t.operator.pinError}
            </div>
          )}

          <div
            style={{
              fontSize: '0.76rem',
              color: 'var(--ink-muted)',
              background: 'var(--bg-page)',
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-warm)',
            }}
          >
            <KeyRound size={12} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            {t.operator.defaultPinHint}
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              {t.actions.cancel}
            </button>
            <button type="submit" className="btn-primary">
              {t.actions.unlock}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

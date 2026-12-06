import React, { useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Church,
  Eye,
  Filter,
  Globe,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { TUTORIAL_TRANSLATIONS } from '../i18n/tutorialTranslations';
import { Language } from '../types';
import { FlagSvg } from './LanguageSelector';

interface OnboardingModalProps {
  lang: Language;
  startAtLanguageStep: boolean;
  onSelectLanguage: (lang: Language) => void;
  onFinish: () => void;
}

const STEP_ICONS = [CalendarDays, Filter, Eye, Lock, Globe];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  lang,
  startAtLanguageStep,
  onSelectLanguage,
  onFinish,
}) => {
  const [stepIndex, setStepIndex] = useState<number>(startAtLanguageStep ? -1 : 0);
  const tt = TUTORIAL_TRANSLATIONS[lang];
  const totalSteps = tt.steps.length;

  if (stepIndex === -1) {
    return (
      <div className="modal-backdrop">
        <div className="modal-card" style={{ maxWidth: 520 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 10, marginBottom: 18 }}>
            <div className="brand-emblem" style={{ width: 54, height: 54, borderRadius: 16 }}>
              <Church size={28} strokeWidth={2.2} />
            </div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
              {tt.chooseLangTitle}
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              {tt.chooseLangSubtitle}
            </p>
          </div>

          <div className="lang-picker-grid">
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = opt.code === lang;
              return (
                <button
                  key={opt.code}
                  type="button"
                  className={`lang-picker-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onSelectLanguage(opt.code)}
                >
                  <FlagSvg code={opt.code} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, gap: 10 }}>
            <button type="button" className="btn-ghost" onClick={onFinish}>
              {tt.skipTutorial}
            </button>
            <button type="button" className="btn-primary" onClick={() => setStepIndex(0)}>
              <Sparkles size={15} />
              {tt.startTutorial}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentStep = tt.steps[stepIndex];
  const StepIcon = STEP_ICONS[stepIndex] ?? Sparkles;
  const isLast = stepIndex === totalSteps - 1;

  return (
    <div className="modal-backdrop" onClick={onFinish}>
      <div className="modal-card" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'var(--terracotta-soft)',
                color: 'var(--terracotta)',
                display: 'grid',
                placeItems: 'center',
                flexShrink: 0,
              }}
            >
              <StepIcon size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--terracotta)' }}>
                {stepIndex + 1} / {totalSteps}
              </div>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
                {currentStep.title}
              </h2>
            </div>
          </div>
          <button type="button" className="icon-btn" onClick={onFinish} aria-label={tt.skipTutorial}>
            <X size={20} />
          </button>
        </div>

        <div className="tutorial-step-box">
          <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--ink-primary)' }}>
            {currentStep.description}
          </p>
          {currentStep.tip && (
            <div
              style={{
                marginTop: 12,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--ochre-soft)',
                fontSize: '0.84rem',
                fontWeight: 600,
                color: 'var(--ink-primary)',
              }}
            >
              {currentStep.tip}
            </div>
          )}
        </div>

        <div className="tutorial-dots" aria-hidden="true">
          {tt.steps.map((_, idx) => (
            <span key={idx} className={`tutorial-dot ${idx === stepIndex ? 'active' : ''}`} />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              if (stepIndex === 0 && startAtLanguageStep) {
                setStepIndex(-1);
              } else if (stepIndex > 0) {
                setStepIndex((i) => i - 1);
              } else {
                onFinish();
              }
            }}
          >
            <ChevronLeft size={15} />
            {stepIndex === 0 && !startAtLanguageStep ? tt.skipTutorial : tt.prev}
          </button>

          {!isLast ? (
            <button type="button" className="btn-primary" onClick={() => setStepIndex((i) => i + 1)}>
              {tt.next}
              <ChevronRight size={15} />
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={onFinish}>
              {tt.finish}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

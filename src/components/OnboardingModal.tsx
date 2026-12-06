import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Church, Sparkles, X } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { TUTORIAL_TRANSLATIONS, TourTargetId } from '../i18n/tutorialTranslations';
import { Language } from '../types';
import { FlagSvg } from './LanguageSelector';

interface OnboardingModalProps {
  lang: Language;
  startAtLanguageStep: boolean;
  onSelectLanguage: (lang: Language) => void;
  onFinish: () => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findVisibleTarget(targetId: TourTargetId): HTMLElement | null {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>(`[data-tour="${targetId}"]`));
  for (const el of candidates) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      return el;
    }
  }
  return null;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  lang,
  startAtLanguageStep,
  onSelectLanguage,
  onFinish,
}) => {
  const [stepIndex, setStepIndex] = useState<number>(startAtLanguageStep ? -1 : 0);
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);

  const tt = TUTORIAL_TRANSLATIONS[lang];
  const visibleSteps =
    stepIndex >= 0
      ? tt.steps.filter((s) => findVisibleTarget(s.target) !== null)
      : tt.steps;
  const activeSteps = visibleSteps.length > 0 ? visibleSteps : tt.steps;
  const totalSteps = activeSteps.length;
  const safeIndex = stepIndex >= 0 ? Math.min(stepIndex, totalSteps - 1) : -1;
  const currentStep = safeIndex >= 0 ? activeSteps[safeIndex] : null;

  const measureTarget = () => {
    if (!currentStep) {
      setTargetRect(null);
      return;
    }
    const el = findVisibleTarget(currentStep.target);
    if (!el) {
      setTargetRect(null);
      return;
    }
    const r = el.getBoundingClientRect();
    const pad = 6;
    setTargetRect({
      top: Math.max(4, r.top - pad),
      left: Math.max(4, r.left - pad),
      width: Math.min(window.innerWidth - 8, r.width + pad * 2),
      height: r.height + pad * 2,
    });
  };

  useLayoutEffect(() => {
    if (!currentStep) return;
    const el = findVisibleTarget(currentStep.target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }
    const t1 = window.setTimeout(measureTarget, 80);
    const t2 = window.setTimeout(measureTarget, 340);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [stepIndex, lang]);

  useEffect(() => {
    if (stepIndex < 0) return;
    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [stepIndex]);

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

  if (!currentStep) return null;
  const isLast = safeIndex === totalSteps - 1;

  // Decide tooltip vertical placement: below target if space permits, else above, or pinned nicely on mobile
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
  const isMobile = vw <= 768;

  let tooltipStyle: React.CSSProperties = {};
  if (isMobile) {
    const targetInBottomHalf = targetRect ? targetRect.top + targetRect.height / 2 > vh * 0.48 : false;
    tooltipStyle = targetInBottomHalf
      ? { top: 16, left: 12, right: 12 }
      : { bottom: 16, left: 12, right: 12 };
  } else if (targetRect) {
    const spaceBelow = vh - (targetRect.top + targetRect.height);
    const showBelow = spaceBelow >= 220 || targetRect.top < 210;
    const clampedLeft = Math.max(16, Math.min(vw - 416, targetRect.left));
    tooltipStyle = showBelow
      ? { top: Math.min(vh - 230, targetRect.top + targetRect.height + 14), left: clampedLeft, width: 396 }
      : { bottom: Math.min(vh - 230, vh - targetRect.top + 14), left: clampedLeft, width: 396 };
  } else {
    tooltipStyle = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 396 };
  }

  return (
    <div className="spotlight-layer" onClick={onFinish}>
      {targetRect && (
        <div
          className="spotlight-ring"
          style={{
            top: targetRect.top,
            left: targetRect.left,
            width: targetRect.width,
            height: targetRect.height,
          }}
        />
      )}

      <div
        className="spotlight-tooltip"
        style={tooltipStyle}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10, marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: '0.74rem', fontWeight: 700, color: 'var(--terracotta)' }}>
              {safeIndex + 1} / {totalSteps}
            </div>
            <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
              {currentStep.title}
            </h3>
          </div>
          <button type="button" className="icon-btn" onClick={onFinish} aria-label={tt.skipTutorial}>
            <X size={18} />
          </button>
        </div>

        <p style={{ margin: '0 0 14px', fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--ink-secondary)' }}>
          {currentStep.description}
        </p>

        <div className="tutorial-dots" style={{ margin: '0 0 14px' }} aria-hidden="true">
          {activeSteps.map((_, idx) => (
            <span key={idx} className={`tutorial-dot ${idx === safeIndex ? 'active' : ''}`} />
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              if (safeIndex === 0 && startAtLanguageStep) {
                setStepIndex(-1);
              } else if (safeIndex > 0) {
                setStepIndex(safeIndex - 1);
              } else {
                onFinish();
              }
            }}
          >
            <ChevronLeft size={15} />
            {safeIndex === 0 && !startAtLanguageStep ? tt.skipTutorial : tt.prev}
          </button>

          {!isLast ? (
            <button type="button" className="btn-primary" onClick={() => setStepIndex(safeIndex + 1)}>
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

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { THEME_PALETTE } from '../../data/themePalette';
import { MiniGameHost } from '../../games/MiniGameHost';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay } from '../../types/advent';
import { EnvelopeStage } from './EnvelopeStage';
import { LetterPaper } from './LetterPaper';

export type ModalStage = 'game' | 'envelope' | 'letter';

interface DayExperienceModalProps {
  day: AdventDay | null;
  stage: ModalStage;
  alreadyOpened: boolean;
  isSoundOn: boolean;
  onToggleSound: () => void;
  onStageChange: (stage: ModalStage) => void;
  onMarkDayOpened: (dayNumber: number) => void;
  isCouponRedeemed: (code: string) => boolean;
  onToggleCoupon: (code: string) => void;
  onClose: () => void;
}

const STAGES: Array<{ id: ModalStage; label: string }> = [
  { id: 'game', label: 'Juego' },
  { id: 'envelope', label: 'Sobre' },
  { id: 'letter', label: 'Carta' },
];

export const DayExperienceModal: React.FC<DayExperienceModalProps> = ({
  day,
  stage,
  alreadyOpened,
  isSoundOn,
  onToggleSound,
  onStageChange,
  onMarkDayOpened,
  isCouponRedeemed,
  onToggleCoupon,
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!day) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const backdrop = backdropRef.current;
    if (backdrop) {
      anime.remove(backdrop);
      anime({
        targets: backdrop,
        opacity: [0, 1],
        duration: reducedMotion ? 110 : 240,
        easing: 'easeOutQuad',
      });
    }

    const dialog = dialogRef.current;
    if (dialog) {
      anime.remove(dialog);
      anime({
        targets: dialog,
        opacity: [0, 1],
        scale: reducedMotion ? [1, 1] : [0.94, 1],
        translateY: reducedMotion ? [0, 0] : [20, 0],
        duration: reducedMotion ? 130 : 400,
        easing: 'easeOutExpo',
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (backdrop) anime.remove(backdrop);
      if (dialog) anime.remove(dialog);
    };
  }, [day, onClose, reducedMotion]);

  if (!day) {
    return null;
  }

  const palette = THEME_PALETTE[day.theme];
  const currentIdx = STAGES.findIndex((s) => s.id === stage);

  const handleEnvelopeOpened = () => {
    onMarkDayOpened(day.day);
    onStageChange('letter');
  };

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#3B2E38]/30 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`Experiencia del día ${day.day}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full sm:max-w-2xl max-h-[94dvh] sm:max-h-[92vh] overflow-y-auto rounded-t-[26px] sm:rounded-[28px] bg-white border border-[var(--border-subtle)] shadow-elevated px-4 pt-3 pb-safe sm:p-7 sm:my-auto"
      >
        <div className="sticky top-0 z-30 -mx-4 px-4 pt-1 pb-2.5 sm:static sm:mx-0 sm:px-0 sm:pt-0 sm:pb-0 mb-3 sm:mb-4 bg-white/95 backdrop-blur-sm flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] sm:border-b-0">
          {/* Píldoras de progreso conectadas */}
          <div className="flex items-center gap-1" aria-label="Progreso de apertura del sobre">
            {STAGES.map((item, idx) => {
              const isActive = item.id === stage;
              const isPassed = idx < currentIdx;
              return (
                <React.Fragment key={item.id}>
                  <span
                    style={{
                      backgroundColor: isActive
                        ? palette.bg
                        : isPassed
                        ? palette.bgSoft
                        : '#FFFDF9',
                      borderColor: isActive || isPassed ? palette.sealAccent : 'rgba(110,91,104,0.2)',
                    }}
                    className={`px-2.5 py-1 rounded-full border font-pixel text-[11px] font-bold transition-colors ${
                      isActive ? 'text-ink-primary' : isPassed ? 'text-ink-primary' : 'text-ink-secondary'
                    }`}
                  >
                    {item.label}
                  </span>
                  {idx < STAGES.length - 1 && (
                    <span
                      style={{
                        backgroundColor: idx < currentIdx ? palette.sealAccent : 'rgba(110,91,104,0.2)',
                      }}
                      className="w-3 h-0.5 rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onToggleSound}
              className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center text-ink-primary hover:bg-pastel-vanilla/60 transition-colors cursor-pointer"
              aria-label={isSoundOn ? 'Silenciar sonidos suaves' : 'Activar sonidos suaves'}
              aria-pressed={isSoundOn}
            >
              {isSoundOn ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 18V6L19 4V16"
                    stroke="#C86D88"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="6.5" cy="18" r="2.4" fill="#F9D8E6" stroke="#3B2E38" strokeWidth="1.4" />
                  <circle cx="16.5" cy="16" r="2.4" fill="#F9D8E6" stroke="#3B2E38" strokeWidth="1.4" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M9 18V6L19 4V16"
                    stroke="#6E5B68"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line x1="4" y1="4" x2="20" y2="20" stroke="#C86D88" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center text-ink-primary hover:bg-pastel-rose/40 transition-colors cursor-pointer"
              aria-label="Cerrar ventana"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="#3B2E38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {stage === 'game' && (
          <MiniGameHost
            day={day}
            alreadyOpened={alreadyOpened}
            onUnlockEnvelope={() => onStageChange('envelope')}
            onGoToLetterDirectly={
              alreadyOpened ? () => onStageChange('letter') : undefined
            }
          />
        )}

        {stage === 'envelope' && (
          <EnvelopeStage day={day} onOpened={handleEnvelopeOpened} />
        )}

        {stage === 'letter' && (
          <LetterPaper
            day={day}
            isCouponRedeemed={isCouponRedeemed}
            onToggleCoupon={onToggleCoupon}
            onReplayMiniGame={() => onStageChange('game')}
            onViewEnvelope={() => onStageChange('envelope')}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
};

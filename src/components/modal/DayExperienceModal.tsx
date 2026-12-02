import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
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
  onStageChange: (stage: ModalStage) => void;
  onMarkDayOpened: (dayNumber: number) => void;
  isCouponRedeemed: (code: string) => boolean;
  onToggleCoupon: (code: string) => void;
  onClose: () => void;
}

export const DayExperienceModal: React.FC<DayExperienceModalProps> = ({
  day,
  stage,
  alreadyOpened,
  onStageChange,
  onMarkDayOpened,
  isCouponRedeemed,
  onToggleCoupon,
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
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

    const dialog = dialogRef.current;
    if (dialog) {
      anime.remove(dialog);
      anime({
        targets: dialog,
        opacity: [0, 1],
        scale: reducedMotion ? [1, 1] : [0.95, 1],
        translateY: reducedMotion ? [0, 0] : [16, 0],
        duration: reducedMotion ? 130 : 380,
        easing: 'easeOutExpo',
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (dialog) anime.remove(dialog);
    };
  }, [day, onClose, reducedMotion]);

  if (!day) {
    return null;
  }

  const handleEnvelopeOpened = () => {
    onMarkDayOpened(day.day);
    onStageChange('letter');
  };

  return (
    <div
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
        <div className="sticky top-0 z-30 -mx-4 px-4 pt-1 pb-2.5 sm:static sm:mx-0 sm:px-0 sm:pt-0 sm:pb-0 mb-3 sm:mb-4 bg-white/95 backdrop-blur-sm flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] sm:border-b-0">
          <div className="flex items-center gap-1.5 font-pixel text-xs font-semibold text-ink-secondary">
            <span className={stage === 'game' ? 'text-ink-primary font-bold' : ''}>Juego</span>
            <span aria-hidden="true">·</span>
            <span className={stage === 'envelope' ? 'text-ink-primary font-bold' : ''}>Sobre</span>
            <span aria-hidden="true">·</span>
            <span className={stage === 'letter' ? 'text-ink-primary font-bold' : ''}>Carta</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center text-ink-primary hover:bg-pastel-rose/40 transition-colors cursor-pointer shrink-0"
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

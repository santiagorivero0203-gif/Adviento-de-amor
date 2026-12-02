import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CountdownPill } from '../calendar/CountdownPill';

interface ProgressRibbonProps {
  openedCount: number;
  totalCount?: number;
  nextUnlockTarget: { day: number; targetDate: Date } | null;
  unlockAllDays: boolean;
}

export const ProgressRibbon: React.FC<ProgressRibbonProps> = ({
  openedCount,
  totalCount = 24,
  nextUnlockTarget,
  unlockAllDays,
}) => {
  const reducedMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement | null>(null);
  const percentage = Math.min(100, Math.round((openedCount / totalCount) * 100));

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    anime.remove(bar);
    anime({
      targets: bar,
      scaleX: percentage / 100,
      duration: reducedMotion ? 120 : 650,
      easing: 'easeOutExpo',
    });

    return () => {
      anime.remove(bar);
    };
  }, [percentage, reducedMotion]);

  return (
    <section
      aria-label="Progreso del calendario"
      className="relative z-10 max-w-3xl mx-auto mb-5 sm:mb-8 px-3 sm:px-4"
    >
      <div className="rounded-[20px] sm:rounded-[24px] bg-white/90 backdrop-blur-sm border border-[var(--border-subtle)] shadow-soft p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20.2C12 20.2 4.3 15.1 4.3 9.7C4.3 7.1 6.4 5 9 5C10.5 5 11.4 5.7 12 6.8C12.6 5.7 13.5 5 15 5C17.6 5 19.7 7.1 19.7 9.7C19.7 15.1 12 20.2 12 20.2Z"
                  fill="#F9D8E6"
                  stroke="#C86D88"
                  strokeWidth="1.7"
                />
              </svg>
              <span className="text-xs sm:text-sm font-semibold text-ink-primary">
                Sobres descubiertos
              </span>
            </div>

            <span className="text-xs sm:text-sm font-bold text-ink-primary">
              {openedCount} / {totalCount}
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-paper border border-[var(--border-subtle)] overflow-hidden">
            <div
              ref={barRef}
              style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }}
              className="w-full h-full rounded-full bg-gradient-to-r from-[#E9B9CE] via-[#CABAEF] to-[#F2C3A4]"
            />
          </div>
        </div>

        <div className="sm:pl-2 flex justify-start sm:justify-end">
          <CountdownPill
            nextUnlockTarget={nextUnlockTarget}
            openedCount={openedCount}
            unlockAllDays={unlockAllDays}
          />
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { PixelSprite } from '../../games/pixelSprites';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CountdownPill } from '../calendar/CountdownPill';

interface ProgressRibbonProps {
  openedCount: number;
  totalCount?: number;
  unlockedTreasuresCount: number;
  nextUnlockTarget: { day: number; targetDate: Date } | null;
  unlockAllDays: boolean;
  onOpenVault: () => void;
  onOpenArcade: () => void;
}

const MILESTONES = [6, 12, 18, 24];

export const ProgressRibbon: React.FC<ProgressRibbonProps> = ({
  openedCount,
  totalCount = 24,
  unlockedTreasuresCount,
  nextUnlockTarget,
  unlockAllDays,
  onOpenVault,
  onOpenArcade,
}) => {
  const reducedMotion = useReducedMotion();
  const barRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const percentage = Math.min(100, Math.round((openedCount / totalCount) * 100));

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    anime.remove(bar);
    anime({
      targets: bar,
      scaleX: percentage / 100,
      duration: reducedMotion ? 120 : 680,
      easing: 'easeOutExpo',
    });

    return () => {
      anime.remove(bar);
    };
  }, [percentage, reducedMotion]);

  useEffect(() => {
    const sheen = sheenRef.current;
    if (!sheen || reducedMotion || openedCount === 0) return;

    anime.remove(sheen);
    const sweep = anime({
      targets: sheen,
      translateX: ['-100%', '350%'],
      duration: 2800,
      delay: 900,
      endDelay: 2200,
      loop: true,
      easing: 'easeInOutSine',
    });

    return () => {
      sweep.pause();
      anime.remove(sheen);
    };
  }, [openedCount, reducedMotion]);

  return (
    <section
      aria-label="Progreso del calendario y accesos especiales"
      className="relative z-10 max-w-3xl mx-auto mb-5 sm:mb-8 px-3 sm:px-4 space-y-2.5"
    >
      <div className="rounded-[20px] sm:rounded-[24px] bg-white/92 backdrop-blur-sm border border-[var(--border-subtle)] shadow-soft p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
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

          <div className="relative w-full h-3 rounded-full bg-paper border border-[var(--border-subtle)] overflow-hidden">
            <div
              ref={barRef}
              style={{ transformOrigin: 'left center', transform: 'scaleX(0)' }}
              className="relative w-full h-full rounded-full bg-gradient-to-r from-[#E9B9CE] via-[#CABAEF] to-[#F2C3A4] overflow-hidden"
            >
              <div
                ref={sheenRef}
                aria-hidden="true"
                className="w-1/3 h-full bg-white/45 -skew-x-12"
              />
            </div>
          </div>

          {/* Marcadores de hitos (6, 12, 18, 24) */}
          <div className="flex items-center justify-between px-0.5 pt-0.5" aria-hidden="true">
            {MILESTONES.map((step) => {
              const reached = openedCount >= step;
              return (
                <div key={step} className="inline-flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M8 1.5L9.8 5.9L14.5 6.4L11 9.5L12 14.2L8 11.7L4 14.2L5 9.5L1.5 6.4L6.2 5.9L8 1.5Z"
                      fill={reached ? '#FDF2C8' : '#FFFFFF'}
                      stroke={reached ? '#A68436' : 'rgba(110,91,104,0.35)'}
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className={`font-pixel text-[10.5px] font-bold ${
                      reached ? 'text-ink-primary' : 'text-ink-secondary'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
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

      {/* Accesos rápidos editoriales: Álbum y Vales + Rincón de Jueguitos */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onOpenVault}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/95 border border-[var(--border-subtle)] shadow-soft text-xs sm:text-sm font-bold text-ink-primary hover:bg-pastel-rose/35 transition-colors cursor-pointer"
        >
          <PixelSprite kind="pixel-camera" size={20} accentColor="#C86D88" />
          <span>Álbum y Vales</span>
          <span className="px-2 py-0.5 rounded-full bg-pastel-rose/60 font-pixel text-[11px] font-bold text-ink-primary">
            {unlockedTreasuresCount}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenArcade}
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/95 border border-[var(--border-subtle)] shadow-soft text-xs sm:text-sm font-bold text-ink-primary hover:bg-pastel-lavender/45 transition-colors cursor-pointer"
        >
          <PixelSprite kind="pixel-controller" size={20} accentColor="#7D69AC" />
          <span>Rincón de Jueguitos</span>
        </button>
      </div>
    </section>
  );
};

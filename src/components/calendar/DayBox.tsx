import React, { useEffect, useMemo, useRef } from 'react';
import { THEME_PALETTE } from '../../data/themePalette';
import {
  animateBoxHover,
  animateLockedShake,
  animateReadyPulse,
} from '../../animations/gridChoreography';
import { getDayLetterObjects, PixelSprite } from '../../games/pixelSprites';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay, DayBoxStatus } from '../../types/advent';

interface DayBoxProps {
  day: AdventDay;
  status: DayBoxStatus;
  onSelect: (day: AdventDay, status: DayBoxStatus) => void;
  registerCardRef?: (el: HTMLElement | null) => void;
}

export const DayBox: React.FC<DayBoxProps> = ({
  day,
  status,
  onSelect,
  registerCardRef,
}) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[day.theme];
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const pulseDotRef = useRef<HTMLSpanElement | null>(null);
  const primaryObj = useMemo(() => getDayLetterObjects(day)[0], [day]);

  useEffect(() => {
    if (status !== 'ready') return;
    return animateReadyPulse(pulseDotRef.current, reducedMotion);
  }, [status, reducedMotion]);

  const handleClick = () => {
    if (status === 'locked') {
      animateLockedShake(buttonRef.current, reducedMotion);
    }
    onSelect(day, status);
  };

  const setRefs = (el: HTMLButtonElement | null) => {
    buttonRef.current = el;
    registerCardRef?.(el);
  };

  if (status === 'locked') {
    return (
      <button
        ref={setRefs}
        type="button"
        onClick={handleClick}
        className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border border-dashed border-[var(--border-dashed)] bg-paper/75 p-3.5 sm:p-4 text-left flex flex-col justify-between opacity-75 hover:opacity-90 transition-opacity cursor-pointer"
        aria-label={`Día ${day.day} de diciembre, aún bloqueado`}
      >
        <div className="flex items-start justify-between w-full">
          <span className="font-serif text-2xl font-semibold text-ink-secondary">
            {day.day}
          </span>
          <span
            className="w-8 h-8 rounded-full bg-white/80 border border-[var(--border-subtle)] flex items-center justify-center"
            aria-hidden="true"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <rect
                x="5"
                y="11"
                width="14"
                height="9.5"
                rx="2.5"
                stroke="#6E5B68"
                strokeWidth="1.7"
              />
              <path
                d="M8.5 11V8C8.5 6.1 10.1 4.5 12 4.5C13.9 4.5 15.5 6.1 15.5 8V11"
                stroke="#6E5B68"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
            {day.day} Dic
          </p>
          <p className="text-xs text-ink-secondary">Espera tu fecha</p>
        </div>
      </button>
    );
  }

  if (status === 'opened') {
    return (
      <button
        ref={setRefs}
        type="button"
        onClick={handleClick}
        onMouseEnter={() => animateBoxHover(buttonRef.current, true, reducedMotion)}
        onMouseLeave={() => animateBoxHover(buttonRef.current, false, reducedMotion)}
        style={{
          backgroundColor: palette.bgSoft,
          borderColor: palette.border,
        }}
        className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border p-3.5 sm:p-4 text-left flex flex-col justify-between shadow-soft cursor-pointer"
        aria-label={`Día ${day.day}, ${day.boxHint}. Ya abierto, tocar para releer`}
      >
        <div className="flex items-start justify-between w-full">
          <span className="font-serif text-2xl font-semibold text-ink-primary">
            {day.day}
          </span>
          <div className="flex items-center gap-1.5">
            {primaryObj && (
              <PixelSprite kind={primaryObj.kind} size={20} accentColor={palette.sealAccent} />
            )}
            <span
              style={{ backgroundColor: '#FDF2C8', borderColor: '#EBD996' }}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center"
              aria-hidden="true"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5.5 12.5L9.8 16.8L18.5 8"
                  stroke="#3B2E38"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-ink-secondary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 9.5L12 4L20 9.5V18.5C20 19.3 19.3 20 18.5 20H5.5C4.7 20 4 19.3 4 18.5V9.5Z"
                stroke="#6E5B68"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M4.5 10L12 15L19.5 10" stroke="#6E5B68" strokeWidth="1.6" />
            </svg>
            <span className="text-[11px] font-semibold uppercase tracking-wide">Abierta</span>
          </div>
          <p className="text-xs sm:text-[13px] font-semibold text-ink-primary leading-snug line-clamp-2">
            {day.boxHint}
          </p>
        </div>
      </button>
    );
  }

  // Estado 'ready'
  return (
    <button
      ref={setRefs}
      type="button"
      onClick={handleClick}
      onMouseEnter={() => animateBoxHover(buttonRef.current, true, reducedMotion)}
      onMouseLeave={() => animateBoxHover(buttonRef.current, false, reducedMotion)}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.sealAccent,
      }}
      className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border-[1.5px] p-3.5 sm:p-4 text-left flex flex-col justify-between shadow-elevated cursor-pointer"
      aria-label={`Día ${day.day}: ${day.boxHint}. Listo para abrir`}
    >
      <div className="flex items-start justify-between w-full">
        <span className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary leading-none">
          {day.day}
        </span>

        <span
          ref={pulseDotRef}
          style={{ backgroundColor: '#FFFFFF', borderColor: palette.sealAccent }}
          className="w-8 h-8 rounded-full border flex items-center justify-center shadow-soft"
          aria-hidden="true"
        >
          <PixelSprite
            kind={primaryObj?.kind ?? 'pixel-heart'}
            size={20}
            accentColor={palette.sealAccent}
          />
        </span>
      </div>

      <div className="space-y-1.5">
        <span
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.85)', color: '#3B2E38' }}
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-wide"
        >
          Listo para abrir
        </span>
        <p className="text-xs sm:text-[13px] font-bold text-ink-primary leading-snug">
          {day.boxHint}
        </p>
      </div>
    </button>
  );
};

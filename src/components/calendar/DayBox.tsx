import React, { useEffect, useMemo, useRef } from 'react';
import { THEME_PALETTE } from '../../data/themePalette';
import {
  animateBoxHover,
  animateBoxTilt,
  animateHaloBreath,
  animateLockedShake,
  animateLockSwing,
  animateReadyPulse,
} from '../../animations/gridChoreography';
import { getDayLetterObjects, PixelSprite } from '../../games/pixelSprites';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playGentleNudge, playSoftTap } from '../../utils/cozyAudio';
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
  const haloRef = useRef<HTMLSpanElement | null>(null);
  const lockRef = useRef<HTMLSpanElement | null>(null);
  const primaryObj = useMemo(() => getDayLetterObjects(day)[0], [day]);

  const isSpecialDay = day.day === 15 || day.day === 24;
  const hasPhoto = Boolean(day.letter.photos && day.letter.photos.length > 0);
  const hasCoupon = Boolean(day.letter.coupon);
  const hasSong = Boolean(day.letter.song);

  useEffect(() => {
    if (status !== 'ready') return;
    const stopPulse = animateReadyPulse(pulseDotRef.current, reducedMotion);
    const stopHalo = animateHaloBreath(haloRef.current, reducedMotion);
    return () => {
      stopPulse();
      stopHalo();
    };
  }, [status, reducedMotion]);

  const handleClick = () => {
    if (status === 'locked') {
      playGentleNudge();
      animateLockedShake(buttonRef.current, reducedMotion);
      animateLockSwing(lockRef.current, reducedMotion);
    } else {
      playSoftTap();
    }
    onSelect(day, status);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse' || status === 'locked') return;
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    animateBoxTilt(el, -ny * 9, nx * 9, reducedMotion);
  };

  const setRefs = (el: HTMLButtonElement | null) => {
    buttonRef.current = el;
    registerCardRef?.(el);
  };

  const specialCrown = isSpecialDay ? (
    <span
      style={{ backgroundColor: '#FDF2C8', borderColor: '#A68436' }}
      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border text-[10px] font-bold text-ink-primary leading-none"
      aria-hidden="true"
    >
      <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1L9.8 5.8L14.8 6.4L11 9.6L12.1 14.5L8 11.8L3.9 14.5L5 9.6L1.2 6.4L6.2 5.8L8 1Z"
          fill="#A68436"
        />
      </svg>
      <span>{day.day === 24 ? 'Final' : '15'}</span>
    </span>
  ) : null;

  if (status === 'locked') {
    return (
      <button
        ref={setRefs}
        type="button"
        onClick={handleClick}
        className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border border-dashed border-[var(--border-dashed)] bg-paper/75 p-3.5 sm:p-4 text-left flex flex-col justify-between opacity-75 hover:opacity-95 transition-opacity cursor-pointer"
        aria-label={`Día ${day.day} de diciembre, aún bloqueado`}
      >
        <div className="flex items-start justify-between w-full">
          <div className="flex items-center gap-1.5">
            <span className="font-serif text-2xl font-semibold text-ink-secondary">
              {day.day}
            </span>
            {specialCrown}
          </div>
          <span
            ref={lockRef}
            style={{ transformOrigin: 'center top' }}
            className="w-8 h-8 rounded-full bg-white/85 border border-[var(--border-subtle)] flex items-center justify-center"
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
        onPointerMove={handlePointerMove}
        onMouseEnter={() => animateBoxHover(buttonRef.current, true, reducedMotion)}
        onMouseLeave={() => animateBoxHover(buttonRef.current, false, reducedMotion)}
        style={{
          backgroundColor: palette.bgSoft,
          borderColor: palette.border,
          transformStyle: 'preserve-3d',
        }}
        className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border p-3.5 sm:p-4 text-left flex flex-col justify-between shadow-soft cursor-pointer"
        aria-label={`Día ${day.day}. Ya abierto, tocar para releer`}
      >
        <div className="flex items-start justify-between w-full gap-1">
          <div className="flex items-center gap-1.5">
            <span className="font-serif text-2xl font-semibold text-ink-primary">
              {day.day}
            </span>
            {specialCrown}
          </div>
          <div className="flex items-center gap-1">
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

        <div className="flex items-center justify-between gap-1 text-ink-secondary">
          <div className="flex items-center gap-1">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 9.5L12 4L20 9.5V18.5C20 19.3 19.3 20 18.5 20H5.5C4.7 20 4 19.3 4 18.5V9.5Z"
                stroke="#6E5B68"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path d="M4.5 10L12 15L19.5 10" stroke="#6E5B68" strokeWidth="1.6" />
            </svg>
            <span className="text-[10.5px] font-semibold uppercase tracking-wide">Abierta</span>
          </div>

          {/* Micro-indicadores SVG limpios de recuerdos incluidos */}
          <div className="flex items-center gap-1" aria-hidden="true">
            {hasPhoto && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="6" width="18" height="13" rx="2.5" stroke="#6E5B68" strokeWidth="2" />
                <circle cx="12" cy="12.5" r="3" stroke={palette.sealAccent} strokeWidth="2" />
              </svg>
            )}
            {hasSong && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M9 17V6L19 4V15" stroke={palette.sealAccent} strokeWidth="2" strokeLinecap="round" />
                <circle cx="7" cy="17" r="2.2" fill={palette.sealAccent} />
              </svg>
            )}
            {hasCoupon && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="7" width="18" height="10" rx="2" stroke={palette.sealAccent} strokeWidth="2" strokeDasharray="3 2" />
              </svg>
            )}
          </div>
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
      onPointerMove={handlePointerMove}
      onMouseEnter={() => animateBoxHover(buttonRef.current, true, reducedMotion)}
      onMouseLeave={() => animateBoxHover(buttonRef.current, false, reducedMotion)}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.sealAccent,
        transformStyle: 'preserve-3d',
      }}
      className="day-box group relative min-h-[126px] sm:min-h-[146px] rounded-[20px] border-[1.5px] p-3.5 sm:p-4 text-left flex flex-col justify-between shadow-elevated cursor-pointer"
      aria-label={`Día ${day.day}. Listo para abrir`}
    >
      {/* Detalle postal punteado sutil en el borde interior */}
      <span
        style={{ borderColor: palette.border }}
        className="absolute inset-1.5 rounded-[15px] border border-dashed pointer-events-none opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between w-full">
        <div className="flex items-center gap-1.5">
          <span className="font-serif text-2xl sm:text-3xl font-bold text-ink-primary leading-none">
            {day.day}
          </span>
          {specialCrown}
        </div>

        <span className="relative flex items-center justify-center">
          <span
            ref={haloRef}
            style={{ backgroundColor: '#FFFFFF', borderColor: palette.sealAccent }}
            className="absolute inset-0 rounded-full border pointer-events-none"
            aria-hidden="true"
          />
          <span
            ref={pulseDotRef}
            style={{ backgroundColor: '#FFFFFF', borderColor: palette.sealAccent }}
            className="relative w-8 h-8 rounded-full border flex items-center justify-center shadow-soft"
            aria-hidden="true"
          >
            <PixelSprite
              kind={primaryObj?.kind ?? 'pixel-heart'}
              size={20}
              accentColor={palette.sealAccent}
            />
          </span>
        </span>
      </div>

      <div className="relative z-10">
        <span
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', color: '#3B2E38' }}
          className="inline-flex items-center px-2.5 py-1 rounded-full text-[10.5px] font-bold tracking-wide"
        >
          Listo para abrir
        </span>
      </div>
    </button>
  );
};

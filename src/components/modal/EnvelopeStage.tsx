import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  animateEnvelopeEntrance,
  runEnvelopeOpenTimeline,
} from '../../animations/envelopeTimeline';
import { animateReadyPulse } from '../../animations/gridChoreography';
import { triggerParticleBurst } from '../../animations/particleBurst';
import { THEME_PALETTE } from '../../data/themePalette';
import { getDayLetterObjects, PixelSprite } from '../../games/pixelSprites';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay } from '../../types/advent';

interface EnvelopeStageProps {
  day: AdventDay;
  onOpened: () => void;
}

export const EnvelopeStage: React.FC<EnvelopeStageProps> = ({ day, onOpened }) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[day.theme];
  const [isOpening, setIsOpening] = useState<boolean>(false);
  const primaryStamp = useMemo(() => getDayLetterObjects(day)[0], [day]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const letterPreviewRef = useRef<HTMLDivElement | null>(null);
  const timelineCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const cleanupEntrance = animateEnvelopeEntrance(stageRef.current, reducedMotion);
    const cleanupPulse = animateReadyPulse(sealRef.current, reducedMotion);

    return () => {
      cleanupEntrance();
      cleanupPulse();
      timelineCleanupRef.current?.();
    };
  }, [reducedMotion, day.day]);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    if (!sealRef.current || !flapRef.current || !letterPreviewRef.current || !stageRef.current) {
      onOpened();
      return;
    }

    setIsOpening(true);
    timelineCleanupRef.current = runEnvelopeOpenTimeline({
      sealEl: sealRef.current,
      flapEl: flapRef.current,
      letterPreviewEl: letterPreviewRef.current,
      stageEl: stageRef.current,
      reducedMotion,
      onMidpointBurst: () => {
        triggerParticleBurst({
          originEl: stageRef.current,
          count: 24,
          reducedMotion,
        });
      },
      onComplete: onOpened,
    });
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <div className="text-center space-y-1">
        <span
          style={{ backgroundColor: palette.badgeBg, color: palette.badgeText }}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold"
        >
          {day.dateLabel}
        </span>
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink-primary">
          Tu sobre está listo
        </h3>
        <p className="text-sm text-ink-secondary">
          Toca el sello de lacre para abrir la carta.
        </p>
      </div>

      <div
        ref={stageRef}
        className="perspective-1000 relative w-full max-w-[292px] sm:max-w-[330px] h-[196px] sm:h-[226px] mt-10 sm:mt-12"
      >
        {/* Cuerpo trasero del sobre */}
        <div
          style={{ backgroundColor: palette.bg, borderColor: palette.border }}
          className="relative w-full h-full rounded-[22px] border shadow-elevated overflow-visible"
        >
          {/* Estampilla pixel-art del objeto de la carta */}
          {primaryStamp && (
            <div
              style={{ zIndex: 12 }}
              className="absolute right-3 bottom-3 px-1.5 py-1.5 rounded-[10px] bg-white/90 border border-dashed border-[var(--border-dashed)] pointer-events-none"
              aria-hidden="true"
            >
              <PixelSprite kind={primaryStamp.kind} size={22} accentColor={palette.sealAccent} />
            </div>
          )}
          {/* Hoja asomándose al abrir */}
          <div
            ref={letterPreviewRef}
            style={{ zIndex: 5, opacity: 0 }}
            className="paper-texture absolute inset-x-4 top-4 bottom-4 overflow-hidden rounded-[16px] border border-[var(--border-subtle)] p-4 shadow-soft flex flex-col justify-between pointer-events-none"
          >
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-secondary">
                Día {day.day}
              </p>
              <p className="font-serif text-base font-semibold text-ink-primary leading-snug">
                {day.letter.title}
              </p>
            </div>
            <div className="h-1.5 w-16 rounded-full" style={{ backgroundColor: palette.bg }} />
          </div>

          {/* Bolsillo frontal SVG */}
          <svg
            viewBox="0 0 330 226"
            className="absolute inset-0 w-full h-full rounded-[22px] pointer-events-none"
            style={{ zIndex: 10 }}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 14 L165 126 L330 14 L330 226 L0 226 Z"
              fill={palette.bgSoft}
              stroke={palette.border}
              strokeWidth="1.5"
            />
            <path
              d="M0 226 L124 128 M330 226 L206 128"
              stroke={palette.border}
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
          </svg>

          {/* Solapa superior 3D */}
          <div
            ref={flapRef}
            style={{
              zIndex: 15,
              transformOrigin: 'top center',
            }}
            className="preserve-3d absolute inset-x-0 top-0 h-[126px] pointer-events-none"
          >
            <svg
              viewBox="0 0 330 126"
              className="w-full h-full drop-shadow-sm"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M2 2 Q165 6 328 2 L175 118 Q165 125 155 118 Z"
                fill={palette.bg}
                stroke={palette.border}
                strokeWidth="1.6"
              />
            </svg>
          </div>

          {/* Sello de lacre interactivo */}
          <div
            style={{ zIndex: 25 }}
            className="absolute left-1/2 top-[112px] -translate-x-1/2 -translate-y-1/2"
          >
            <button
              ref={sealRef}
              type="button"
              onClick={handleOpenEnvelope}
              disabled={isOpening}
              style={{
                backgroundColor: palette.bgSoft,
                borderColor: palette.sealAccent,
              }}
              className="w-[62px] h-[62px] rounded-full border-2 shadow-elevated flex items-center justify-center cursor-pointer hover:scale-105 transition-transform focus-visible:outline-none"
              aria-label="Abrir sobre con el sello de corazón"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20.2C12 20.2 4.3 15.1 4.3 9.7C4.3 7.1 6.4 5 9 5C10.5 5 11.4 5.7 12 6.8C12.6 5.7 13.5 5 15 5C17.6 5 19.7 7.1 19.7 9.7C19.7 15.1 12 20.2 12 20.2Z"
                  fill={palette.sealAccent}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleOpenEnvelope}
        disabled={isOpening}
        style={{ backgroundColor: palette.bg, borderColor: palette.border }}
        className="min-h-[44px] px-6 py-2.5 rounded-full border text-sm font-bold text-ink-primary shadow-soft hover:brightness-95 transition-all cursor-pointer"
      >
        {isOpening ? 'Abriendo carta...' : 'Abrir sobre'}
      </button>
    </div>
  );
};

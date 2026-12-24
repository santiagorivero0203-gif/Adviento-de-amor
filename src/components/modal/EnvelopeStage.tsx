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
import { playWaxSealOpen } from '../../utils/cozyAudio';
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
  const ribbonLeftRef = useRef<HTMLDivElement | null>(null);
  const ribbonRightRef = useRef<HTMLDivElement | null>(null);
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
      ribbonLeftEl: ribbonLeftRef.current,
      ribbonRightEl: ribbonRightRef.current,
      reducedMotion,
      onSealBreak: () => {
        playWaxSealOpen();
      },
      onMidpointBurst: () => {
        triggerParticleBurst({
          originEl: stageRef.current,
          count: 30,
          reducedMotion,
          mode: 'fountain',
        });
      },
      onComplete: onOpened,
    });
  };

  const clipId = `env-clip-${day.day}`;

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

      {/* Wrapper exterior: solo anima entrada y salida sin romper la perspectiva 3D */}
      <div
        ref={stageRef}
        className="relative w-full max-w-[300px] sm:max-w-[340px] aspect-[340/226] mt-8 sm:mt-12"
      >
        <div className="perspective-1000 relative w-full h-full">
          {/* Capa 1: Fondo e interior del sobre */}
          <div
            style={{ zIndex: 1, backgroundColor: palette.bg }}
            className="absolute inset-0 rounded-[20px] shadow-elevated"
          />

          {/* Capa 2: Hoja interior oculta hasta deslizarse al abrir */}
          <div
            ref={letterPreviewRef}
            style={{ zIndex: 5, opacity: 0 }}
            className="paper-texture absolute inset-x-4 top-3 bottom-3 overflow-hidden rounded-[14px] border border-[var(--border-subtle)] p-4 shadow-soft flex flex-col justify-between pointer-events-none"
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

          {/* Capa 3: Bolsillo frontal SVG con clip exacto a las esquinas redondeadas */}
          <svg
            viewBox="0 0 340 226"
            preserveAspectRatio="xMidYMid meet"
            style={{ zIndex: 10 }}
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width="340" height="226" rx="20" ry="20" />
              </clipPath>
            </defs>

            <g clipPath={`url(#${clipId})`}>
              {/* Pliegue izquierdo */}
              <path d="M0 0 L170 124 L0 226 Z" fill={palette.bgSoft} />
              {/* Pliegue derecho */}
              <path d="M340 0 L170 124 L340 226 Z" fill={palette.bgSoft} />
              {/* Pliegue inferior */}
              <path
                d="M0 226 L152 114 Q170 102 188 114 L340 226 Z"
                fill="#FFFDF9"
                stroke={palette.border}
                strokeWidth="1.25"
              />
            </g>

            {/* Borde perimetral único y limpio */}
            <rect
              x="0.75"
              y="0.75"
              width="338.5"
              height="224.5"
              rx="19.5"
              ry="19.5"
              fill="none"
              stroke={palette.border}
              strokeWidth="1.5"
            />
          </svg>

          {/* Capa 4: Estampilla pixel-art del objeto del día */}
          {primaryStamp && (
            <div
              style={{ zIndex: 12 }}
              className="absolute right-3.5 bottom-3.5 px-1.5 py-1.5 rounded-[10px] bg-white/95 border border-dashed border-[var(--border-dashed)] pointer-events-none"
              aria-hidden="true"
            >
              <PixelSprite kind={primaryStamp.kind} size={22} accentColor={palette.sealAccent} />
            </div>
          )}

          {/* Capa 5: Solapa superior 3D con clipPath exacto al cuerpo del sobre */}
          <div
            ref={flapRef}
            style={{
              zIndex: 15,
              transformOrigin: 'top center',
              height: '58.4%',
            }}
            className="preserve-3d absolute inset-x-0 top-0 pointer-events-none"
          >
            <svg
              viewBox="0 0 340 132"
              preserveAspectRatio="xMidYMin meet"
              className="w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={`flap-clip-${day.day}`}>
                  <rect x="0" y="0" width="340" height="226" rx="20" ry="20" />
                </clipPath>
              </defs>
              <g clipPath={`url(#flap-clip-${day.day})`}>
                <path
                  d="M0 0 L340 0 L185 117 Q170 128 155 117 Z"
                  fill={palette.bg}
                  stroke={palette.border}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </g>
              {/* Borde superior redondeado exacto para cerrar el contorno */}
              <path
                d="M0.75 20 Q0.75 0.75 20 0.75 L320 0.75 Q339.25 0.75 339.25 20"
                fill="none"
                stroke={palette.border}
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Cintas de raso pastel SVG asomando bajo el sello */}
          <div
            ref={ribbonLeftRef}
            style={{ zIndex: 22 }}
            className="absolute left-[38%] top-[56%] pointer-events-none"
            aria-hidden="true"
          >
            <svg width="34" height="44" viewBox="0 0 34 44" fill="none">
              <path
                d="M26 0 L6 38 L15 34 L21 43 L32 4 Z"
                fill={palette.bg}
                stroke={palette.sealAccent}
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            ref={ribbonRightRef}
            style={{ zIndex: 22 }}
            className="absolute right-[38%] top-[56%] pointer-events-none"
            aria-hidden="true"
          >
            <svg width="34" height="44" viewBox="0 0 34 44" fill="none">
              <path
                d="M8 0 L28 38 L19 34 L13 43 L2 4 Z"
                fill={palette.bg}
                stroke={palette.sealAccent}
                strokeOpacity="0.65"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Capa 6: Sello de lacre grabado centrado porcentualmente */}
          <div
            style={{ zIndex: 25 }}
            className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2"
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
              className="relative w-[60px] h-[60px] sm:w-[66px] sm:h-[66px] rounded-full border-2 shadow-elevated flex items-center justify-center cursor-pointer hover:scale-105 transition-transform focus-visible:outline-none"
              aria-label="Abrir sobre con el sello de corazón"
            >
              <span
                style={{ borderColor: palette.border }}
                className="absolute inset-1 rounded-full border border-dashed pointer-events-none opacity-85"
                aria-hidden="true"
              />
              <span
                style={{ borderColor: palette.sealAccent }}
                className="absolute inset-2 rounded-full border pointer-events-none opacity-35"
                aria-hidden="true"
              />
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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

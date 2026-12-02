import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { getDayLetterObjects, PixelSprite } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';

type LoveMeterConfig = SpecificMiniGameConfig<'lovemeter'>;

// Matriz 11x10 de corazón pixel-art por filas para llenado discreto
const HEART_ROWS: Array<{ y: number; segments: Array<[number, number]> }> = [
  { y: 1, segments: [[2, 3], [6, 3]] },
  { y: 2, segments: [[1, 4], [6, 4]] },
  { y: 3, segments: [[1, 9]] },
  { y: 4, segments: [[1, 9]] },
  { y: 5, segments: [[2, 7]] },
  { y: 6, segments: [[3, 5]] },
  { y: 7, segments: [[4, 3]] },
  { y: 8, segments: [[5, 1]] },
];

export const LoveMeterTapGame: React.FC<MiniGameProps<LoveMeterConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const [taps, setTaps] = useState<number>(0);
  const heartBtnRef = useRef<HTMLButtonElement | null>(null);
  const completedRef = useRef<boolean>(false);

  const dayObjects = useMemo(() => (day ? getDayLetterObjects(day).slice(0, 2) : []), [day]);

  const finishMeter = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setTaps(config.targetTaps);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 540);
  }, [config.targetTaps, onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishMeter();
    }
  }, [assistRequested, finishMeter]);

  useEffect(() => {
    const btn = heartBtnRef.current;
    return () => {
      if (btn) anime.remove(btn);
    };
  }, []);

  const addTap = (originEl?: HTMLElement | null) => {
    if (completedRef.current) return;

    if (heartBtnRef.current && !reducedMotion) {
      anime.remove(heartBtnRef.current);
      anime({
        targets: heartBtnRef.current,
        scale: [0.92, 1.1, 1],
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    if (originEl) {
      triggerParticleBurst({
        originEl,
        count: 6,
        reducedMotion,
        variant: 'pixel',
      });
    }

    setTaps((prev) => {
      const next = prev + 1;
      if (next >= config.targetTaps) {
        finishMeter();
      }
      return Math.min(config.targetTaps, next);
    });
  };

  const ratio = Math.min(1, taps / config.targetTaps);
  const litRows = Math.round(ratio * HEART_ROWS.length);

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-center gap-3 w-full">
        {dayObjects[0] && (
          <button
            type="button"
            onClick={(e) => addTap(e.currentTarget)}
            className="pixel-btn w-[52px] h-[52px] rounded-[14px] bg-white flex items-center justify-center cursor-pointer"
            aria-label={`Sumar energía con ${dayObjects[0].label}`}
          >
            <PixelSprite kind={dayObjects[0].kind} size={28} accentColor={accentColor} />
          </button>
        )}

        <button
          ref={heartBtnRef}
          type="button"
          onClick={(e) => addTap(e.currentTarget)}
          className="pixel-btn w-32 h-32 rounded-[20px] bg-white flex items-center justify-center cursor-pointer select-none"
          aria-label="Tocar corazón pixelado para llenar energía"
        >
          <svg
            width="88"
            height="80"
            viewBox="0 0 11 10"
            shapeRendering="crispEdges"
            className="pixel-crisp"
            aria-hidden="true"
          >
            {HEART_ROWS.map((row, rowIdx) => {
              const distanceFromBottom = HEART_ROWS.length - 1 - rowIdx;
              const isLit = distanceFromBottom < litRows;
              return row.segments.map(([x, w], segIdx) => (
                <rect
                  key={`${row.y}-${segIdx}`}
                  x={x}
                  y={row.y}
                  width={w}
                  height={1}
                  fill={isLit ? accentColor : '#F9D8E6'}
                  fillOpacity={isLit ? 0.92 : 0.45}
                />
              ));
            })}
            {/* Contorno píxel superior sutil */}
            <rect x="2" y="0" width="3" height="1" fill="#3B2E38" />
            <rect x="6" y="0" width="3" height="1" fill="#3B2E38" />
            <rect x="5" y="9" width="1" height="1" fill="#3B2E38" />
          </svg>
        </button>

        {dayObjects[1] && (
          <button
            type="button"
            onClick={(e) => addTap(e.currentTarget)}
            className="pixel-btn w-[52px] h-[52px] rounded-[14px] bg-white flex items-center justify-center cursor-pointer"
            aria-label={`Sumar energía con ${dayObjects[1].label}`}
          >
            <PixelSprite kind={dayObjects[1].kind} size={28} accentColor={accentColor} />
          </button>
        )}
      </div>

      <div className="w-full flex items-center gap-2.5">
        <div className="flex-1 h-3 rounded-[6px] bg-white border border-[rgba(59,46,56,0.22)] overflow-hidden p-0.5">
          <div
            className="h-full rounded-[3px] transition-all duration-150"
            style={{ width: `${Math.round(ratio * 100)}%`, backgroundColor: accentColor }}
          />
        </div>
        <span className="font-pixel text-xs font-bold text-ink-primary min-w-[52px] text-right">
          {taps} / {config.targetTaps}
        </span>
      </div>
    </div>
  );
};

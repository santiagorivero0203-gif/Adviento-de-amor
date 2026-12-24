import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { getDayLetterObjects, PixelSprite } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { playGentleNudge, playMusicBoxNote } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type ConstellationConfig = SpecificMiniGameConfig<'constellation'>;

interface StarPoint {
  x: number;
  y: number;
}

const SHAPES: Record<ConstellationConfig['shape'], StarPoint[]> = {
  heart: [
    { x: 150, y: 178 },
    { x: 92, y: 128 },
    { x: 76, y: 78 },
    { x: 112, y: 50 },
    { x: 150, y: 76 },
    { x: 188, y: 50 },
    { x: 224, y: 78 },
    { x: 208, y: 128 },
  ],
  star: [
    { x: 150, y: 34 },
    { x: 188, y: 174 },
    { x: 72, y: 88 },
    { x: 228, y: 88 },
    { x: 112, y: 174 },
  ],
  moon: [
    { x: 178, y: 42 },
    { x: 122, y: 56 },
    { x: 86, y: 102 },
    { x: 94, y: 156 },
    { x: 140, y: 184 },
    { x: 192, y: 172 },
  ],
};

export const ConstellationGame: React.FC<MiniGameProps<ConstellationConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const points = useMemo(() => SHAPES[config.shape], [config.shape]);
  const primaryObj = useMemo(() => (day ? getDayLetterObjects(day)[0] : null), [day]);

  const [connectedCount, setConnectedCount] = useState<number>(1);
  const [gentleTip, setGentleTip] = useState<string>('');
  const [completedShape, setCompletedShape] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const haloRef = useRef<SVGCircleElement | null>(null);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const isDraggingRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const finishConstellation = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setConnectedCount(points.length + 1);
    setCompletedShape(true);
    triggerParticleBurst({
      originEl: svgRef.current as unknown as HTMLElement | null,
      count: 16,
      reducedMotion,
      variant: 'pixel',
    });
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 160 : 760);
  }, [onComplete, points.length, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishConstellation();
    }
  }, [assistRequested, finishConstellation]);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo || reducedMotion || completedShape) return;

    anime.remove(halo);
    const pulse = anime({
      targets: halo,
      scale: [0.95, 1.38, 0.95],
      opacity: [0.85, 0.25, 0.85],
      duration: 1500,
      loop: true,
      easing: 'easeInOutSine',
    });

    return () => {
      pulse.pause();
      anime.remove(halo);
    };
  }, [completedShape, connectedCount, reducedMotion]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (svgRef.current) anime.remove(svgRef.current);
      if (haloRef.current) anime.remove(haloRef.current);
      lineRefs.current.forEach((line) => {
        if (line) anime.remove(line);
      });
    };
  }, []);

  const animateSegment = (segmentIndex: number) => {
    const line = lineRefs.current[segmentIndex];
    if (!line || reducedMotion) return;
    anime.remove(line);
    anime({
      targets: line,
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 380,
      easing: 'easeOutExpo',
    });
  };

  const nextTargetIndex =
    config.shape !== 'moon' && connectedCount === points.length ? 0 : connectedCount;
  const nextTargetPt = !completedShape ? points[nextTargetIndex] : undefined;

  const connectIfNext = (index: number, fromDrag = false) => {
    if (completedRef.current) return;

    const isClosingTap =
      config.shape !== 'moon' && connectedCount === points.length && index === 0;
    const isNextPoint = index === connectedCount;

    if (isNextPoint || isClosingTap) {
      setGentleTip('');
      const segmentIdx = connectedCount - 1;
      const nextCount = connectedCount + 1;
      playMusicBoxNote(segmentIdx);
      setConnectedCount(nextCount);

      window.requestAnimationFrame(() => {
        animateSegment(segmentIdx);
      });

      const targetTotal = config.shape === 'moon' ? points.length : points.length + 1;
      if (nextCount >= targetTotal) {
        finishConstellation();
      }
      return;
    }

    if (fromDrag) return;

    playGentleNudge();
    setGentleTip(`Toca o desliza hasta el punto ${nextTargetIndex + 1}`);
    if (svgRef.current && !reducedMotion) {
      anime.remove(svgRef.current);
      anime({
        targets: svgRef.current,
        translateX: [0, -5, 5, -3, 0],
        duration: 320,
        easing: 'easeOutElastic(1, .6)',
      });
    }
  };

  const checkDragPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg || !nextTargetPt || completedRef.current) return;
    const rect = svg.getBoundingClientRect();
    const vx = ((clientX - rect.left) / rect.width) * 300;
    const vy = ((clientY - rect.top) / rect.height) * 212;
    if (Math.hypot(vx - nextTargetPt.x, vy - nextTargetPt.y) <= 28) {
      connectIfNext(nextTargetIndex, true);
    }
  };

  const segmentsToRender = Math.max(0, Math.min(connectedCount - 1, config.shape === 'moon' ? points.length - 1 : points.length));
  const polygonPoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col items-center gap-2.5 w-full">
      <p className="text-xs sm:text-sm text-ink-secondary text-center max-w-md">
        {config.prompt}
      </p>

      <div className="pixel-stage relative w-full max-w-sm rounded-[16px] p-2">
        <svg
          ref={svgRef}
          viewBox="0 0 300 212"
          shapeRendering="crispEdges"
          style={{ touchAction: 'none' }}
          onPointerDown={(e) => {
            isDraggingRef.current = true;
            checkDragPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDraggingRef.current) return;
            checkDragPointer(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            isDraggingRef.current = false;
          }}
          onPointerCancel={() => {
            isDraggingRef.current = false;
          }}
          className="w-full h-48 sm:h-52 select-none"
          role="img"
          aria-label="Tablero de constelación pixelada"
        >
          {/* Silueta luminosa pastel al completar */}
          {completedShape && config.shape !== 'moon' && (
            <polygon
              points={polygonPoints}
              fill="#F9D8E6"
              fillOpacity="0.45"
              stroke="none"
            />
          )}

          {/* Estrellitas decorativas pixeladas */}
          <rect x="34" y="28" width="4" height="4" fill="#E5DCFA" />
          <rect x="262" y="34" width="4" height="4" fill="#F9D8E6" />
          <rect x="44" y="182" width="4" height="4" fill="#FDF2C8" />
          <rect x="254" y="176" width="4" height="4" fill="#D7F2E8" />

          {/* Guías punteadas */}
          {points.map((pt, idx) => {
            const nextPt = points[(idx + 1) % points.length];
            if (config.shape === 'moon' && idx === points.length - 1) return null;
            return (
              <line
                key={`guide-${idx}`}
                x1={pt.x}
                y1={pt.y}
                x2={nextPt.x}
                y2={nextPt.y}
                stroke="rgba(110, 91, 104, 0.16)"
                strokeDasharray="4 4"
                strokeWidth="2"
              />
            );
          })}

          {/* Halo pulsante sobre el siguiente punto objetivo */}
          {nextTargetPt && (
            <circle
              ref={haloRef}
              cx={nextTargetPt.x}
              cy={nextTargetPt.y}
              r="19"
              fill="none"
              stroke={accentColor}
              strokeWidth="2.2"
              style={{ transformOrigin: `${nextTargetPt.x}px ${nextTargetPt.y}px` }}
            />
          )}

          {/* Líneas conectadas */}
          {Array.from({ length: segmentsToRender }, (_, segIdx) => {
            const from = points[segIdx];
            const to = points[(segIdx + 1) % points.length];
            return (
              <line
                key={`seg-${segIdx}`}
                ref={(el) => {
                  lineRefs.current[segIdx] = el;
                }}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={accentColor}
                strokeWidth="3.5"
                strokeLinecap="square"
              />
            );
          })}

          {/* Nodos pixelados táctiles */}
          {points.map((pt, idx) => {
            const isVisited = idx < connectedCount;
            const isNext = idx === nextTargetIndex && !completedShape;

            return (
              <g
                key={`star-${idx}`}
                onClick={(e) => {
                  e.stopPropagation();
                  connectIfNext(idx);
                }}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    connectIfNext(idx);
                  }
                }}
                aria-label={`Estrella ${idx + 1}`}
              >
                <rect x={pt.x - 24} y={pt.y - 24} width="48" height="48" fill="transparent" />
                <rect
                  x={pt.x - 13}
                  y={pt.y - 13}
                  width="26"
                  height="26"
                  rx="4"
                  fill={isVisited ? '#F9D8E6' : isNext ? '#FDF2C8' : '#FFFFFF'}
                  stroke={isVisited || isNext ? accentColor : '#3B2E38'}
                  strokeWidth={isVisited || isNext ? 2.5 : 1.6}
                />
                <text
                  x={pt.x}
                  y={pt.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="Pixelify Sans, sans-serif"
                  fill="#3B2E38"
                >
                  {idx + 1}
                </text>
              </g>
            );
          })}
        </svg>

        {completedShape && primaryObj && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="px-3 py-2 rounded-[14px] bg-white/95 border-2 border-[rgba(59,46,56,0.22)] shadow-soft flex items-center gap-2">
              <PixelSprite kind={primaryObj.kind} size={28} accentColor={accentColor} />
              <span className="font-pixel text-xs font-bold text-ink-primary">
                {primaryObj.label}
              </span>
            </div>
          </div>
        )}
      </div>

      <p className="font-pixel text-xs font-semibold text-ink-secondary min-h-[16px]">
        {gentleTip || 'Toca o desliza el dedo por las estrellas en orden.'}
      </p>
    </div>
  );
};

import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playGentleNudge, playMusicBoxNote } from '../utils/cozyAudio';

type SweetStackConfig = SpecificMiniGameConfig<'sweetstack'>;

interface ScoopFlavor {
  name: string;
  fill: string;
  shine: string;
  dot: string;
}

const FLAVORS: ScoopFlavor[] = [
  { name: 'Fresa nube', fill: '#F9D8E6', shine: '#FFFFFF', dot: '#C86D88' },
  { name: 'Vainilla', fill: '#FDF2C8', shine: '#FFFFFF', dot: '#A68436' },
  { name: 'Menta dulce', fill: '#D7F2E8', shine: '#FFFFFF', dot: '#4A8B74' },
  { name: 'Arándano suave', fill: '#E5DCFA', shine: '#FFFFFF', dot: '#7D69AC' },
  { name: 'Melocotón', fill: '#FDE2CF', shine: '#FFFFFF', dot: '#C47A53' },
];

interface FallingScoop {
  id: number;
  x: number; // % 12..88
  y: number; // % 6..94
  vy: number;
  driftPhase: number;
  kind: 'scoop' | 'coffee';
  flavorIdx: number;
}

const ScoopPixelSvg: React.FC<{ flavor: ScoopFlavor; size?: number }> = ({
  flavor,
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 10"
    shapeRendering="crispEdges"
    className="pixel-crisp shrink-0"
    aria-hidden="true"
  >
    <rect x="3" y="1" width="6" height="1" fill="#3B2E38" />
    <rect x="2" y="2" width="1" height="1" fill="#3B2E38" />
    <rect x="9" y="2" width="1" height="1" fill="#3B2E38" />
    <rect x="1" y="3" width="1" height="4" fill="#3B2E38" />
    <rect x="10" y="3" width="1" height="4" fill="#3B2E38" />
    <rect x="1" y="7" width="10" height="1" fill="#3B2E38" />
    <rect x="2" y="8" width="8" height="1" fill={flavor.dot} fillOpacity="0.45" />
    <rect x="3" y="2" width="6" height="1" fill={flavor.fill} />
    <rect x="2" y="3" width="8" height="4" fill={flavor.fill} />
    <rect x="3" y="3" width="2" height="2" fill={flavor.shine} />
    <rect x="7" y="4" width="1" height="1" fill={flavor.dot} />
    <rect x="5" y="5" width="1" height="1" fill={flavor.dot} />
  </svg>
);

const CoffeeNoSvg: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    shapeRendering="crispEdges"
    className="pixel-crisp shrink-0"
    aria-hidden="true"
  >
    <rect x="2" y="3" width="7" height="1" fill="#3B2E38" />
    <rect x="2" y="4" width="1" height="5" fill="#3B2E38" />
    <rect x="8" y="4" width="1" height="5" fill="#3B2E38" />
    <rect x="3" y="9" width="5" height="1" fill="#3B2E38" />
    <rect x="9" y="5" width="2" height="1" fill="#3B2E38" />
    <rect x="10" y="6" width="1" height="2" fill="#3B2E38" />
    <rect x="9" y="8" width="1" height="1" fill="#3B2E38" />
    <rect x="3" y="4" width="5" height="5" fill="#6E5B68" fillOpacity="0.42" />
    <line x1="1.5" y1="1.5" x2="10.5" y2="10.5" stroke="#C86D88" strokeWidth="1.4" />
    <line x1="10.5" y1="1.5" x2="1.5" y2="10.5" stroke="#C86D88" strokeWidth="1.4" />
  </svg>
);

export const SweetStackGame: React.FC<MiniGameProps<SweetStackConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const coneRef = useRef<HTMLDivElement | null>(null);
  const coneXRef = useRef<number>(50);
  const completedRef = useRef<boolean>(false);
  const nextIdRef = useRef<number>(20);
  const finishTimerRef = useRef<number | null>(null);
  const noteTimerRef = useRef<number | null>(null);

  const [coneX, setConeX] = useState<number>(50);
  const [stack, setStack] = useState<number[]>([]);
  const [notice, setNotice] = useState<string>('¡Atrapa las bolitas de helado!');
  const [falling, setFalling] = useState<FallingScoop[]>(() => [
    { id: 1, x: 20, y: 12, vy: 0.27, driftPhase: 0.2, kind: 'scoop', flavorIdx: 0 },
    { id: 2, x: 48, y: 28, vy: 0.3, driftPhase: 1.5, kind: 'scoop', flavorIdx: 2 },
    { id: 3, x: 76, y: 10, vy: 0.25, driftPhase: 2.8, kind: 'coffee', flavorIdx: 0 },
    { id: 4, x: 64, y: 40, vy: 0.28, driftPhase: 4.1, kind: 'scoop', flavorIdx: 1 },
  ]);

  const finishGame = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setNotice('¡Copa perfecta, cero café!');
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 580);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      setStack(Array.from({ length: config.targetScoops }, (_, i) => i % FLAVORS.length));
      finishGame();
    }
  }, [assistRequested, config.targetScoops, finishGame]);

  useEffect(() => {
    const coneEl = coneRef.current;
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (noteTimerRef.current !== null) window.clearTimeout(noteTimerRef.current);
      if (coneEl) anime.remove(coneEl);
    };
  }, []);

  const flashNotice = useCallback((msg: string) => {
    setNotice(msg);
    if (noteTimerRef.current !== null) window.clearTimeout(noteTimerRef.current);
    noteTimerRef.current = window.setTimeout(() => {
      if (!completedRef.current) {
        setNotice('¡Atrapa las bolitas de helado!');
      }
    }, 1500);
  }, []);

  const addScoop = useCallback(
    (flavorIdx: number) => {
      if (completedRef.current) return;

      if (coneRef.current && !reducedMotion) {
        anime.remove(coneRef.current);
        anime({
          targets: coneRef.current,
          scaleX: [1.22, 1],
          scaleY: [0.78, 1],
          duration: 320,
          easing: 'spring(1, 80, 12, 0)',
        });
      }

      triggerParticleBurst({
        originEl: coneRef.current,
        count: 7,
        reducedMotion,
        variant: 'pixel',
      });

      setStack((prev) => {
        if (prev.length >= config.targetScoops) return prev;
        const next = [...prev, flavorIdx];
        playMusicBoxNote(next.length - 1);
        flashNotice(`¡Mmm, ${FLAVORS[flavorIdx].name}!`);
        if (next.length >= config.targetScoops) {
          finishGame();
        }
        return next;
      });
    },
    [config.targetScoops, finishGame, flashNotice, reducedMotion]
  );

  const dodgeCoffee = useCallback(() => {
    playGentleNudge();
    flashNotice('¡Cero café aquí! Puro helado dulce');
    if (coneRef.current && !reducedMotion) {
      anime.remove(coneRef.current);
      anime({
        targets: coneRef.current,
        translateX: [0, -6, 6, -3, 0],
        duration: 300,
        easing: 'easeOutElastic(1, .6)',
      });
    }
  }, [flashNotice, reducedMotion]);

  const spawnItem = useCallback((): FallingScoop => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    const isCoffee = id % 4 === 0;
    return {
      id,
      x: 12 + Math.random() * 76,
      y: 6,
      vy: 0.25 + Math.random() * 0.13,
      driftPhase: Math.random() * Math.PI * 2,
      kind: isCoffee ? 'coffee' : 'scoop',
      flavorIdx: id % FLAVORS.length,
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (completedRef.current) return;
      const dt = Math.min(32, now - lastTime) / 16.67;
      lastTime = now;

      const caughtFlavors: number[] = [];
      let hitCoffee = false;
      const trayX = coneXRef.current;

      setFalling((prev) =>
        prev.map((item) => {
          const nextY = item.y + item.vy * dt;
          const nextPhase = item.driftPhase + 0.04 * dt;
          const swayedX = Math.max(10, Math.min(90, item.x + Math.sin(nextPhase) * 0.16));
          const inCatchZone = nextY >= 68 && nextY <= 86 && Math.abs(swayedX - trayX) <= 16;

          if (inCatchZone) {
            if (item.kind === 'scoop') {
              caughtFlavors.push(item.flavorIdx);
            } else {
              hitCoffee = true;
            }
            return spawnItem();
          }

          if (nextY > 94) {
            return spawnItem();
          }

          return { ...item, x: swayedX, y: nextY, driftPhase: nextPhase };
        })
      );

      caughtFlavors.forEach((fIdx) => addScoop(fIdx));
      if (hitCoffee) {
        dodgeCoffee();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [addScoop, dodgeCoffee, reducedMotion, spawnItem]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (completedRef.current) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = Math.max(14, coneXRef.current - 9);
        coneXRef.current = next;
        setConeX(next);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = Math.min(86, coneXRef.current + 9);
        coneXRef.current = next;
        setConeX(next);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const updateConeFromPointer = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(14, Math.min(86, pct));
    coneXRef.current = clamped;
    setConeX(clamped);
  };

  const handleTapItem = (item: FallingScoop) => {
    if (completedRef.current) return;
    if (item.kind === 'coffee') {
      dodgeCoffee();
    } else {
      addScoop(item.flavorIdx);
    }
    setFalling((prev) => prev.map((entry) => (entry.id === item.id ? spawnItem() : entry)));
  };

  return (
    <div className="flex flex-col items-center gap-2.5 w-full">
      <p className="text-xs sm:text-sm text-ink-secondary text-center max-w-md">
        {config.prompt}
      </p>

      <div className="flex items-center justify-between w-full max-w-sm px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {notice}
        </span>
        <span className="px-2.5 py-0.5 rounded-full font-pixel text-xs font-bold bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          {stack.length} / {config.targetScoops}
        </span>
      </div>

      {reducedMotion ? (
        <div className="pixel-stage w-full max-w-sm rounded-[16px] p-4 flex flex-col items-center gap-3">
          <div className="flex flex-col-reverse items-center min-h-[76px] justify-start">
            <svg width="34" height="24" viewBox="0 0 12 10" shapeRendering="crispEdges" aria-hidden="true">
              <polygon points="1,1 11,1 6,9" fill="#FDE2CF" stroke="#3B2E38" strokeWidth="1" />
            </svg>
            {stack.map((fIdx, idx) => (
              <div key={`${fIdx}-${idx}`} className="-mb-2">
                <ScoopPixelSvg flavor={FLAVORS[fIdx]} size={28} />
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {FLAVORS.map((flavor, idx) => (
              <button
                key={flavor.name}
                type="button"
                onClick={() => addScoop(idx)}
                style={{ backgroundColor: flavor.fill }}
                className="pixel-btn min-h-[44px] px-2.5 rounded-[12px] font-pixel text-xs font-bold text-ink-primary flex items-center gap-1.5 cursor-pointer"
              >
                <ScoopPixelSvg flavor={flavor} size={20} />
                <span>{flavor.name}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={stageRef}
          onPointerDown={(e) => updateConeFromPointer(e.clientX)}
          onPointerMove={(e) => {
            if (e.buttons > 0 || e.pointerType === 'touch') {
              updateConeFromPointer(e.clientX);
            }
          }}
          style={{ touchAction: 'none' }}
          className="pixel-stage relative w-full max-w-sm h-52 sm:h-56 rounded-[16px] overflow-hidden select-none"
        >
          {falling.map((item) => {
            const flavor = FLAVORS[item.flavorIdx];
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleTapItem(item);
                }}
                style={{
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: item.kind === 'coffee' ? '#FFF8F2' : '#FFFFFF',
                  borderColor: item.kind === 'coffee' ? '#C86D88' : accentColor,
                }}
                className="pixel-btn absolute w-[44px] h-[44px] rounded-[12px] flex items-center justify-center cursor-pointer"
                aria-label={
                  item.kind === 'coffee'
                    ? 'Tacita de café para esquivar'
                    : `Atrapar helado de ${flavor.name}`
                }
              >
                {item.kind === 'coffee' ? (
                  <CoffeeNoSvg size={26} />
                ) : (
                  <ScoopPixelSvg flavor={flavor} size={26} />
                )}
              </button>
            );
          })}

          {/* Barquilla colectora con pila visual de sabores */}
          <div
            style={{
              left: `${coneX}%`,
              transform: 'translateX(-50%)',
            }}
            className="absolute bottom-1.5 pointer-events-none flex flex-col items-center"
            aria-hidden="true"
          >
            <div ref={coneRef} className="flex flex-col-reverse items-center" style={{ transformOrigin: 'center bottom' }}>
              <svg width="46" height="24" viewBox="0 0 18 10" shapeRendering="crispEdges" className="pixel-crisp">
                <rect x="1" y="1" width="16" height="2" fill="#FDE2CF" stroke="#3B2E38" strokeWidth="1" />
                <polygon points="2,3 16,3 9,9.5" fill="#FDE2CF" stroke="#3B2E38" strokeWidth="1" />
                <line x1="6" y1="3" x2="9" y2="8" stroke="#C47A53" strokeWidth="0.7" />
                <line x1="12" y1="3" x2="9" y2="8" stroke="#C47A53" strokeWidth="0.7" />
              </svg>
              {stack.slice(-5).map((fIdx, idx) => (
                <div key={`${fIdx}-${idx}`} className="-mb-3.5">
                  <ScoopPixelSvg flavor={FLAVORS[fIdx]} size={28} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

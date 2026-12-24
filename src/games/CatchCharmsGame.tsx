import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import {
  getDayLetterObjects,
  PixelSprite,
  type PixelSpriteKind,
} from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { playMusicBoxNote } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type CatchConfig = SpecificMiniGameConfig<'catch'>;

interface FallingItem {
  id: number;
  x: number; // % 10..84
  y: number; // % 6..84
  vy: number;
  swayPhase: number;
  kind: PixelSpriteKind;
  bg: string;
}

const CHARM_COLORS = ['#F9D8E6', '#E5DCFA', '#FDE2CF', '#D7F2E8', '#FDF2C8'];

function charmToPixelKind(charm: CatchConfig['charm']): PixelSpriteKind {
  if (charm === 'star') return 'pixel-star';
  if (charm === 'flower') return 'pixel-flower';
  return 'pixel-heart';
}

export const CatchCharmsGame: React.FC<MiniGameProps<CatchConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mailboxRef = useRef<HTMLDivElement | null>(null);
  const plusOneRef = useRef<HTMLSpanElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const nextIdRef = useRef<number>(20);
  const collectorXRef = useRef<number>(50);
  const timersRef = useRef<number[]>([]);

  const spritePool = useMemo<PixelSpriteKind[]>(() => {
    const base = charmToPixelKind(config.charm);
    if (!day) return [base];
    const dayKinds = getDayLetterObjects(day).map((o) => o.kind);
    return Array.from(new Set([base, ...dayKinds]));
  }, [config.charm, day]);

  const [caughtCount, setCaughtCount] = useState<number>(0);
  const [collectorX, setCollectorX] = useState<number>(50);
  const [plusOneKey, setPlusOneKey] = useState<number>(0);
  const [items, setItems] = useState<FallingItem[]>(() =>
    Array.from({ length: 4 }, (_, idx) => ({
      id: idx + 1,
      x: 14 + idx * 21,
      y: 12 + (idx % 2) * 18,
      vy: 0.24 + (idx % 3) * 0.06,
      swayPhase: idx * 1.4,
      kind: spritePool[idx % spritePool.length],
      bg: CHARM_COLORS[idx % CHARM_COLORS.length],
    }))
  );

  const completeGame = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setCaughtCount(config.targetCount);
    const t = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 480);
    timersRef.current.push(t);
  }, [config.targetCount, onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      completeGame();
    }
  }, [assistRequested, completeGame]);

  useEffect(() => {
    const mailbox = mailboxRef.current;
    const plus = plusOneRef.current;
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
      if (mailbox) anime.remove(mailbox);
      if (plus) anime.remove(plus);
    };
  }, []);

  const registerCatch = useCallback(() => {
    if (mailboxRef.current && !reducedMotion) {
      anime.remove(mailboxRef.current);
      anime({
        targets: mailboxRef.current,
        scaleX: [1.2, 1],
        scaleY: [0.8, 1],
        duration: 280,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    setPlusOneKey((k) => k + 1);
    window.requestAnimationFrame(() => {
      if (plusOneRef.current && !reducedMotion) {
        anime.remove(plusOneRef.current);
        anime({
          targets: plusOneRef.current,
          opacity: [1, 0],
          translateY: [0, -24],
          scale: [0.85, 1.15],
          duration: 520,
          easing: 'easeOutExpo',
        });
      }
    });

    setCaughtCount((prev) => {
      const next = prev + 1;
      playMusicBoxNote(next - 1);
      if (next >= config.targetCount) {
        completeGame();
      }
      return Math.min(config.targetCount, next);
    });
  }, [completeGame, config.targetCount, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (completedRef.current) return;
      const dt = Math.min(32, now - lastTime) / 16.67;
      lastTime = now;

      let caughtInFrame = 0;
      const trayX = collectorXRef.current;

      setItems((prev) =>
        prev.map((item) => {
          const nextPhase = item.swayPhase + 0.045 * dt;
          const nextX = Math.max(8, Math.min(82, item.x + Math.sin(nextPhase) * 0.14));
          let nextY = item.y + item.vy * dt;
          const hitTray = nextY >= 72 && nextY <= 88 && Math.abs(nextX + 6 - trayX) <= 16;

          if (hitTray) {
            caughtInFrame += 1;
            const spawned = nextIdRef.current;
            nextIdRef.current += 1;
            return {
              id: spawned,
              x: 10 + Math.random() * 72,
              y: 6,
              vy: 0.24 + Math.random() * 0.14,
              swayPhase: Math.random() * Math.PI * 2,
              kind: spritePool[spawned % spritePool.length],
              bg: CHARM_COLORS[spawned % CHARM_COLORS.length],
            };
          }

          if (nextY > 92) {
            nextY = 6;
            return {
              ...item,
              x: 10 + Math.random() * 72,
              y: nextY,
              swayPhase: nextPhase,
            };
          }

          return { ...item, x: nextX, y: nextY, swayPhase: nextPhase };
        })
      );

      if (caughtInFrame > 0) {
        for (let i = 0; i < caughtInFrame; i += 1) {
          registerCatch();
        }
        triggerParticleBurst({
          originEl: mailboxRef.current,
          count: 7,
          reducedMotion,
          variant: 'pixel',
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, registerCatch, spritePool]);

  const handleCatchTap = (itemId: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (completedRef.current) return;
    const btn = e.currentTarget;

    if (!reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        scale: [1, 1.25, 0.3],
        opacity: [1, 0],
        duration: 210,
        easing: 'easeOutQuad',
      });
    }

    triggerParticleBurst({
      originEl: btn,
      count: 6,
      reducedMotion,
      variant: 'pixel',
    });

    registerCatch();

    const spawned = nextIdRef.current;
    nextIdRef.current += 1;
    const t = window.setTimeout(() => {
      setItems((prev) =>
        prev.map((it) =>
          it.id === itemId
            ? {
                id: spawned,
                x: 10 + Math.random() * 72,
                y: 8 + Math.random() * 22,
                vy: 0.24 + Math.random() * 0.14,
                swayPhase: Math.random() * Math.PI * 2,
                kind: spritePool[spawned % spritePool.length],
                bg: CHARM_COLORS[spawned % CHARM_COLORS.length],
              }
            : it
        )
      );
    }, 150);
    timersRef.current.push(t);
  };

  const updateTrayFromPointer = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(14, Math.min(86, pct));
    collectorXRef.current = clamped;
    setCollectorX(clamped);
  };

  return (
    <div className="flex flex-col items-center gap-2.5 w-full">
      <p className="text-xs sm:text-sm text-ink-secondary text-center max-w-md">
        {config.prompt}
      </p>

      <div className="flex items-center justify-between w-full max-w-sm px-1">
        <span className="font-pixel text-xs font-bold text-ink-secondary">
          Toca o desliza el sobre
        </span>
        <span className="px-3 py-0.5 rounded-full font-pixel text-xs font-bold bg-white border border-[var(--border-subtle)] text-ink-primary">
          {caughtCount} / {config.targetCount}
        </span>
      </div>

      <div
        ref={stageRef}
        onPointerDown={(e) => {
          updateTrayFromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0 || e.pointerType === 'touch') {
            updateTrayFromPointer(e.clientX);
          }
        }}
        style={{ touchAction: 'none' }}
        className="pixel-stage relative w-full max-w-sm h-52 sm:h-56 rounded-[16px] overflow-hidden select-none"
      >
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={(e) => handleCatchTap(item.id, e)}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              backgroundColor: item.bg,
            }}
            className="pixel-btn absolute w-[48px] h-[48px] rounded-[12px] flex items-center justify-center cursor-pointer"
            aria-label="Atrapar objeto pixelado"
          >
            <PixelSprite kind={item.kind} size={28} accentColor={accentColor} />
          </button>
        ))}

        {/* Buzón colector deslizable para el pulgar */}
        <div
          style={{
            left: `${collectorX}%`,
            transform: 'translateX(-50%)',
          }}
          className="absolute bottom-2 pointer-events-none flex flex-col items-center"
          aria-hidden="true"
        >
          {plusOneKey > 0 && (
            <span
              key={plusOneKey}
              ref={plusOneRef}
              className="font-pixel text-xs font-bold text-ink-primary bg-white/95 px-1.5 rounded-full border border-[var(--border-subtle)] mb-0.5"
            >
              +1
            </span>
          )}
          <div
            ref={mailboxRef}
            style={{ transformOrigin: 'center bottom' }}
            className="px-3 py-1 rounded-[12px] bg-white border-2 border-[rgba(59,46,56,0.3)] shadow-soft flex items-center gap-1.5"
          >
            <PixelSprite kind="pixel-envelope" size={22} accentColor={accentColor} />
            <span className="font-pixel text-[11px] font-bold text-ink-primary">BUZÓN</span>
          </div>
        </div>
      </div>
    </div>
  );
};

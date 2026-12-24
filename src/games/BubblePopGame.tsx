import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playMusicBoxNote } from '../utils/cozyAudio';

type PopConfig = SpecificMiniGameConfig<'pop'>;

interface BubbleItem {
  id: number;
  x: number; // % 12..88
  y: number; // % 12..98
  vy: number;
  swayPhase: number;
  size: number;
  bg: string;
  accent: string;
  kind: PixelSpriteKind;
  golden: boolean;
}

const BUBBLE_STYLES: Array<{ bg: string; accent: string; kind: PixelSpriteKind }> = [
  { bg: 'rgba(249, 216, 230, 0.78)', accent: '#C86D88', kind: 'pixel-heart' },
  { bg: 'rgba(229, 220, 250, 0.78)', accent: '#7D69AC', kind: 'pixel-moon' },
  { bg: 'rgba(215, 242, 232, 0.78)', accent: '#4A8B74', kind: 'pixel-flower' },
  { bg: 'rgba(253, 226, 207, 0.78)', accent: '#C47A53', kind: 'pixel-envelope' },
];

export const BubblePopGame: React.FC<MiniGameProps<PopConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const targetPops = Math.max(6, config.targetPops);

  const nextIdRef = useRef<number>(20);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const makeBubble = useCallback((initialY?: number): BubbleItem => {
    const id = nextIdRef.current;
    nextIdRef.current += 1;
    const golden = id % 5 === 0;
    const style = BUBBLE_STYLES[id % BUBBLE_STYLES.length];
    return {
      id,
      x: 13 + Math.random() * 74,
      y: initialY ?? 96 + Math.random() * 12,
      vy: golden ? 0.34 : 0.22 + Math.random() * 0.14,
      swayPhase: Math.random() * Math.PI * 2,
      size: golden ? 52 : 48,
      bg: golden ? 'rgba(253, 242, 200, 0.92)' : style.bg,
      accent: golden ? '#A68436' : style.accent,
      kind: golden ? 'pixel-star' : style.kind,
      golden,
    };
  }, []);

  const [popped, setPopped] = useState<number>(0);
  const [tip, setTip] = useState<string>('Toca las burbujitas (las doradas valen doble)');
  const [bubbles, setBubbles] = useState<BubbleItem[]>(() => [
    { id: 1, x: 20, y: 74, vy: 0.26, swayPhase: 0.3, size: 48, bg: BUBBLE_STYLES[0].bg, accent: BUBBLE_STYLES[0].accent, kind: 'pixel-heart', golden: false },
    { id: 2, x: 46, y: 52, vy: 0.24, swayPhase: 1.5, size: 48, bg: BUBBLE_STYLES[1].bg, accent: BUBBLE_STYLES[1].accent, kind: 'pixel-moon', golden: false },
    { id: 3, x: 74, y: 82, vy: 0.32, swayPhase: 2.8, size: 52, bg: 'rgba(253, 242, 200, 0.92)', accent: '#A68436', kind: 'pixel-star', golden: true },
    { id: 4, x: 32, y: 34, vy: 0.25, swayPhase: 4.1, size: 48, bg: BUBBLE_STYLES[2].bg, accent: BUBBLE_STYLES[2].accent, kind: 'pixel-flower', golden: false },
    { id: 5, x: 64, y: 40, vy: 0.28, swayPhase: 5.0, size: 48, bg: BUBBLE_STYLES[3].bg, accent: BUBBLE_STYLES[3].accent, kind: 'pixel-envelope', golden: false },
  ]);

  const finishPop = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPopped(targetPops);
    setTip('¡Todas las burbujas explotadas!');
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 520);
  }, [onComplete, reducedMotion, targetPops]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishPop();
    }
  }, [assistRequested, finishPop]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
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

      setBubbles((prev) =>
        prev.map((b) => {
          const nextPhase = b.swayPhase + 0.045 * dt;
          const nextY = b.y - b.vy * dt;
          const nextX = Math.max(11, Math.min(89, b.x + Math.sin(nextPhase) * 0.2));
          if (nextY < -8) {
            return makeBubble(104);
          }
          return { ...b, x: nextX, y: nextY, swayPhase: nextPhase };
        })
      );

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [makeBubble, reducedMotion]);

  const handlePopBubble = (bubble: BubbleItem, e: React.MouseEvent<HTMLButtonElement>) => {
    if (completedRef.current) return;
    const btn = e.currentTarget;

    if (!reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        scale: [1, 1.38, 0.2],
        opacity: [1, 0],
        duration: 190,
        easing: 'easeOutQuad',
      });
    }

    triggerParticleBurst({
      originEl: btn,
      count: bubble.golden ? 12 : 7,
      reducedMotion,
      variant: 'pixel',
    });

    const value = bubble.golden ? 2 : 1;
    setPopped((prev) => {
      const next = Math.min(targetPops, prev + value);
      playMusicBoxNote(next - 1);
      if (bubble.golden) {
        setTip('¡Burbuja dorada! +2');
      } else {
        setTip('¡Pop! Sigue explotando burbujitas');
      }
      if (next >= targetPops) {
        finishPop();
      }
      return next;
    });

    const t = window.setTimeout(() => {
      setBubbles((prev) =>
        prev.map((entry) => (entry.id === bubble.id ? makeBubble(96) : entry))
      );
    }, 150);
    timersRef.current.push(t);
  };

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {tip}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          {popped} / {targetPops}
        </span>
      </div>

      {reducedMotion ? (
        <div className="pixel-stage grid grid-cols-5 gap-2 w-full p-3 rounded-[16px]">
          {bubbles.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={(e) => handlePopBubble(b, e)}
              style={{ backgroundColor: b.bg, borderColor: b.accent }}
              className="min-w-[44px] min-h-[44px] rounded-full border-2 flex items-center justify-center cursor-pointer shadow-soft"
              aria-label="Explotar burbuja pastel"
            >
              <PixelSprite kind={b.kind} size={22} accentColor={b.accent} />
            </button>
          ))}
        </div>
      ) : (
        <div className="pixel-stage relative w-full h-52 sm:h-56 rounded-[16px] overflow-hidden select-none">
          {bubbles.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={(e) => handlePopBubble(b, e)}
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
                width: `${b.size}px`,
                height: `${b.size}px`,
                transform: 'translate(-50%, -50%)',
                backgroundColor: b.bg,
                borderColor: b.accent,
              }}
              className="absolute rounded-full border-2 shadow-soft flex items-center justify-center cursor-pointer"
              aria-label={b.golden ? 'Burbuja dorada doble' : 'Explotar burbuja pastel'}
            >
              {/* Reflejo superior de burbuja */}
              <span
                className="absolute top-1.5 left-2 w-2.5 h-1.5 rounded-full bg-white/85 pointer-events-none"
                aria-hidden="true"
              />
              <PixelSprite kind={b.kind} size={24} accentColor={b.accent} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

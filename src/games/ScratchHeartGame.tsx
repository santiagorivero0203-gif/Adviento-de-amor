import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { getDayLetterObjects, PixelSprite } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { playSoftTap } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type ScratchConfig = SpecificMiniGameConfig<'scratch'>;

const REVEAL_THRESHOLD = 0.5;
const PIXEL_BLOCK = 10;

export const ScratchHeartGame: React.FC<MiniGameProps<ScratchConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const completedRef = useRef<boolean>(false);
  const moveCounterRef = useRef<number>(0);
  const finishTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean>(false);

  const primaryObj = useMemo(() => {
    if (!day) return null;
    return getDayLetterObjects(day)[0] ?? null;
  }, [day]);

  const paintCover = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(250, Math.round(rect.width));
    const height = Math.max(140, Math.round(rect.height));

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    // Patrón pixel-foil pastel por bloques discretos
    const palette = ['#F9D8E6', '#E5DCFA', '#FDE2CF', '#D7F2E8', '#FDF2C8'];
    ctx.globalCompositeOperation = 'source-over';
    for (let x = 0; x < width; x += PIXEL_BLOCK) {
      for (let y = 0; y < height; y += PIXEL_BLOCK) {
        const idx = (Math.floor(x / PIXEL_BLOCK) + Math.floor(y / PIXEL_BLOCK)) % palette.length;
        ctx.fillStyle = palette[idx];
        ctx.fillRect(x, y, PIXEL_BLOCK, PIXEL_BLOCK);
        if ((x + y) % 20 === 0) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.48)';
          ctx.fillRect(x + 2, y + 2, 4, 4);
        }
      }
    }

    // Corazones pixel decorativos sutiles en esquinas del sello
    const miniHeart = [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ];
    const stamps: Array<[number, number]> = [
      [18, 16],
      [width - 42, 16],
      [18, height - 34],
      [width - 42, height - 34],
    ];
    ctx.fillStyle = accentColor;
    stamps.forEach(([ox, oy]) => {
      miniHeart.forEach((row, ry) => {
        row.forEach((cell, rx) => {
          if (cell) ctx.fillRect(ox + rx * 4, oy + ry * 4, 4, 4);
        });
      });
    });

    // Etiqueta legible
    ctx.fillStyle = 'rgba(255, 253, 249, 0.92)';
    ctx.fillRect(width / 2 - 108, height / 2 - 22, 216, 44);
    ctx.strokeStyle = 'rgba(59, 46, 56, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(width / 2 - 108, height / 2 - 22, 216, 44);

    ctx.fillStyle = '#3B2E38';
    ctx.font = '700 14px "Pixelify Sans", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RASPA EL SELLO PIXEL', width / 2, height / 2 - 6);
    ctx.fillStyle = '#6E5B68';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Desliza tu dedo para descubrir', width / 2, height / 2 + 11);
  }, [accentColor]);

  useEffect(() => {
    paintCover();
  }, [paintCover]);

  const finishScratch = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setProgress(100);
    setRevealed(true);

    const canvas = canvasRef.current;
    if (canvas) {
      anime.remove(canvas);
      anime({
        targets: canvas,
        opacity: 0,
        duration: reducedMotion ? 120 : 340,
        easing: 'easeOutQuad',
      });
    }

    if (cardRef.current && !reducedMotion) {
      anime.remove(cardRef.current);
      anime({
        targets: cardRef.current,
        scale: [1, 1.035, 1],
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    triggerParticleBurst({
      originEl: cardRef.current,
      count: 14,
      reducedMotion,
      variant: 'pixel',
    });

    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 180 : 620);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishScratch();
    }
  }, [assistRequested, finishScratch]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = cardRef.current;
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (canvas) anime.remove(canvas);
      if (card) anime.remove(card);
    };
  }, []);

  const calculateClearedRatio = useCallback((): number => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return 0;

    const data = ctx.getImageData(0, 0, width, height).data;
    const step = 18;
    let total = 0;
    let transparent = 0;

    for (let i = 3; i < data.length; i += 4 * step) {
      total += 1;
      if (data[i] < 128) transparent += 1;
    }

    return total === 0 ? 0 : transparent / total;
  }, []);

  const erasePixelBlock = (ctx: CanvasRenderingContext2D, cx: number, cy: number) => {
    const gx = Math.floor(cx / PIXEL_BLOCK) * PIXEL_BLOCK;
    const gy = Math.floor(cy / PIXEL_BLOCK) * PIXEL_BLOCK;
    ctx.clearRect(gx - PIXEL_BLOCK * 1.5, gy - PIXEL_BLOCK * 1.5, PIXEL_BLOCK * 4, PIXEL_BLOCK * 4);
  };

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || completedRef.current) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (lastPointRef.current) {
        const dx = x - lastPointRef.current.x;
        const dy = y - lastPointRef.current.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / 8));
        for (let i = 0; i <= steps; i += 1) {
          erasePixelBlock(
            ctx,
            lastPointRef.current.x + (dx * i) / steps,
            lastPointRef.current.y + (dy * i) / steps
          );
        }
      } else {
        erasePixelBlock(ctx, x, y);
      }

      lastPointRef.current = { x, y };
      moveCounterRef.current += 1;

      if (moveCounterRef.current % 9 === 0 && !reducedMotion) {
        playSoftTap();
        triggerParticleBurst({
          x: clientX,
          y: clientY,
          count: 4,
          reducedMotion,
          variant: 'pixel',
        });
      }

      if (moveCounterRef.current % 5 === 0) {
        const ratio = calculateClearedRatio();
        const pct = Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100));
        setProgress(pct);
        if (ratio >= REVEAL_THRESHOLD) {
          finishScratch();
        }
      }
    },
    [calculateClearedRatio, finishScratch, reducedMotion]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (completedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    playSoftTap();
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || completedRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const ratio = calculateClearedRatio();
    const pct = Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100));
    setProgress(pct);
    if (ratio >= REVEAL_THRESHOLD) {
      finishScratch();
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <p className="text-xs sm:text-sm text-ink-secondary text-center max-w-md">
        {config.prompt}
      </p>

      <div
        ref={cardRef}
        className="pixel-stage relative w-full max-w-sm h-40 sm:h-44 rounded-[16px] overflow-hidden flex items-center justify-center p-4 select-none"
      >
        <div className="text-center pointer-events-none flex flex-col items-center gap-2">
          <PixelSprite
            kind={primaryObj?.kind ?? 'pixel-heart'}
            size={36}
            accentColor={accentColor}
          />
          <p className="font-pixel text-lg sm:text-xl font-bold text-ink-primary leading-snug">
            {config.hiddenPhrase}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{ touchAction: 'none' }}
          className="pixel-crisp absolute inset-0 w-full h-full cursor-crosshair"
          aria-label="Área pixelada para raspar y descubrir la frase secreta"
        />
      </div>

      <div className="w-full max-w-sm flex items-center gap-2.5">
        <div className="flex-1 h-3 rounded-[6px] bg-white border border-[rgba(59,46,56,0.22)] overflow-hidden p-0.5">
          <div
            className="h-full rounded-[3px] transition-all duration-150"
            style={{ width: `${progress}%`, backgroundColor: accentColor }}
          />
        </div>
        <span className="font-pixel text-xs font-bold text-ink-primary min-w-[44px] text-right">
          {revealed ? '100%' : `${progress}%`}
        </span>
      </div>
    </div>
  );
};

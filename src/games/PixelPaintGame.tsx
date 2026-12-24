import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playCozyVictory, playSoftTap } from '../utils/cozyAudio';

type PixelPaintConfig = SpecificMiniGameConfig<'pixelpaint'>;

interface SwatchDef {
  id: 1 | 2 | 3;
  label: string;
  fill: string;
  border: string;
}

const PATTERN_PALETTES: Record<PixelPaintConfig['pattern'], SwatchDef[]> = {
  heart: [
    { id: 1, label: 'Rosa', fill: '#F9D8E6', border: '#C86D88' },
    { id: 2, label: 'Lavanda', fill: '#E5DCFA', border: '#7D69AC' },
    { id: 3, label: 'Vainilla', fill: '#FDF2C8', border: '#A68436' },
  ],
  flower: [
    { id: 1, label: 'Rosa', fill: '#F9D8E6', border: '#C86D88' },
    { id: 2, label: 'Vainilla', fill: '#FDF2C8', border: '#A68436' },
    { id: 3, label: 'Menta', fill: '#D7F2E8', border: '#4A8B74' },
  ],
};

// Cuadrículas 7x7 con ~19 celdas pintables para durar entre 15 y 30 segundos.
const PATTERNS: Record<PixelPaintConfig['pattern'], number[][]> = {
  heart: [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 0, 2, 2, 0],
    [1, 3, 1, 1, 2, 2, 2],
    [1, 1, 3, 1, 2, 2, 2],
    [0, 1, 1, 2, 2, 2, 0],
    [0, 0, 1, 3, 2, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ],
  flower: [
    [0, 0, 1, 1, 1, 0, 0],
    [0, 1, 0, 2, 0, 1, 0],
    [1, 0, 2, 2, 2, 0, 1],
    [0, 1, 0, 2, 0, 1, 0],
    [0, 0, 1, 3, 1, 0, 0],
    [0, 3, 3, 3, 3, 3, 0],
    [0, 0, 0, 3, 0, 0, 0],
  ],
};

export const PixelPaintGame: React.FC<MiniGameProps<PixelPaintConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const grid = useMemo(() => PATTERNS[config.pattern], [config.pattern]);
  const swatches = useMemo(() => PATTERN_PALETTES[config.pattern], [config.pattern]);

  const paintableKeys = useMemo(() => {
    const list: string[] = [];
    grid.forEach((row, r) => {
      row.forEach((val, c) => {
        if (val !== 0) list.push(`${r}-${c}`);
      });
    });
    return list;
  }, [grid]);

  const [selectedColor, setSelectedColor] = useState<1 | 2 | 3>(1);
  const [painted, setPainted] = useState<Record<string, boolean>>({});
  const [solved, setSolved] = useState<boolean>(false);

  const boardRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const isPaintingRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const remainingByColor = useMemo(() => {
    const counts: Record<1 | 2 | 3, number> = { 1: 0, 2: 0, 3: 0 };
    grid.forEach((row, r) => {
      row.forEach((val, c) => {
        if (val === 1 || val === 2 || val === 3) {
          if (!painted[`${r}-${c}`]) {
            counts[val] += 1;
          }
        }
      });
    });
    return counts;
  }, [grid, painted]);

  const finishPainting = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    const allPainted: Record<string, boolean> = {};
    paintableKeys.forEach((k) => {
      allPainted[k] = true;
    });
    setPainted(allPainted);
    setSolved(true);
    playCozyVictory();

    triggerParticleBurst({
      originEl: boardRef.current,
      count: 22,
      reducedMotion,
      variant: 'pixel',
      mode: 'fountain',
    });

    if (boardRef.current && !reducedMotion) {
      anime.remove(boardRef.current);
      anime({
        targets: boardRef.current,
        scale: [1, 1.04, 1],
        duration: 460,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 160 : 760);
  }, [onComplete, paintableKeys, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishPainting();
    }
  }, [assistRequested, finishPainting]);

  useEffect(() => {
    const board = boardRef.current;
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (board) anime.remove(board);
      Object.values(cellRefs.current).forEach((cell) => {
        if (cell) anime.remove(cell);
      });
    };
  }, []);

  const paintCell = useCallback(
    (r: number, c: number, autoSelectColor: boolean) => {
      if (completedRef.current) return;
      const targetColor = grid[r]?.[c];
      if (targetColor !== 1 && targetColor !== 2 && targetColor !== 3) return;

      const key = `${r}-${c}`;
      if (painted[key]) return;

      if (targetColor !== selectedColor) {
        if (!autoSelectColor) return;
        setSelectedColor(targetColor);
      }

      playSoftTap();
      const cellEl = cellRefs.current[key];
      if (cellEl && !reducedMotion) {
        anime.remove(cellEl);
        anime({
          targets: cellEl,
          scale: [0.8, 1.12, 1],
          duration: 240,
          easing: 'spring(1, 80, 12, 0)',
        });
      }

      setPainted((prev) => {
        if (prev[key]) return prev;
        const next = { ...prev, [key]: true };
        const doneCount = paintableKeys.filter((k) => next[k]).length;

        if (doneCount >= paintableKeys.length) {
          finishPainting();
          return next;
        }

        // Si ya no quedan celdas del color recién pintado, avanzar automáticamente al siguiente pendiente
        const remainingForTarget = grid.reduce((acc, row, rowIdx) => {
          return (
            acc +
            row.filter((v, colIdx) => v === targetColor && !next[`${rowIdx}-${colIdx}`]).length
          );
        }, 0);

        if (remainingForTarget === 0) {
          const nextSwatch = ([1, 2, 3] as const).find((colorId) =>
            grid.some((row, rowIdx) =>
              row.some((v, colIdx) => v === colorId && !next[`${rowIdx}-${colIdx}`])
            )
          );
          if (nextSwatch) {
            setSelectedColor(nextSwatch);
          }
        }

        return next;
      });
    },
    [finishPainting, grid, paintableKeys, painted, reducedMotion, selectedColor]
  );

  const paintFromPointer = (clientX: number, clientY: number, isInitialTap: boolean) => {
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();
    const pad = 8;
    const relX = clientX - rect.left - pad;
    const relY = clientY - rect.top - pad;
    const innerW = rect.width - pad * 2;
    const innerH = rect.height - pad * 2;
    if (innerW <= 0 || innerH <= 0) return;

    const col = Math.floor((relX / innerW) * 7);
    const row = Math.floor((relY / innerH) * 7);
    if (row >= 0 && row < 7 && col >= 0 && col < 7) {
      paintCell(row, col, isInitialTap);
    }
  };

  const paintedCount = paintableKeys.filter((k) => painted[k]).length;

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1">
        <span className="font-pixel text-xs font-bold text-ink-secondary">
          {solved ? '¡Dibujo terminado!' : 'Toca o desliza para pintar'}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary">
          {paintedCount} / {paintableKeys.length}
        </span>
      </div>

      {/* Lienzo 7x7 */}
      <div
        ref={boardRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          isPaintingRef.current = true;
          paintFromPointer(e.clientX, e.clientY, true);
        }}
        onPointerMove={(e) => {
          if (!isPaintingRef.current) return;
          paintFromPointer(e.clientX, e.clientY, true);
        }}
        onPointerUp={(e) => {
          isPaintingRef.current = false;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        }}
        onPointerCancel={() => {
          isPaintingRef.current = false;
        }}
        style={{ touchAction: 'none' }}
        className="pixel-stage grid grid-cols-7 grid-rows-7 gap-1 p-2 rounded-[16px] w-[216px] h-[216px] sm:w-[248px] sm:h-[248px] select-none cursor-crosshair shrink-0"
        role="group"
        aria-label="Cuadrícula para pintar dibujo pixelado"
      >
        {grid.map((row, r) =>
          row.map((cellColor, c) => {
            const key = `${r}-${c}`;
            const isTarget = cellColor === 1 || cellColor === 2 || cellColor === 3;
            const isDone = Boolean(painted[key]);
            const swatch = isTarget ? swatches[cellColor - 1] : null;
            const isActiveTarget = isTarget && !isDone && cellColor === selectedColor;

            return (
              <div
                key={key}
                ref={(el) => {
                  cellRefs.current[key] = el;
                }}
                style={{
                  backgroundColor: !isTarget
                    ? '#FFFDF9'
                    : isDone && swatch
                    ? swatch.fill
                    : '#FFFFFF',
                  borderColor: isDone && swatch
                    ? swatch.border
                    : isActiveTarget && swatch
                    ? swatch.border
                    : 'rgba(110, 91, 104, 0.16)',
                }}
                className={`w-full h-full min-h-0 min-w-0 rounded-[5px] flex items-center justify-center font-pixel text-[11px] font-bold transition-colors duration-100 ${
                  isTarget
                    ? isDone
                      ? 'border'
                      : isActiveTarget
                      ? 'border-2 border-dashed'
                      : 'border'
                    : ''
                }`}
                aria-hidden="true"
              >
                {isTarget && !isDone ? (
                  <span className="text-ink-secondary leading-none">{cellColor}</span>
                ) : null}
              </div>
            );
          })
        )}
      </div>

      {/* Paleta de 3 tonos pastel en una sola línea limpia */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 w-full">
        {swatches.map((swatch) => {
          const left = remainingByColor[swatch.id];
          const isSelected = selectedColor === swatch.id && left > 0;
          return (
            <button
              key={swatch.id}
              type="button"
              onClick={() => {
                playSoftTap();
                setSelectedColor(swatch.id);
              }}
              style={{
                backgroundColor: swatch.fill,
                borderColor: isSelected ? swatch.border : 'rgba(59,46,56,0.22)',
              }}
              className={`pixel-btn min-h-[44px] px-2.5 sm:px-3 rounded-[14px] flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                isSelected ? 'scale-[1.03]' : left === 0 ? 'opacity-50' : ''
              }`}
              aria-label={`Color ${swatch.id} ${swatch.label}, ${left} pendientes`}
            >
              <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary">
                {swatch.id}·{swatch.label}
              </span>
              <span className="px-1.5 py-0.5 rounded-[6px] bg-white/90 font-pixel text-[10px] font-bold text-ink-primary leading-none">
                {left === 0 ? 'OK' : left}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playCozyVictory, playGentleNudge, playSoftTap } from '../utils/cozyAudio';

type SlideConfig = SpecificMiniGameConfig<'slidepuzzle'>;

interface TileVisual {
  value: number; // 1..8
  bg: string;
  accent: string;
  kind: PixelSpriteKind;
}

const TILE_VISUALS: Record<number, TileVisual> = {
  1: { value: 1, bg: '#F9D8E6', accent: '#C86D88', kind: 'pixel-heart' },
  2: { value: 2, bg: '#E5DCFA', accent: '#7D69AC', kind: 'pixel-star' },
  3: { value: 3, bg: '#FDF2C8', accent: '#A68436', kind: 'pixel-moon' },
  4: { value: 4, bg: '#D7F2E8', accent: '#4A8B74', kind: 'pixel-flower' },
  5: { value: 5, bg: '#FDE2CF', accent: '#C47A53', kind: 'pixel-camera' },
  6: { value: 6, bg: '#F9D8E6', accent: '#C86D88', kind: 'pixel-cassette' },
  7: { value: 7, bg: '#E5DCFA', accent: '#7D69AC', kind: 'pixel-gift' },
  8: { value: 8, bg: '#FDF2C8', accent: '#A68436', kind: 'pixel-envelope' },
};

const SOLVED_BOARD = [1, 2, 3, 4, 5, 6, 7, 8, 0];

function getAdjacentIndices(emptyIdx: number): number[] {
  const row = Math.floor(emptyIdx / 3);
  const col = emptyIdx % 3;
  const neighbors: number[] = [];
  if (row > 0) neighbors.push(emptyIdx - 3);
  if (row < 2) neighbors.push(emptyIdx + 3);
  if (col > 0) neighbors.push(emptyIdx - 1);
  if (col < 2) neighbors.push(emptyIdx + 1);
  return neighbors;
}

function isBoardSolved(board: number[]): boolean {
  return board.every((v, idx) => v === SOLVED_BOARD[idx]);
}

/**
 * Genera un tablero 3x3 100% resoluble aplicando 10 movimientos válidos desde el estado resuelto
 * (dificultad cozy: 15-30 segundos sin frustración).
 */
function buildCozyBoard(): number[] {
  const board = [...SOLVED_BOARD];
  let emptyIdx = 8;
  let lastEmpty = -1;

  for (let step = 0; step < 10; step += 1) {
    const neighbors = getAdjacentIndices(emptyIdx).filter((n) => n !== lastEmpty);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)] ?? neighbors[0];
    board[emptyIdx] = board[pick];
    board[pick] = 0;
    lastEmpty = emptyIdx;
    emptyIdx = pick;
  }

  if (isBoardSolved(board)) {
    board[8] = board[7];
    board[7] = 0;
  }

  return board;
}

export const SlidingTileGame: React.FC<MiniGameProps<SlideConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const [board, setBoard] = useState<number[]>(() => buildCozyBoard());
  const [moves, setMoves] = useState<number>(0);
  const [solved, setSolved] = useState<boolean>(false);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const tileRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const finishPuzzle = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setBoard([...SOLVED_BOARD]);
    setSolved(true);
    playCozyVictory();

    triggerParticleBurst({
      originEl: gridRef.current,
      count: 22,
      reducedMotion,
      variant: 'pixel',
      mode: 'fountain',
    });

    if (gridRef.current && !reducedMotion) {
      anime.remove(gridRef.current);
      anime({
        targets: gridRef.current,
        scale: [1, 1.04, 1],
        duration: 420,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 160 : 720);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishPuzzle();
    }
  }, [assistRequested, finishPuzzle]);

  useEffect(() => {
    const grid = gridRef.current;
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (grid) anime.remove(grid);
      Object.values(tileRefs.current).forEach((el) => {
        if (el) anime.remove(el);
      });
    };
  }, []);

  const handleTileTap = (index: number) => {
    if (completedRef.current) return;
    const value = board[index];
    if (value === 0) return;

    const emptyIdx = board.indexOf(0);
    const adjacent = getAdjacentIndices(emptyIdx);

    if (!adjacent.includes(index)) {
      playGentleNudge();
      const el = tileRefs.current[value];
      if (el && !reducedMotion) {
        anime.remove(el);
        anime({
          targets: el,
          translateX: [0, -4, 4, -2, 0],
          duration: 240,
          easing: 'easeOutElastic(1, .6)',
        });
      }
      return;
    }

    playSoftTap();
    const next = [...board];
    next[emptyIdx] = value;
    next[index] = 0;
    setBoard(next);
    setMoves((m) => m + 1);

    window.requestAnimationFrame(() => {
      const movedEl = tileRefs.current[value];
      if (movedEl && !reducedMotion) {
        anime.remove(movedEl);
        anime({
          targets: movedEl,
          scale: [0.92, 1.04, 1],
          duration: 220,
          easing: 'easeOutQuad',
        });
      }
    });

    if (isBoardSolved(next)) {
      finishPuzzle();
    }
  };

  const correctCount = board.filter((v, idx) => v !== 0 && v === SOLVED_BOARD[idx]).length;

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-secondary">
          {solved ? '¡Rompecabezas completo!' : `Ordena del 1 al 8 (${correctCount}/8)`}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          Movs: {moves}
        </span>
      </div>

      {/* Tablero 3x3 */}
      <div
        ref={gridRef}
        className="pixel-stage grid grid-cols-3 grid-rows-3 gap-1.5 p-2 rounded-[16px] w-[224px] h-[224px] sm:w-[244px] sm:h-[244px] shrink-0"
      >
        {board.map((val, idx) => {
          if (val === 0) {
            return (
              <div
                key={`empty-${idx}`}
                className="w-full h-full rounded-[12px] border-2 border-dashed border-[rgba(110,91,104,0.2)] bg-white/40"
                aria-hidden="true"
              />
            );
          }

          const visual = TILE_VISUALS[val];
          const isInPlace = val === SOLVED_BOARD[idx];

          return (
            <button
              key={val}
              ref={(el) => {
                tileRefs.current[val] = el;
              }}
              type="button"
              onClick={() => handleTileTap(idx)}
              style={{
                backgroundColor: visual.bg,
                borderColor: isInPlace ? '#4A8B74' : visual.accent,
              }}
              className="pixel-btn relative w-full h-full min-h-0 min-w-0 rounded-[12px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
              aria-label={`Mover ficha ${val}`}
            >
              <span
                style={{
                  backgroundColor: isInPlace ? '#D7F2E8' : '#FFFFFF',
                }}
                className="absolute top-1 left-1.5 px-1 rounded-[5px] font-pixel text-[10px] font-bold text-ink-primary leading-tight border border-[var(--border-subtle)]"
              >
                {val}
              </span>
              <PixelSprite kind={visual.kind} size={26} accentColor={visual.accent} />
            </button>
          );
        })}
      </div>
    </div>
  );
};

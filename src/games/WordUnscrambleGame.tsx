import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { getDayLetterObjects, PixelSprite } from './pixelSprites';
import { playGentleNudge, playSoftTap } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type UnscrambleConfig = SpecificMiniGameConfig<'unscramble'>;

interface LetterTile {
  id: number;
  char: string;
}

const TILE_COLORS = ['#F9D8E6', '#E5DCFA', '#FDE2CF', '#D7F2E8', '#FDF2C8'];

function scrambleWord(word: string): LetterTile[] {
  const letters = word
    .toUpperCase()
    .split('')
    .map((char, idx) => ({ id: idx, char }));

  if (letters.length <= 1) return letters;

  const shuffled = [...letters];
  for (let attempt = 0; attempt < 6; attempt += 1) {
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    if (shuffled.map((l) => l.char).join('') !== word.toUpperCase()) {
      break;
    }
  }
  return shuffled;
}

export const WordUnscrambleGame: React.FC<MiniGameProps<UnscrambleConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const targetWord = useMemo(() => config.word.toUpperCase(), [config.word]);
  const primaryObj = useMemo(() => (day ? getDayLetterObjects(day)[0] : null), [day]);

  const [tiles] = useState<LetterTile[]>(() => scrambleWord(config.word));
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<string>('');
  const slotsRef = useRef<HTMLDivElement | null>(null);
  const slotBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mascotRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const runWinWave = useCallback(() => {
    const slotEls = slotBtnRefs.current.filter((b): b is HTMLButtonElement => b !== null);
    if (slotEls.length > 0 && !reducedMotion) {
      anime.remove(slotEls);
      anime({
        targets: slotEls,
        translateY: [0, -10, 0],
        scale: [1, 1.08, 1],
        duration: 460,
        delay: anime.stagger(55),
        easing: 'spring(1, 80, 12, 0)',
      });
    }
  }, [reducedMotion]);

  const finishUnscramble = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    window.requestAnimationFrame(runWinWave);
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 680);
  }, [onComplete, reducedMotion, runWinWave]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      const used = new Set<number>();
      const uniqueIds: number[] = [];
      for (const ch of targetWord.split('')) {
        const found = tiles.find((t) => t.char === ch && !used.has(t.id));
        if (found) {
          used.add(found.id);
          uniqueIds.push(found.id);
        }
      }
      setPickedIds(uniqueIds);
      setFeedback('¡Palabra revelada!');
      finishUnscramble();
    }
  }, [assistRequested, finishUnscramble, targetWord, tiles]);

  useEffect(() => {
    const el = slotsRef.current;
    const mascot = mascotRef.current;
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (el) anime.remove(el);
      if (mascot) anime.remove(mascot);
      slotBtnRefs.current.forEach((b) => {
        if (b) anime.remove(b);
      });
    };
  }, []);

  const currentGuess = pickedIds
    .map((id) => tiles.find((t) => t.id === id)?.char ?? '')
    .join('');

  const handlePickTile = useCallback(
    (tileId: number) => {
      if (completedRef.current) return;
      setPickedIds((prev) => {
        if (prev.includes(tileId)) return prev;
        playSoftTap();
        const next = [...prev, tileId];
        setFeedback('');

        if (mascotRef.current && !reducedMotion) {
          anime.remove(mascotRef.current);
          anime({
            targets: mascotRef.current,
            translateY: [0, -5, 0],
            duration: 240,
            easing: 'easeOutQuad',
          });
        }

        if (next.length === targetWord.length) {
          const attempt = next.map((id) => tiles.find((t) => t.id === id)?.char ?? '').join('');
          if (attempt === targetWord) {
            setFeedback('¡La encontraste!');
            finishUnscramble();
          } else {
            playGentleNudge();
            setFeedback('Casi... toca una tecla arriba o pulsa borrar.');
            if (slotsRef.current && !reducedMotion) {
              anime.remove(slotsRef.current);
              anime({
                targets: slotsRef.current,
                translateX: [0, -6, 6, -4, 0],
                duration: 360,
                easing: 'easeOutElastic(1, .6)',
              });
            }
          }
        }
        return next;
      });
    },
    [finishUnscramble, reducedMotion, targetWord, tiles]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (completedRef.current) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Backspace') {
        e.preventDefault();
        setPickedIds((prev) => {
          if (prev.length === 0) return prev;
          playSoftTap();
          setFeedback('');
          return prev.slice(0, -1);
        });
        return;
      }

      const letter = e.key.toUpperCase();
      if (/^[A-ZÑ]$/.test(letter)) {
        const available = tiles.find((t) => t.char === letter && !pickedIds.includes(t.id));
        if (available) {
          handlePickTile(available.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePickTile, pickedIds, tiles]);

  const handleRemoveSlot = (slotIndex: number) => {
    if (completedRef.current) return;
    playSoftTap();
    setPickedIds((prev) => prev.filter((_, idx) => idx !== slotIndex));
    setFeedback('');
  };

  const handleClear = () => {
    if (completedRef.current) return;
    playSoftTap();
    setPickedIds([]);
    setFeedback('');
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md mx-auto">
      <div className="flex items-center gap-2.5 text-left w-full px-1">
        <div
          ref={mascotRef}
          className="w-10 h-10 rounded-[12px] bg-white border border-[var(--border-subtle)] flex items-center justify-center shrink-0"
        >
          <PixelSprite
            kind={primaryObj?.kind ?? 'pixel-envelope'}
            size={24}
            accentColor={accentColor}
          />
        </div>
        <p className="text-xs sm:text-sm text-ink-secondary leading-snug">{config.clue}</p>
      </div>

      {/* Casillas superiores */}
      <div
        ref={slotsRef}
        className="pixel-stage flex flex-wrap justify-center gap-1.5 sm:gap-2 p-2.5 rounded-[16px] w-full"
      >
        {targetWord.split('').map((_, idx) => {
          const tileId = pickedIds[idx];
          const tile = tileId !== undefined ? tiles.find((t) => t.id === tileId) : undefined;
          return (
            <button
              key={`slot-${idx}`}
              ref={(el) => {
                slotBtnRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => (tile ? handleRemoveSlot(idx) : undefined)}
              disabled={!tile}
              style={{ borderColor: tile ? accentColor : undefined }}
              className="min-w-[38px] sm:min-w-[44px] h-[44px] px-1.5 rounded-[10px] border-2 border-dashed border-[var(--border-dashed)] bg-white font-pixel text-lg font-bold text-ink-primary flex items-center justify-center cursor-pointer disabled:cursor-default"
              aria-label={tile ? `Quitar letra ${tile.char}` : `Casilla vacía ${idx + 1}`}
            >
              {tile?.char ?? ''}
            </button>
          );
        })}
      </div>

      {/* Teclas mecánicas pixeladas */}
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
        {tiles.map((tile, idx) => {
          const isUsed = pickedIds.includes(tile.id);
          return (
            <button
              key={tile.id}
              type="button"
              disabled={isUsed}
              onClick={() => handlePickTile(tile.id)}
              style={{
                backgroundColor: isUsed ? '#F3ECEF' : TILE_COLORS[idx % TILE_COLORS.length],
              }}
              className={`pixel-btn min-w-[44px] min-h-[46px] px-2.5 rounded-[12px] font-pixel text-lg font-bold text-ink-primary cursor-pointer ${
                isUsed ? 'opacity-35 shadow-none translate-y-[2px] cursor-default' : ''
              }`}
            >
              {tile.char}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between w-full px-1">
        <span className="font-pixel text-xs font-semibold text-ink-secondary">
          {feedback || `Letras: ${currentGuess.length} / ${targetWord.length}`}
        </span>
        {pickedIds.length > 0 && !completedRef.current && (
          <button
            type="button"
            onClick={handleClear}
            className="font-pixel text-xs font-bold text-ink-primary underline underline-offset-4 px-2 py-1 cursor-pointer"
          >
            Reiniciar
          </button>
        )}
      </div>
    </div>
  );
};

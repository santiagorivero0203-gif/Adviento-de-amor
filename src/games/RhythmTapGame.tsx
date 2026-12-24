import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playGentleNudge, playPadTone } from '../utils/cozyAudio';

type RhythmConfig = SpecificMiniGameConfig<'rhythm'>;

interface LaneDef {
  id: 0 | 1 | 2;
  label: string;
  keyHint: string;
  bg: string;
  accent: string;
  kind: PixelSpriteKind;
}

const LANES: LaneDef[] = [
  { id: 0, label: 'Do', keyHint: '1', bg: '#F9D8E6', accent: '#C86D88', kind: 'pixel-heart' },
  { id: 1, label: 'Mi', keyHint: '2', bg: '#E5DCFA', accent: '#7D69AC', kind: 'pixel-star' },
  { id: 2, label: 'Sol', keyHint: '3', bg: '#D7F2E8', accent: '#4A8B74', kind: 'pixel-cassette' },
];

interface RhythmNote {
  id: number;
  lane: 0 | 1 | 2;
  y: number; // 0..100 %
  speed: number;
}

const HIT_MIN_Y = 58;
const HIT_MAX_Y = 92;

export const RhythmTapGame: React.FC<MiniGameProps<RhythmConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const targetHits = Math.max(5, config.targetHits);

  const [hits, setHits] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>('Toca el carril cuando la nota pase por la banda');
  const [notes, setNotes] = useState<RhythmNote[]>(() => [
    { id: 1, lane: 0, y: 12, speed: 0.42 },
    { id: 2, lane: 1, y: -22, speed: 0.42 },
    { id: 3, lane: 2, y: -56, speed: 0.42 },
  ]);

  const notesRef = useRef<RhythmNote[]>(notes);
  notesRef.current = notes;

  const laneBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const nextNoteIdRef = useRef<number>(10);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);
  const msgTimerRef = useRef<number | null>(null);

  const finishGame = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setHits(targetHits);
    setFeedback('¡Qué buen ritmo!');
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 540);
  }, [onComplete, reducedMotion, targetHits]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishGame();
    }
  }, [assistRequested, finishGame]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      if (msgTimerRef.current !== null) window.clearTimeout(msgTimerRef.current);
      laneBtnRefs.current.forEach((btn) => {
        if (btn) anime.remove(btn);
      });
    };
  }, []);

  const flashFeedback = useCallback((text: string) => {
    setFeedback(text);
    if (msgTimerRef.current !== null) window.clearTimeout(msgTimerRef.current);
    msgTimerRef.current = window.setTimeout(() => {
      if (!completedRef.current) {
        setFeedback('Toca el carril cuando la nota pase por la banda');
      }
    }, 1100);
  }, []);

  const spawnNote = useCallback((laneHint?: 0 | 1 | 2): RhythmNote => {
    const id = nextNoteIdRef.current;
    nextNoteIdRef.current += 1;
    const lane = laneHint ?? ((id + Math.floor(Math.random() * 2)) % 3 as 0 | 1 | 2);
    return {
      id,
      lane,
      y: -12 - Math.random() * 14,
      speed: 0.4 + Math.random() * 0.08,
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

      setNotes((prev) =>
        prev.map((note) => {
          const nextY = note.y + note.speed * dt;
          if (nextY > 104) {
            return spawnNote();
          }
          return { ...note, y: nextY };
        })
      );

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reducedMotion, spawnNote]);

  const handleLaneTap = useCallback(
    (laneId: 0 | 1 | 2) => {
      if (completedRef.current) return;

      const btn = laneBtnRefs.current[laneId];
      if (btn && !reducedMotion) {
        anime.remove(btn);
        anime({
          targets: btn,
          scale: [0.94, 1.07, 1],
          duration: 240,
          easing: 'spring(1, 80, 12, 0)',
        });
      }

      if (reducedMotion) {
        playPadTone(laneId);
        setHits((prev) => {
          const next = prev + 1;
          if (next >= targetHits) finishGame();
          return Math.min(targetHits, next);
        });
        return;
      }

      // Buscar la nota más cercana a la zona objetivo en ese carril
      const candidates = notesRef.current
        .filter((n) => n.lane === laneId && n.y >= HIT_MIN_Y && n.y <= HIT_MAX_Y)
        .sort((a, b) => Math.abs(a.y - 78) - Math.abs(b.y - 78));

      const matched = candidates[0];
      if (matched) {
        playPadTone(laneId);
        const isPerfect = Math.abs(matched.y - 78) <= 9;
        flashFeedback(isPerfect ? '¡Perfecto!' : '¡Muy bien!');

        triggerParticleBurst({
          originEl: btn,
          count: 8,
          reducedMotion,
          variant: 'pixel',
        });

        setNotes((prev) =>
          prev.map((n) => (n.id === matched.id ? spawnNote() : n))
        );

        setHits((prev) => {
          const next = prev + 1;
          if (next >= targetHits) finishGame();
          return Math.min(targetHits, next);
        });
      } else {
        playGentleNudge();
        flashFeedback('Espera a que la nota baje a la banda');
      }
    },
    [finishGame, flashFeedback, reducedMotion, spawnNote, targetHits]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (completedRef.current) return;
      if (e.key === '1' || e.key.toLowerCase() === 'a') handleLaneTap(0);
      if (e.key === '2' || e.key.toLowerCase() === 's') handleLaneTap(1);
      if (e.key === '3' || e.key.toLowerCase() === 'd') handleLaneTap(2);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleLaneTap]);

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {feedback}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          {hits} / {targetHits}
        </span>
      </div>

      {/* Pista de 3 carriles musicales */}
      <div className="pixel-stage relative w-full h-48 sm:h-52 rounded-[16px] overflow-hidden grid grid-cols-3 divide-x divide-dashed divide-[rgba(110,91,104,0.22)] select-none">
        {/* Banda objetivo brillante */}
        <div
          className="absolute inset-x-0 top-[68%] h-[22%] bg-pastel-vanilla/60 border-y-2 border-dashed border-[#A68436]/55 pointer-events-none"
          aria-hidden="true"
        />

        {LANES.map((lane) => (
          <div key={lane.id} className="relative h-full">
            {!reducedMotion &&
              notes
                .filter((n) => n.lane === lane.id && n.y >= -6)
                .map((note) => {
                  const inZone = note.y >= HIT_MIN_Y && note.y <= HIT_MAX_Y;
                  return (
                    <div
                      key={note.id}
                      style={{
                        top: `${note.y}%`,
                        left: '50%',
                        transform: `translate(-50%, -50%) scale(${inZone ? 1.12 : 1})`,
                        backgroundColor: lane.bg,
                        borderColor: inZone ? lane.accent : 'rgba(59,46,56,0.28)',
                      }}
                      className="absolute w-10 h-10 rounded-[12px] border-2 shadow-soft flex items-center justify-center pointer-events-none transition-transform duration-75"
                    >
                      <PixelSprite kind={lane.kind} size={24} accentColor={lane.accent} />
                    </div>
                  );
                })}
          </div>
        ))}
      </div>

      {/* Botones táctiles de los 3 carriles */}
      <div className="grid grid-cols-3 gap-2 w-full">
        {LANES.map((lane) => (
          <button
            key={lane.id}
            ref={(el) => {
              laneBtnRefs.current[lane.id] = el;
            }}
            type="button"
            onClick={() => handleLaneTap(lane.id)}
            style={{ backgroundColor: lane.bg, borderColor: lane.accent }}
            className="pixel-btn min-h-[50px] rounded-[14px] flex items-center justify-center gap-1.5 cursor-pointer"
            aria-label={`Tocar carril ${lane.label}`}
          >
            <PixelSprite kind={lane.kind} size={22} accentColor={lane.accent} />
            <span className="font-pixel text-xs font-bold text-ink-primary">{lane.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

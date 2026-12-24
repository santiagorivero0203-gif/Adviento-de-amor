import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playCozyVictory, playGentleNudge, playPadTone } from '../utils/cozyAudio';

type MelodyConfig = SpecificMiniGameConfig<'melody'>;

interface PadDef {
  id: 0 | 1 | 2 | 3;
  note: string;
  bg: string;
  activeBg: string;
  accent: string;
  kind: PixelSpriteKind;
}

const PADS: PadDef[] = [
  { id: 0, note: 'Do', bg: '#FDF1F6', activeBg: '#F9D8E6', accent: '#C86D88', kind: 'pixel-heart' },
  { id: 1, note: 'Mi', bg: '#FFFBE9', activeBg: '#FDF2C8', accent: '#A68436', kind: 'pixel-star' },
  { id: 2, note: 'Sol', bg: '#F5F1FD', activeBg: '#E5DCFA', accent: '#7D69AC', kind: 'pixel-cassette' },
  { id: 3, note: 'La', bg: '#EFFBF6', activeBg: '#D7F2E8', accent: '#4A8B74', kind: 'pixel-flower' },
];

function createMelodySequence(totalNotes: number): Array<0 | 1 | 2 | 3> {
  const seq: Array<0 | 1 | 2 | 3> = [];
  for (let i = 0; i < totalNotes; i += 1) {
    let pick = Math.floor(Math.random() * 4) as 0 | 1 | 2 | 3;
    if (i > 0 && seq[i - 1] === pick) {
      pick = ((pick + 1 + Math.floor(Math.random() * 2)) % 4) as 0 | 1 | 2 | 3;
    }
    seq.push(pick);
  }
  return seq;
}

export const MelodyBoxGame: React.FC<MiniGameProps<MelodyConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const totalRounds = Math.min(Math.max(config.rounds, 2), 4);
  const fullSequence = useMemo(
    () => createMelodySequence(totalRounds + 1),
    [totalRounds]
  );

  const [round, setRound] = useState<number>(1);
  const [phase, setPhase] = useState<'listening' | 'input' | 'won'>('listening');
  const [activePad, setActivePad] = useState<number | null>(null);
  const [pulseStep, setPulseStep] = useState<number | null>(null);
  const [playerStep, setPlayerStep] = useState<number>(0);
  const [statusText, setStatusText] = useState<string>('Escucha y mira la melodía...');

  const padRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timersRef = useRef<number[]>([]);
  const completedRef = useRef<boolean>(false);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const flashPad = useCallback(
    (padId: 0 | 1 | 2 | 3, stepBadge?: number) => {
      setActivePad(padId);
      setPulseStep(stepBadge ?? null);
      playPadTone(padId);

      const el = padRefs.current[padId];
      if (el && !reducedMotion) {
        anime.remove(el);
        anime({
          targets: el,
          scale: [1, 1.07, 1],
          duration: 320,
          easing: 'spring(1, 80, 12, 0)',
        });
      }

      const offTimer = window.setTimeout(() => {
        setActivePad((curr) => (curr === padId ? null : curr));
        setPulseStep(null);
      }, 360);
      timersRef.current.push(offTimer);
    },
    [reducedMotion]
  );

  const playRoundSequence = useCallback(
    (targetRound: number) => {
      clearScheduledTimers();
      if (completedRef.current) return;

      const length = targetRound + 1;
      setPhase('listening');
      setPlayerStep(0);
      setStatusText(`Ronda ${targetRound} de ${totalRounds} · Escucha`);

      for (let i = 0; i < length; i += 1) {
        const noteId = fullSequence[i];
        const t = window.setTimeout(() => {
          flashPad(noteId, i + 1);
        }, 420 + i * 620);
        timersRef.current.push(t);
      }

      const readyTimer = window.setTimeout(() => {
        if (!completedRef.current) {
          setPhase('input');
          setStatusText('Tu turno: repite la melodía');
        }
      }, 420 + length * 620 + 220);
      timersRef.current.push(readyTimer);
    },
    [clearScheduledTimers, flashPad, fullSequence, totalRounds]
  );

  useEffect(() => {
    playRoundSequence(1);
    return () => {
      clearScheduledTimers();
      padRefs.current.forEach((btn) => {
        if (btn) anime.remove(btn);
      });
    };
  }, [clearScheduledTimers, playRoundSequence]);

  const finishMelody = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearScheduledTimers();
    setPhase('won');
    setStatusText('¡Melodía perfecta!');
    playCozyVictory();
    const t = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 160 : 620);
    timersRef.current.push(t);
  }, [clearScheduledTimers, onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishMelody();
    }
  }, [assistRequested, finishMelody]);

  const handlePadPress = (padId: 0 | 1 | 2 | 3) => {
    if (phase !== 'input' || completedRef.current) return;

    flashPad(padId);
    const expected = fullSequence[playerStep];
    const currentRoundLength = round + 1;

    if (padId === expected) {
      triggerParticleBurst({
        originEl: padRefs.current[padId],
        count: 6,
        reducedMotion,
        variant: 'pixel',
      });

      const nextStep = playerStep + 1;
      setPlayerStep(nextStep);

      if (nextStep >= currentRoundLength) {
        if (round >= totalRounds) {
          finishMelody();
        } else {
          const nextRound = round + 1;
          setRound(nextRound);
          setStatusText('¡Muy bien! Vamos con una nota más');
          const nextTimer = window.setTimeout(() => {
            playRoundSequence(nextRound);
          }, 700);
          timersRef.current.push(nextTimer);
        }
      }
      return;
    }

    playGentleNudge();
    setStatusText('Escuchemos esa nota otra vez');
    const el = padRefs.current[padId];
    if (el && !reducedMotion) {
      anime.remove(el);
      anime({
        targets: el,
        translateX: [0, -5, 5, -3, 0],
        duration: 300,
        easing: 'easeOutElastic(1, .6)',
      });
    }

    const replayTimer = window.setTimeout(() => {
      playRoundSequence(round);
    }, 580);
    timersRef.current.push(replayTimer);
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-xs font-bold text-ink-primary">{statusText}</span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          {round} / {totalRounds}
        </span>
      </div>

      {/* Progreso de notas en la ronda actual */}
      <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
        {Array.from({ length: round + 1 }, (_, idx) => {
          const done = phase === 'won' || idx < playerStep;
          return (
            <span
              key={idx}
              style={{
                backgroundColor: done ? '#C86D88' : '#FFFFFF',
                borderColor: done ? '#C86D88' : 'rgba(59,46,56,0.28)',
              }}
              className="w-3.5 h-3.5 rounded-full border-2 transition-colors duration-150"
            />
          );
        })}
      </div>

      {/* Tablero 2x2 Caja Musical Pastel */}
      <div className="pixel-stage grid grid-cols-2 gap-2.5 w-full p-3 rounded-[16px]">
        {PADS.map((pad) => {
          const isLit = activePad === pad.id;
          return (
            <button
              key={pad.id}
              ref={(el) => {
                padRefs.current[pad.id] = el;
              }}
              type="button"
              onClick={() => handlePadPress(pad.id)}
              disabled={phase === 'listening'}
              style={{
                backgroundColor: isLit ? pad.activeBg : pad.bg,
                borderColor: isLit ? pad.accent : 'rgba(59, 46, 56, 0.24)',
              }}
              className="pixel-btn relative min-h-[70px] sm:min-h-[76px] rounded-[16px] flex flex-col items-center justify-center gap-1 cursor-pointer disabled:cursor-default"
              aria-label={`Nota ${pad.note}`}
            >
              {isLit && pulseStep !== null && (
                <span
                  style={{ backgroundColor: '#FFFFFF', borderColor: pad.accent }}
                  className="absolute top-1.5 right-2 w-5 h-5 rounded-full border font-pixel text-[11px] font-bold text-ink-primary flex items-center justify-center"
                  aria-hidden="true"
                >
                  {pulseStep}
                </span>
              )}
              <PixelSprite kind={pad.kind} size={28} accentColor={pad.accent} />
              <span className="font-pixel text-xs font-bold text-ink-primary">{pad.note}</span>
            </button>
          );
        })}
      </div>

      {phase === 'input' && (
        <button
          type="button"
          onClick={() => playRoundSequence(round)}
          className="pixel-btn min-h-[44px] px-4 py-1.5 rounded-full bg-white font-pixel text-xs font-bold text-ink-primary cursor-pointer"
        >
          Escuchar otra vez
        </button>
      )}
    </div>
  );
};

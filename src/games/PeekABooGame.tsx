import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playMusicBoxNote } from '../utils/cozyAudio';

type PeekConfig = SpecificMiniGameConfig<'peekaboo'>;

interface ActiveFriend {
  holeIndex: number;
  kind: PixelSpriteKind;
  bg: string;
  accent: string;
  cheer: string;
}

const FRIENDS: Array<{ kind: PixelSpriteKind; bg: string; accent: string; cheer: string }> = [
  { kind: 'pixel-cat', bg: '#F9D8E6', accent: '#C86D88', cheer: '¡Miau! Un mimo para el gatito' },
  { kind: 'pixel-dog', bg: '#FDE2CF', accent: '#C47A53', cheer: '¡Guau! Perrito feliz' },
  { kind: 'pixel-heart', bg: '#FDF2C8', accent: '#A68436', cheer: '¡Cariñito extra atrapado!' },
];

export const PeekABooGame: React.FC<MiniGameProps<PeekConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const targetPets = Math.max(5, config.targetPets);

  const [pets, setPets] = useState<number>(0);
  const [cheer, setCheer] = useState<string>('Toca a los peluditos cuando se asomen');
  const [active, setActive] = useState<ActiveFriend[]>([]);

  const holeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const pickNewWave = useCallback((prevHoles: number[] = []): ActiveFriend[] => {
    const indices = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !prevHoles.includes(i));
    const pool = indices.length >= 2 ? indices : [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const first = pool[Math.floor(Math.random() * pool.length)];
    const rest = pool.filter((i) => i !== first);
    const second = rest[Math.floor(Math.random() * rest.length)];

    const f1 = FRIENDS[Math.floor(Math.random() * FRIENDS.length)];
    const f2 = FRIENDS[(FRIENDS.indexOf(f1) + 1) % FRIENDS.length];

    return [
      { holeIndex: first, ...f1 },
      { holeIndex: second, ...f2 },
    ];
  }, []);

  const finishPeek = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPets(targetPets);
    setCheer('¡Todos los peluditos mimados!');
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 560);
  }, [onComplete, reducedMotion, targetPets]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishPeek();
    }
  }, [assistRequested, finishPeek]);

  useEffect(() => {
    setActive(pickNewWave());
    if (reducedMotion) return;

    const intervalId = window.setInterval(() => {
      if (completedRef.current) return;
      setActive((prev) => pickNewWave(prev.map((p) => p.holeIndex)));
    }, 1750);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [pickNewWave, reducedMotion]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      holeRefs.current.forEach((el) => {
        if (el) anime.remove(el);
      });
    };
  }, []);

  const handleTapHole = (holeIdx: number) => {
    if (completedRef.current) return;
    const friend = active.find((f) => f.holeIndex === holeIdx);
    if (!friend) return;

    const btn = holeRefs.current[holeIdx];
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        scale: [0.9, 1.12, 1],
        duration: 300,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    triggerParticleBurst({
      originEl: btn,
      count: 8,
      reducedMotion,
      variant: 'pixel',
    });

    setCheer(friend.cheer);
    setPets((prev) => {
      const next = prev + 1;
      playMusicBoxNote(next - 1);
      if (next >= targetPets) {
        finishPeek();
      }
      return Math.min(targetPets, next);
    });

    // Reemplazar inmediatamente el peludito acariciado por otro en otro huequito
    setActive((prev) => {
      const remaining = prev.filter((f) => f.holeIndex !== holeIdx);
      const occupied = [...remaining.map((r) => r.holeIndex), holeIdx];
      const candidates = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !occupied.includes(i));
      const nextHole = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
      const nextFriend = FRIENDS[Math.floor(Math.random() * FRIENDS.length)];
      return [...remaining, { holeIndex: nextHole, ...nextFriend }];
    });
  };

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {cheer}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          Mimos: {pets} / {targetPets}
        </span>
      </div>

      {/* Tablero 3x3 de cojincitos pastel */}
      <div className="pixel-stage grid grid-cols-3 gap-2 w-full p-2.5 rounded-[16px]">
        {Array.from({ length: 9 }, (_, idx) => {
          const friend = active.find((f) => f.holeIndex === idx);
          return (
            <button
              key={idx}
              ref={(el) => {
                holeRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => handleTapHole(idx)}
              style={{
                backgroundColor: friend ? friend.bg : '#FFFDF9',
                borderColor: friend ? friend.accent : 'rgba(110,91,104,0.2)',
              }}
              className={`pixel-btn min-h-[62px] sm:min-h-[68px] rounded-[14px] flex items-center justify-center transition-colors duration-150 ${
                friend ? 'cursor-pointer' : 'cursor-default border-dashed opacity-75 shadow-none'
              }`}
              aria-label={friend ? 'Acariciar peludito' : 'Cojín vacío'}
            >
              {friend ? (
                <PixelSprite kind={friend.kind} size={32} accentColor={friend.accent} />
              ) : (
                <span className="w-5 h-1.5 rounded-full bg-[rgba(110,91,104,0.18)]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

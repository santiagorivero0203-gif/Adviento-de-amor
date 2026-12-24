import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import {
  getDayLetterObjects,
  PixelSprite,
  type PixelSpriteKind,
} from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { playMusicBoxNote, playSoftTap } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type MemoryConfig = SpecificMiniGameConfig<'memory'>;

interface MemoryCard {
  uid: number;
  pairId: number;
  label: string;
  bg: string;
  kind: PixelSpriteKind;
  matched: boolean;
}

const FALLBACK_SYMBOLS: Array<{ label: string; bg: string; kind: PixelSpriteKind }> = [
  { label: 'Corazón', bg: '#F9D8E6', kind: 'pixel-heart' },
  { label: 'Estrella', bg: '#FDF2C8', kind: 'pixel-star' },
  { label: 'Chocolate dulce', bg: '#FDE2CF', kind: 'pixel-mug' },
  { label: 'Luna pastel', bg: '#E5DCFA', kind: 'pixel-moon' },
];

const CARD_BACKGROUNDS = ['#F9D8E6', '#FDF2C8', '#FDE2CF', '#D7F2E8'];

function buildDeck(
  pairs: number,
  pool: Array<{ label: string; bg: string; kind: PixelSpriteKind }>
): MemoryCard[] {
  const count = Math.min(Math.max(pairs, 3), 4);
  const chosen = pool.slice(0, count);
  const doubled = [...chosen, ...chosen].map((sym, index) => ({
    uid: index + 1,
    pairId: index % count,
    label: sym.label,
    bg: sym.bg,
    kind: sym.kind,
    matched: false,
  }));

  for (let i = doubled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = doubled[i];
    doubled[i] = doubled[j];
    doubled[j] = temp;
  }
  return doubled;
}

export const PastelMemoryGame: React.FC<MiniGameProps<MemoryConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();

  const symbolPool = useMemo(() => {
    if (!day) return FALLBACK_SYMBOLS;
    const dayProps = getDayLetterObjects(day);
    const mapped = dayProps.map((prop, idx) => ({
      label: prop.label,
      bg: CARD_BACKGROUNDS[idx % CARD_BACKGROUNDS.length],
      kind: prop.kind,
    }));
    const seen = new Set(mapped.map((m) => m.kind));
    for (const fb of FALLBACK_SYMBOLS) {
      if (mapped.length >= 4) break;
      if (!seen.has(fb.kind)) {
        mapped.push(fb);
        seen.add(fb.kind);
      }
    }
    return mapped;
  }, [day]);

  const [cards, setCards] = useState<MemoryCard[]>(() =>
    buildDeck(config.pairs, symbolPool)
  );
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const completedRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const cardRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  const totalPairs = useMemo(() => Math.min(Math.max(config.pairs, 3), 4), [config.pairs]);

  const finishMemory = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setCards((prev) => prev.map((c) => ({ ...c, matched: true })));
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 540);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishMemory();
    }
  }, [assistRequested, finishMemory]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      Object.values(cardRefs.current).forEach((el) => {
        if (el) anime.remove(el);
      });
    };
  }, []);

  const animateCardFlip = (uid: number, onMidFlip: () => void) => {
    const el = cardRefs.current[uid];
    if (!el || reducedMotion) {
      onMidFlip();
      return;
    }

    anime.remove(el);
    anime({
      targets: el,
      scaleX: [1, 0],
      duration: 120,
      easing: 'easeInQuad',
      complete: () => {
        onMidFlip();
        anime({
          targets: el,
          scaleX: [0, 1],
          duration: 180,
          easing: 'easeOutBack',
        });
      },
    });
  };

  const handleFlip = (card: MemoryCard) => {
    if (isChecking || completedRef.current || card.matched || flippedIds.includes(card.uid)) {
      return;
    }

    playSoftTap();
    const nextFlipped = [...flippedIds, card.uid];
    animateCardFlip(card.uid, () => {
      setFlippedIds(nextFlipped);
    });

    if (nextFlipped.length < 2) return;

    setIsChecking(true);
    const [firstUid, secondUid] = nextFlipped;
    const first = cards.find((c) => c.uid === firstUid);
    const second = cards.find((c) => c.uid === secondUid);

    if (first && second && first.pairId === second.pairId) {
      timerRef.current = window.setTimeout(() => {
        const pairCountDone = cards.filter((c) => c.matched).length / 2 + 1;
        playMusicBoxNote(pairCountDone + 1);

        [firstUid, secondUid].forEach((uid) => {
          const cardEl = cardRefs.current[uid];
          if (cardEl && !reducedMotion) {
            anime.remove(cardEl);
            anime({
              targets: cardEl,
              translateY: [0, -8, 0],
              scale: [1, 1.08, 1],
              duration: 400,
              easing: 'spring(1, 80, 12, 0)',
            });
            triggerParticleBurst({
              originEl: cardEl,
              count: 7,
              reducedMotion,
              variant: 'pixel',
            });
          }
        });

        setCards((prev) => {
          const updated = prev.map((c) =>
            c.uid === firstUid || c.uid === secondUid ? { ...c, matched: true } : c
          );
          if (updated.every((c) => c.matched)) {
            finishMemory();
          }
          return updated;
        });
        setFlippedIds([]);
        setIsChecking(false);
      }, 320);
    } else {
      timerRef.current = window.setTimeout(() => {
        setFlippedIds([]);
        setIsChecking(false);
      }, 720);
    }
  };

  const matchedPairs = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <p className="text-xs sm:text-sm text-ink-secondary text-center max-w-md">
        {config.prompt}
      </p>

      <div className="font-pixel text-xs font-bold text-ink-primary bg-white border border-[var(--border-subtle)] px-3 py-1 rounded-full">
        Pares: {matchedPairs} / {totalPairs}
      </div>

      <div
        className={`grid gap-2.5 w-full max-w-sm ${
          totalPairs === 3 ? 'grid-cols-3' : 'grid-cols-4'
        }`}
      >
        {cards.map((card) => {
          const isOpen = card.matched || flippedIds.includes(card.uid);
          return (
            <button
              key={card.uid}
              ref={(node) => {
                cardRefs.current[card.uid] = node;
              }}
              type="button"
              onClick={() => handleFlip(card)}
              style={{
                backgroundColor: isOpen ? card.bg : '#FFFDF9',
                borderColor: card.matched ? accentColor : undefined,
              }}
              className={`pixel-btn relative min-h-[70px] sm:min-h-[80px] rounded-[14px] flex flex-col items-center justify-center gap-1 cursor-pointer ${
                !isOpen ? 'border-dashed' : ''
              }`}
              aria-label={isOpen ? card.label : 'Estampilla cubierta'}
            >
              {isOpen ? (
                <PixelSprite kind={card.kind} size={32} accentColor={accentColor} />
              ) : (
                <>
                  <span
                    className="absolute inset-1.5 rounded-[9px] border border-dashed border-[var(--border-dashed)] pointer-events-none opacity-60"
                    aria-hidden="true"
                  />
                  <PixelSprite kind="pixel-star" size={20} accentColor={accentColor} />
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { AdventDay } from '../types/advent';
import { THEME_PALETTE } from '../data/themePalette';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { MINI_GAME_LABELS } from './types';
import {
  getDayLetterObjects,
  InteractivePixelProp,
  PixelSprite,
  type LetterObjectProp,
} from './pixelSprites';
import { playCozyVictory } from '../utils/cozyAudio';
import { ScratchHeartGame } from './ScratchHeartGame';
import { CatchCharmsGame } from './CatchCharmsGame';
import { PastelMemoryGame } from './PastelMemoryGame';
import { ConstellationGame } from './ConstellationGame';
import { SweetTriviaGame } from './SweetTriviaGame';
import { WordUnscrambleGame } from './WordUnscrambleGame';
import { LoveMeterTapGame } from './LoveMeterTapGame';
import { SweetStackGame } from './SweetStackGame';
import { MelodyBoxGame } from './MelodyBoxGame';
import { PixelPaintGame } from './PixelPaintGame';
import { PlushieClawGame } from './PlushieClawGame';
import { RhythmTapGame } from './RhythmTapGame';
import { BubblePopGame } from './BubblePopGame';
import { SlidingTileGame } from './SlidingTileGame';
import { PeekABooGame } from './PeekABooGame';
import { BloomGardenGame } from './BloomGardenGame';
import { SweetOrderGame } from './SweetOrderGame';
import { FinaleKeepsakeGame } from './FinaleKeepsakeGame';

interface MiniGameHostProps {
  day: AdventDay;
  alreadyOpened: boolean;
  onUnlockEnvelope: () => void;
  onGoToLetterDirectly?: () => void;
}

type HostPhase = 'intro' | 'playing' | 'won';

export const MiniGameHost: React.FC<MiniGameHostProps> = ({
  day,
  alreadyOpened,
  onUnlockEnvelope,
  onGoToLetterDirectly,
}) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[day.theme];
  const [phase, setPhase] = useState<HostPhase>('playing');
  const [helpAvailable, setHelpAvailable] = useState<boolean>(false);
  const [assistRequested, setAssistRequested] = useState<boolean>(false);
  const [inspectedProp, setInspectedProp] = useState<LetterObjectProp | null>(null);

  const hostRef = useRef<HTMLDivElement | null>(null);
  const deskRef = useRef<HTMLDivElement | null>(null);
  const wonBannerRef = useRef<HTMLDivElement | null>(null);
  const wonSpriteRef = useRef<HTMLDivElement | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const dayObjects = useMemo(() => getDayLetterObjects(day), [day]);

  useEffect(() => {
    setPhase('playing');
    setHelpAvailable(false);
    setAssistRequested(false);
    setInspectedProp(null);

    const desk = deskRef.current;
    if (desk) {
      anime.remove(desk);
      anime({
        targets: desk,
        opacity: [0, 1],
        translateY: reducedMotion ? [0, 0] : [12, 0],
        scale: reducedMotion ? [1, 1] : [0.97, 1],
        duration: reducedMotion ? 130 : 420,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    const helpTimer = window.setTimeout(() => {
      setHelpAvailable(true);
    }, 20000);

    return () => {
      window.clearTimeout(helpTimer);
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
      if (desk) anime.remove(desk);
      if (wonBannerRef.current) anime.remove(wonBannerRef.current);
      if (wonSpriteRef.current) anime.remove(wonSpriteRef.current);
    };
  }, [day.day, reducedMotion]);

  const handleComplete = useCallback(() => {
    setPhase('won');
    playCozyVictory();

    triggerParticleBurst({
      originEl: hostRef.current,
      count: 28,
      reducedMotion,
      variant: 'pixel',
      mode: 'fountain',
    });

    window.requestAnimationFrame(() => {
      if (wonBannerRef.current && !reducedMotion) {
        anime.remove(wonBannerRef.current);
        anime({
          targets: wonBannerRef.current,
          scale: [0.9, 1],
          opacity: [0, 1],
          easing: 'spring(1, 80, 12, 0)',
        });
      }
      if (wonSpriteRef.current && !reducedMotion) {
        anime.remove(wonSpriteRef.current);
        anime({
          targets: wonSpriteRef.current,
          translateY: [0, -10, 0],
          rotate: [-8, 8, 0],
          duration: 620,
          loop: true,
          easing: 'easeInOutSine',
        });
      }
    });

    transitionTimerRef.current = window.setTimeout(() => {
      onUnlockEnvelope();
    }, reducedMotion ? 220 : 1050);
  }, [onUnlockEnvelope, reducedMotion]);

  const renderGame = () => {
    const { miniGame } = day;
    switch (miniGame.type) {
      case 'scratch':
        return (
          <ScratchHeartGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'catch':
        return (
          <CatchCharmsGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'memory':
        return (
          <PastelMemoryGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'constellation':
        return (
          <ConstellationGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'trivia':
        return (
          <SweetTriviaGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'unscramble':
        return (
          <WordUnscrambleGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'lovemeter':
        return (
          <LoveMeterTapGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'sweetstack':
        return (
          <SweetStackGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'melody':
        return (
          <MelodyBoxGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'pixelpaint':
        return (
          <PixelPaintGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'claw':
        return (
          <PlushieClawGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'rhythm':
        return (
          <RhythmTapGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'pop':
        return (
          <BubblePopGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'slidepuzzle':
        return (
          <SlidingTileGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'peekaboo':
        return (
          <PeekABooGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'bloom':
        return (
          <BloomGardenGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'order':
        return (
          <SweetOrderGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
      case 'finale':
        return (
          <FinaleKeepsakeGame
            config={miniGame}
            accentColor={palette.sealAccent}
            onComplete={handleComplete}
            assistRequested={assistRequested}
            day={day}
          />
        );
    }
  };

  return (
    <div ref={hostRef} className="flex flex-col items-center gap-3 sm:gap-4 w-full">
      {/* Cabecera compacta Mobile-First */}
      <div className="text-center space-y-1">
        <span
          style={{ backgroundColor: palette.badgeBg, color: palette.badgeText }}
          className="inline-flex items-center px-3 py-0.5 rounded-full font-pixel text-xs font-bold tracking-wide border border-[var(--border-subtle)]"
        >
          DÍA {day.day} · {MINI_GAME_LABELS[day.miniGame.type]}
        </span>
        <h3 className="font-serif text-lg sm:text-2xl font-semibold text-ink-primary leading-tight">
          {day.boxHint}
        </h3>
      </div>

      {/* Marco Cozy Pocket Pixel Desk */}
      <div
        ref={deskRef}
        style={{ backgroundColor: palette.bgSoft }}
        className="w-full rounded-[20px] border-2 border-[rgba(59,46,56,0.18)] p-3 sm:p-4 shadow-soft space-y-3"
      >
        {phase === 'won' ? (
          <div
            ref={wonBannerRef}
            className="pixel-stage w-full rounded-[16px] p-5 text-center space-y-2 flex flex-col items-center"
          >
            <div ref={wonSpriteRef} aria-hidden="true">
              <PixelSprite
                kind={dayObjects[0]?.kind ?? 'pixel-heart'}
                size={42}
                accentColor={palette.sealAccent}
              />
            </div>
            <p className="font-pixel text-lg sm:text-xl font-bold text-ink-primary">
              ¡Desbloqueaste la carta de hoy!
            </p>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Abriendo tu sobre pastel...
            </p>
          </div>
        ) : (
          renderGame()
        )}

        {/* Bandeja compacta de objetos interactivos de la carta */}
        {phase === 'playing' && (
          <div className="pt-2 border-t border-dashed border-[var(--border-dashed)] space-y-1.5">
            <div className="flex items-center justify-between gap-2 px-0.5">
              <span className="font-pixel text-[11px] font-bold uppercase tracking-wide text-ink-secondary">
                Objetos de la carta · Tócalos
              </span>
              {inspectedProp && (
                <span className="text-[11px] font-semibold text-ink-primary truncate max-w-[180px] sm:max-w-[260px]">
                  {inspectedProp.reactionText}
                </span>
              )}
            </div>

            <div className="flex items-center justify-center gap-2 flex-wrap">
              {dayObjects.map((prop) => (
                <InteractivePixelProp
                  key={prop.id}
                  prop={prop}
                  accentColor={palette.sealAccent}
                  isSelected={inspectedProp?.id === prop.id}
                  compact
                  onInspect={setInspectedProp}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {helpAvailable && phase === 'playing' && (
          <button
            type="button"
            onClick={() => setAssistRequested(true)}
            className="pixel-btn min-h-[44px] px-4 py-2 rounded-full bg-paper font-pixel text-xs font-bold text-ink-primary cursor-pointer"
          >
            Necesito ayuda
          </button>
        )}

        {alreadyOpened && onGoToLetterDirectly && phase !== 'won' && (
          <button
            type="button"
            onClick={onGoToLetterDirectly}
            className="pixel-btn min-h-[44px] px-4 py-2 rounded-full bg-white font-pixel text-xs font-bold text-ink-primary cursor-pointer"
          >
            Ir directo a la carta
          </button>
        )}
      </div>
    </div>
  );
};

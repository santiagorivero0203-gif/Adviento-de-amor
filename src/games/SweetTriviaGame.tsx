import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { getDayLetterObjects, PixelSprite } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { playGentleNudge, playSoftTap } from '../utils/cozyAudio';
import { useReducedMotion } from '../hooks/useReducedMotion';

type TriviaConfig = SpecificMiniGameConfig<'trivia'>;

export const SweetTriviaGame: React.FC<MiniGameProps<TriviaConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
  day,
}) => {
  const reducedMotion = useReducedMotion();
  const [selectedWrong, setSelectedWrong] = useState<number[]>([]);
  const [solved, setSolved] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [companionText, setCompanionText] = useState<string>('');
  const [typedQuestion, setTypedQuestion] = useState<string>(
    reducedMotion ? config.question : ''
  );

  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const companionRef = useRef<HTMLButtonElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const primaryObj = useMemo(() => (day ? getDayLetterObjects(day)[0] : null), [day]);

  useEffect(() => {
    if (reducedMotion) {
      setTypedQuestion(config.question);
      return;
    }

    setTypedQuestion('');
    let idx = 0;
    const step = config.question.length > 75 ? 2 : 1;
    const intervalId = window.setInterval(() => {
      idx += step;
      if (idx >= config.question.length) {
        setTypedQuestion(config.question);
        window.clearInterval(intervalId);
      } else {
        setTypedQuestion(config.question.slice(0, idx));
      }
    }, 22);

    return () => window.clearInterval(intervalId);
  }, [config.question, reducedMotion]);

  useEffect(() => {
    const validOpts = optionRefs.current.filter((b): b is HTMLButtonElement => b !== null);
    if (validOpts.length > 0 && !reducedMotion) {
      anime.remove(validOpts);
      anime({
        targets: validOpts,
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 420,
        delay: anime.stagger(55, { start: 80 }),
        easing: 'easeOutExpo',
      });
    }

    const companion = companionRef.current;
    let breathAnim: anime.AnimeInstance | null = null;
    if (companion && !reducedMotion) {
      breathAnim = anime({
        targets: companion,
        translateY: [0, -3, 0],
        duration: 2100,
        loop: true,
        easing: 'easeInOutSine',
      });
    }

    return () => {
      breathAnim?.pause();
      if (companion) anime.remove(companion);
      optionRefs.current.forEach((btn) => {
        if (btn) anime.remove(btn);
      });
    };
  }, [config.question, reducedMotion]);

  const finishTrivia = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setSolved(true);
    setCompanionText('¡Sí! Sabía que la ibas a acertar.');
    triggerParticleBurst({
      originEl: companionRef.current,
      count: 14,
      reducedMotion,
      variant: 'pixel',
    });
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 660);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      setShowHint(true);
    }
  }, [assistRequested]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
    };
  }, []);

  const handleTapCompanion = () => {
    playSoftTap();
    setShowHint(true);
    setCompanionText(config.hint);
    const companion = companionRef.current;
    if (companion && !reducedMotion) {
      anime.remove(companion);
      anime({
        targets: companion,
        translateY: [0, -8, 0],
        rotate: [0, -6, 6, 0],
        duration: 380,
        easing: 'spring(1, 80, 12, 0)',
      });
    }
  };

  const handleSelect = (index: number) => {
    if (completedRef.current) return;
    const btn = optionRefs.current[index];

    if (index === config.correctIndex) {
      playSoftTap();
      if (btn && !reducedMotion) {
        anime.remove(btn);
        anime({
          targets: btn,
          scale: [1, 1.035, 1],
          easing: 'spring(1, 80, 12, 0)',
        });
      }
      finishTrivia();
      return;
    }

    playGentleNudge();
    setShowHint(true);
    setCompanionText(config.hint);
    setSelectedWrong((prev) => (prev.includes(index) ? prev : [...prev, index]));
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        translateX: [0, -6, 6, -4, 4, 0],
        duration: 360,
        easing: 'easeOutElastic(1, .6)',
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md mx-auto">
      {/* Caja de diálogo Cozy Pixel RPG con el objeto de la carta como compañero */}
      <div className="pixel-stage w-full rounded-[16px] p-3.5 flex items-center gap-3">
        <button
          ref={companionRef}
          type="button"
          onClick={handleTapCompanion}
          className="pixel-btn w-[52px] h-[52px] rounded-[12px] bg-white flex items-center justify-center shrink-0 cursor-pointer"
          aria-label="Tocar compañero pixelado para ver pista"
          title="Tócame para recibir una pista"
        >
          <PixelSprite
            kind={primaryObj?.kind ?? 'pixel-star'}
            size={32}
            accentColor={accentColor}
          />
        </button>

        <div className="text-left min-w-0">
          <p className="font-pixel text-[11px] font-bold uppercase tracking-wide text-ink-secondary">
            {primaryObj?.label ?? 'Pregunta'} · Toca el icono si quieres pista
          </p>
          <p className="font-serif text-base sm:text-lg font-semibold text-ink-primary leading-snug min-h-[2.6rem]">
            {typedQuestion || config.question}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        {config.options.map((option, index) => {
          const isWrong = selectedWrong.includes(index);
          const isCorrect = solved && index === config.correctIndex;

          return (
            <button
              key={option}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              type="button"
              onClick={() => handleSelect(index)}
              style={{
                borderColor: isCorrect ? accentColor : undefined,
                backgroundColor: isCorrect ? '#D7F2E8' : isWrong ? '#FDF1F6' : '#FFFFFF',
              }}
              className="pixel-btn w-full min-h-[48px] px-3.5 py-2.5 rounded-[14px] text-left text-xs sm:text-sm font-semibold text-ink-primary flex items-center justify-between gap-2.5 cursor-pointer"
            >
              <span>{option}</span>
              {isCorrect && (
                <span className="font-pixel text-xs font-bold px-2 py-0.5 rounded-[8px] bg-white text-ink-primary border border-[var(--border-subtle)] shrink-0">
                  OK!
                </span>
              )}
              {isWrong && !isCorrect && (
                <span className="font-pixel text-xs font-semibold text-ink-secondary shrink-0">
                  Casi
                </span>
              )}
            </button>
          );
        })}
      </div>

      {showHint && (
        <p className="text-xs text-ink-primary bg-pastel-vanilla/85 border border-[var(--border-subtle)] rounded-full px-3.5 py-1 text-center font-medium">
          {companionText || config.hint}
        </p>
      )}
    </div>
  );
};

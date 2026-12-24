import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playGentleNudge, playMusicBoxNote, playSoftTap } from '../utils/cozyAudio';

type ClawConfig = SpecificMiniGameConfig<'claw'>;

interface PlushieItem {
  id: number;
  label: string;
  kind: PixelSpriteKind;
  x: number; // % 18..82
  bg: string;
  caught: boolean;
}

const INITIAL_PLUSHIES: PlushieItem[] = [
  { id: 0, label: 'Gatito', kind: 'pixel-cat', x: 18, bg: '#F9D8E6', caught: false },
  { id: 1, label: 'Perrito', kind: 'pixel-dog', x: 39, bg: '#FDE2CF', caught: false },
  { id: 2, label: 'Control', kind: 'pixel-controller', x: 61, bg: '#E5DCFA', caught: false },
  { id: 3, label: 'Corazón', kind: 'pixel-heart', x: 82, bg: '#FDF2C8', caught: false },
];

export const PlushieClawGame: React.FC<MiniGameProps<ClawConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const [clawX, setClawX] = useState<number>(50);
  const [isGrabbing, setIsGrabbing] = useState<boolean>(false);
  const [grabbedId, setGrabbedId] = useState<number | null>(null);
  const [plushies, setPlushies] = useState<PlushieItem[]>(INITIAL_PLUSHIES);
  const [status, setStatus] = useState<string>('Alinea la garra y atrapa');

  const vitrineRef = useRef<HTMLDivElement | null>(null);
  const dropGroupRef = useRef<HTMLDivElement | null>(null);
  const completedRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const targetPrizes = Math.min(Math.max(config.targetPrizes, 2), 4);
  const caughtList = plushies.filter((p) => p.caught);

  const alignedPlushie = plushies.find(
    (p) => !p.caught && Math.abs(p.x - clawX) <= 10.5
  );

  const finishClaw = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStatus('¡Premios listos!');
    const t = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 580);
    timersRef.current.push(t);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      setPlushies((prev) =>
        prev.map((p, idx) => (idx < targetPrizes ? { ...p, caught: true } : p))
      );
      finishClaw();
    }
  }, [assistRequested, finishClaw, targetPrizes]);

  useEffect(() => {
    const dropGroup = dropGroupRef.current;
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
      if (dropGroup) anime.remove(dropGroup);
    };
  }, []);

  const moveClaw = (pct: number) => {
    if (isGrabbing || completedRef.current) return;
    setClawX(Math.max(14, Math.min(86, pct)));
  };

  const handleDropClaw = () => {
    if (isGrabbing || completedRef.current) return;

    playSoftTap();
    setIsGrabbing(true);

    const candidate = plushies.find((p) => !p.caught && Math.abs(p.x - clawX) <= 10.5) ?? null;

    if (reducedMotion) {
      if (candidate) {
        const nextCount = caughtList.length + 1;
        setPlushies((prev) =>
          prev.map((p) => (p.id === candidate.id ? { ...p, caught: true } : p))
        );
        playMusicBoxNote(nextCount);
        setStatus(`¡Atrapaste ${candidate.label}!`);
        if (nextCount >= targetPrizes) {
          finishClaw();
        }
      } else {
        playGentleNudge();
        setStatus('¡Casi! Alinéala con un peluche');
      }
      setIsGrabbing(false);
      return;
    }

    const dropEl = dropGroupRef.current;
    if (!dropEl) {
      setIsGrabbing(false);
      return;
    }

    anime.remove(dropEl);
    const tl = anime.timeline({
      autoplay: true,
      complete: () => {
        if (candidate) {
          const nextCount = caughtList.length + 1;
          setPlushies((prev) =>
            prev.map((p) => (p.id === candidate.id ? { ...p, caught: true } : p))
          );
          setGrabbedId(null);
          playMusicBoxNote(nextCount + 1);
          setStatus(`¡Atrapaste ${candidate.label}!`);
          triggerParticleBurst({
            originEl: dropEl,
            count: 14,
            reducedMotion,
            variant: 'pixel',
          });
          if (nextCount >= targetPrizes) {
            finishClaw();
          }
        } else {
          setStatus('¡Casi! Alinéala con un peluche');
        }
        setIsGrabbing(false);
      },
    });

    tl.add({
      targets: dropEl,
      translateY: [0, 108],
      duration: 500,
      easing: 'easeInOutQuad',
      complete: () => {
        if (candidate) {
          setGrabbedId(candidate.id);
        } else {
          playGentleNudge();
        }
      },
    }).add({
      targets: dropEl,
      translateY: [108, 0],
      duration: 560,
      delay: 140,
      easing: candidate ? 'easeOutBack' : 'easeOutQuad',
    });
  };

  const handleVitrinePointer = (clientX: number) => {
    const vitrine = vitrineRef.current;
    if (!vitrine) return;
    const rect = vitrine.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    moveClaw(pct);
  };

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-xs font-bold text-ink-primary truncate">{status}</span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          Premios: {caughtList.length} / {targetPrizes}
        </span>
      </div>

      {/* Vitrina Arcade Pastel */}
      <div
        ref={vitrineRef}
        onPointerDown={(e) => handleVitrinePointer(e.clientX)}
        onPointerMove={(e) => {
          if (e.buttons > 0 || e.pointerType === 'touch') {
            handleVitrinePointer(e.clientX);
          }
        }}
        style={{ touchAction: 'none' }}
        className="pixel-stage relative w-full h-52 sm:h-56 rounded-[16px] overflow-hidden select-none"
      >
        {/* Riel superior */}
        <div
          className="absolute inset-x-0 top-3 h-2.5 bg-white border-y border-[rgba(59,46,56,0.22)]"
          aria-hidden="true"
        />

        {/* Línea guía vertical punteada */}
        <div
          style={{
            left: `${clawX}%`,
            borderColor: alignedPlushie ? accentColor : 'rgba(110,91,104,0.25)',
          }}
          className="absolute top-6 bottom-12 border-l-2 border-dashed -translate-x-1/2 pointer-events-none transition-colors"
          aria-hidden="true"
        />

        {/* Carro de la garra */}
        <div
          style={{ left: `${clawX}%`, transform: 'translateX(-50%)' }}
          className="absolute top-1.5 w-12 flex flex-col items-center pointer-events-none transition-[left] duration-75"
        >
          <div className="w-8 h-4 rounded-[4px] bg-white border-2 border-[#3B2E38] shadow-soft" />
          <div ref={dropGroupRef} className="relative flex flex-col items-center">
            {/* Cable extensible */}
            <div className="w-0.5 h-4 bg-[#3B2E38]" />
            {/* Pinza SVG */}
            <svg width="38" height="24" viewBox="0 0 38 24" fill="none" aria-hidden="true">
              <circle cx="19" cy="4" r="3" fill={accentColor} stroke="#3B2E38" strokeWidth="1.6" />
              <path
                d={grabbedId !== null ? 'M16 6 L11 13 L15 21' : 'M16 6 L8 13 L12 20'}
                stroke="#3B2E38"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={grabbedId !== null ? 'M22 6 L27 13 L23 21' : 'M22 6 L30 13 L26 20'}
                stroke="#3B2E38"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Peluche sujetado durante el ascenso */}
            {grabbedId !== null && (
              <div className="-mt-2 rounded-[10px] bg-white border border-[var(--border-subtle)] p-1 shadow-soft">
                <PixelSprite
                  kind={INITIAL_PLUSHIES[grabbedId].kind}
                  size={28}
                  accentColor={accentColor}
                />
              </div>
            )}
          </div>
        </div>

        {/* Peluches en la base */}
        {plushies.map((plush) => {
          if (plush.caught || grabbedId === plush.id) return null;
          const isTargeted = alignedPlushie?.id === plush.id && !isGrabbing;
          return (
            <button
              key={plush.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                moveClaw(plush.x);
              }}
              style={{
                left: `${plush.x}%`,
                transform: isTargeted ? 'translate(-50%, -4px) scale(1.06)' : 'translate(-50%, 0)',
                backgroundColor: plush.bg,
                borderColor: isTargeted ? accentColor : 'rgba(59,46,56,0.24)',
              }}
              className="pixel-btn absolute bottom-3 w-[48px] h-[48px] rounded-[14px] flex items-center justify-center transition-transform cursor-pointer"
              aria-label={`Alinear sobre ${plush.label}`}
            >
              <PixelSprite kind={plush.kind} size={30} accentColor={accentColor} />
            </button>
          );
        })}

        {/* Estante de premios */}
        <div
          className="absolute inset-x-0 bottom-0 h-2.5 bg-pastel-rose/50 border-t border-[rgba(59,46,56,0.2)]"
          aria-hidden="true"
        />
      </div>

      {/* Controles arcade cómodos para móvil */}
      <div className="flex items-center justify-center gap-2.5 w-full">
        <button
          type="button"
          onClick={() => moveClaw(clawX - 14)}
          disabled={isGrabbing}
          className="pixel-btn min-w-[48px] min-h-[46px] rounded-[14px] bg-white font-pixel text-lg font-bold text-ink-primary cursor-pointer"
          aria-label="Mover garra a la izquierda"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mx-auto" aria-hidden="true">
            <path d="M15 6L9 12L15 18" stroke="#3B2E38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleDropClaw}
          disabled={isGrabbing}
          style={{ backgroundColor: '#F9D8E6', borderColor: accentColor }}
          className="pixel-btn flex-1 min-h-[46px] px-4 rounded-full font-pixel text-sm font-bold text-ink-primary cursor-pointer"
        >
          {isGrabbing ? 'Bajando garra...' : '¡Atrapar peluche!'}
        </button>

        <button
          type="button"
          onClick={() => moveClaw(clawX + 14)}
          disabled={isGrabbing}
          className="pixel-btn min-w-[48px] min-h-[46px] rounded-[14px] bg-white font-pixel text-lg font-bold text-ink-primary cursor-pointer"
          aria-label="Mover garra a la derecha"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mx-auto" aria-hidden="true">
            <path d="M9 6L15 12L9 18" stroke="#3B2E38" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

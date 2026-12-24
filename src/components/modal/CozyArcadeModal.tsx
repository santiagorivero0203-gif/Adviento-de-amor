import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { triggerParticleBurst } from '../../animations/particleBurst';
import { BloomGardenGame } from '../../games/BloomGardenGame';
import { BubblePopGame } from '../../games/BubblePopGame';
import { CatchCharmsGame } from '../../games/CatchCharmsGame';
import { ConstellationGame } from '../../games/ConstellationGame';
import { LoveMeterTapGame } from '../../games/LoveMeterTapGame';
import { MelodyBoxGame } from '../../games/MelodyBoxGame';
import { PastelMemoryGame } from '../../games/PastelMemoryGame';
import { PeekABooGame } from '../../games/PeekABooGame';
import { PixelPaintGame } from '../../games/PixelPaintGame';
import { PixelSprite, type PixelSpriteKind } from '../../games/pixelSprites';
import { PlushieClawGame } from '../../games/PlushieClawGame';
import { RhythmTapGame } from '../../games/RhythmTapGame';
import { SlidingTileGame } from '../../games/SlidingTileGame';
import { SweetOrderGame } from '../../games/SweetOrderGame';
import { SweetStackGame } from '../../games/SweetStackGame';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playCozyVictory, playSoftTap } from '../../utils/cozyAudio';

type ArcadeGameId =
  | 'sweetstack'
  | 'claw'
  | 'pixelpaint'
  | 'melody'
  | 'rhythm'
  | 'pop'
  | 'peekaboo'
  | 'bloom'
  | 'order'
  | 'slidepuzzle'
  | 'memory'
  | 'catch'
  | 'constellation'
  | 'lovemeter';

interface ArcadeEntry {
  id: ArcadeGameId;
  title: string;
  subtitle: string;
  kind: PixelSpriteKind;
  bg: string;
  accent: string;
}

const ARCADE_GAMES: ArcadeEntry[] = [
  {
    id: 'sweetstack',
    title: 'Copa de Helado',
    subtitle: 'Apila 5 sabores y esquiva el café',
    kind: 'pixel-icecream',
    bg: '#FFF4EC',
    accent: '#C47A53',
  },
  {
    id: 'claw',
    title: 'Garra Pastel',
    subtitle: 'Atrapa peluches pixelados',
    kind: 'pixel-controller',
    bg: '#F5F1FD',
    accent: '#7D69AC',
  },
  {
    id: 'rhythm',
    title: 'Ritmo Pastel',
    subtitle: 'Toca las notas en su banda',
    kind: 'pixel-cassette',
    bg: '#FDF1F6',
    accent: '#C86D88',
  },
  {
    id: 'pop',
    title: 'Burbujas de Amor',
    subtitle: 'Explota burbujitas flotantes',
    kind: 'pixel-star',
    bg: '#EFFBF6',
    accent: '#4A8B74',
  },
  {
    id: 'peekaboo',
    title: 'Gatitos y Perritos',
    subtitle: 'Mima a los peluditos',
    kind: 'pixel-cat',
    bg: '#FDF1F6',
    accent: '#C86D88',
  },
  {
    id: 'bloom',
    title: 'Jardín Secreto',
    subtitle: 'Haz florecer 6 macetitas',
    kind: 'pixel-sprout',
    bg: '#EFFBF6',
    accent: '#4A8B74',
  },
  {
    id: 'order',
    title: 'Bandeja de Antojos',
    subtitle: 'Sirve los pedidos en orden',
    kind: 'pixel-gift',
    bg: '#FFF4EC',
    accent: '#C47A53',
  },
  {
    id: 'slidepuzzle',
    title: 'Rompecabezas 3x3',
    subtitle: 'Ordena las fichas del 1 al 8',
    kind: 'pixel-puzzle',
    bg: '#F5F1FD',
    accent: '#7D69AC',
  },
  {
    id: 'pixelpaint',
    title: 'Lienzo Pixel',
    subtitle: 'Pinta una flor por números',
    kind: 'pixel-palette',
    bg: '#FFFBE9',
    accent: '#A68436',
  },
  {
    id: 'melody',
    title: 'Caja Musical',
    subtitle: 'Sigue las notas pastel',
    kind: 'pixel-cassette',
    bg: '#F5F1FD',
    accent: '#7D69AC',
  },
  {
    id: 'memory',
    title: 'Memoria Retro',
    subtitle: 'Encuentra los 4 pares',
    kind: 'pixel-camera',
    bg: '#EFFBF6',
    accent: '#4A8B74',
  },
  {
    id: 'catch',
    title: 'Atrapa Amuletos',
    subtitle: 'Llena el buzón de estrellitas',
    kind: 'pixel-envelope',
    bg: '#FFFBE9',
    accent: '#A68436',
  },
  {
    id: 'constellation',
    title: 'Estrellas Pixel',
    subtitle: 'Traza un corazón luminoso',
    kind: 'pixel-moon',
    bg: '#F5F1FD',
    accent: '#7D69AC',
  },
  {
    id: 'lovemeter',
    title: 'Medidor 8-Bit',
    subtitle: 'Carga todo el cariño',
    kind: 'pixel-heart',
    bg: '#FDF1F6',
    accent: '#C86D88',
  },
];

const ARCADE_WINS_KEY = 'advent_arcade_wins_v1';

function loadWins(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const val = Number(window.localStorage.getItem(ARCADE_WINS_KEY));
    return Number.isFinite(val) && val > 0 ? Math.floor(val) : 0;
  } catch {
    return 0;
  }
}

interface CozyArcadeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CozyArcadeModal: React.FC<CozyArcadeModalProps> = ({ isOpen, onClose }) => {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<ArcadeGameId | null>(null);
  const [roundKey, setRoundKey] = useState<number>(1);
  const [wonRound, setWonRound] = useState<boolean>(false);
  const [wins, setWins] = useState<number>(() => loadWins());
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const dialog = dialogRef.current;
    if (dialog) {
      anime.remove(dialog);
      anime({
        targets: dialog,
        opacity: [0, 1],
        scale: reducedMotion ? [1, 1] : [0.95, 1],
        translateY: reducedMotion ? [0, 0] : [18, 0],
        duration: reducedMotion ? 130 : 360,
        easing: 'easeOutExpo',
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (dialog) anime.remove(dialog);
    };
  }, [isOpen, onClose, reducedMotion]);

  const handleWin = useCallback(() => {
    setWonRound(true);
    playCozyVictory();
    triggerParticleBurst({
      originEl: dialogRef.current,
      count: 28,
      reducedMotion,
      variant: 'pixel',
      mode: 'fountain',
    });
    setWins((prev) => {
      const next = prev + 1;
      try {
        window.localStorage.setItem(ARCADE_WINS_KEY, String(next));
      } catch {
        // Silencioso en modo privado.
      }
      return next;
    });
  }, [reducedMotion]);

  if (!isOpen) {
    return null;
  }

  const activeEntry = selectedId ? ARCADE_GAMES.find((g) => g.id === selectedId) ?? null : null;

  const renderActiveGame = () => {
    if (!activeEntry) return null;
    const key = `${activeEntry.id}-${roundKey}`;
    switch (activeEntry.id) {
      case 'sweetstack':
        return (
          <SweetStackGame
            key={key}
            config={{
              type: 'sweetstack',
              targetScoops: 5,
              prompt: 'Atrapa 5 bolas de helado pastel y esquiva el café.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'claw':
        return (
          <PlushieClawGame
            key={key}
            config={{
              type: 'claw',
              targetPrizes: 3,
              prompt: 'Mueve la garra y atrapa 3 peluches pixelados.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'rhythm':
        return (
          <RhythmTapGame
            key={key}
            config={{
              type: 'rhythm',
              targetHits: 8,
              prompt: 'Toca cada carril cuando la nota pastel pase por la banda dorada.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'pop':
        return (
          <BubblePopGame
            key={key}
            config={{
              type: 'pop',
              targetPops: 10,
              prompt: 'Explota 10 burbujitas pastel flotantes antes de que se escapen.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'peekaboo':
        return (
          <PeekABooGame
            key={key}
            config={{
              type: 'peekaboo',
              targetPets: 8,
              prompt: 'Acaricia 8 gatitos y perritos cuando se asomen por los cojines.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'bloom':
        return (
          <BloomGardenGame
            key={key}
            config={{
              type: 'bloom',
              targetBlooms: 6,
              prompt: 'Riega cada macetita hasta llenar el jardín de flores pastel.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'order':
        return (
          <SweetOrderGame
            key={key}
            config={{
              type: 'order',
              rounds: 3,
              prompt: 'Arma 3 bandejas dulces tocando los detalles en el orden del ticket.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'slidepuzzle':
        return (
          <SlidingTileGame
            key={key}
            config={{
              type: 'slidepuzzle',
              prompt: 'Desliza las fichas junto al espacio libre hasta ordenarlas del 1 al 8.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'pixelpaint':
        return (
          <PixelPaintGame
            key={key}
            config={{
              type: 'pixelpaint',
              pattern: 'flower',
              prompt: 'Pinta esta florecita pastel deslizando tu dedo.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'melody':
        return (
          <MelodyBoxGame
            key={key}
            config={{
              type: 'melody',
              rounds: 3,
              prompt: 'Escucha y repite la melodía en la cajita musical.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'memory':
        return (
          <PastelMemoryGame
            key={key}
            config={{
              type: 'memory',
              pairs: 4,
              prompt: 'Encuentra los 4 pares de estampillas pastel.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'catch':
        return (
          <CatchCharmsGame
            key={key}
            config={{
              type: 'catch',
              targetCount: 8,
              charm: 'star',
              prompt: 'Atrapa 8 estrellitas con el buzón o tocándolas.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'constellation':
        return (
          <ConstellationGame
            key={key}
            config={{
              type: 'constellation',
              shape: 'heart',
              prompt: 'Une las estrellas en orden para trazar el corazón.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
      case 'lovemeter':
        return (
          <LoveMeterTapGame
            key={key}
            config={{
              type: 'lovemeter',
              targetTaps: 12,
              prompt: 'Llena el corazón pixelado con 12 toques.',
            }}
            accentColor={activeEntry.accent}
            onComplete={handleWin}
          />
        );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#3B2E38]/32 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Rincón de Jueguitos Cozy"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-[26px] sm:rounded-[28px] bg-white border border-[var(--border-subtle)] shadow-elevated px-4 pt-4 pb-safe sm:p-7 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pastel-lavender/75 font-pixel text-[11px] font-bold text-ink-primary">
                <PixelSprite kind="pixel-controller" size={16} accentColor="#7D69AC" />
                Pocket Arcade · 14 juegos
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-pastel-vanilla/85 font-pixel text-[11px] font-bold text-ink-primary">
                Partidas ganadas: {wins}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink-primary">
              {activeEntry ? activeEntry.title : 'Rincón de Jueguitos'}
            </h2>
            {!activeEntry && (
              <p className="text-xs sm:text-sm text-ink-secondary">
                Juega libremente cuando quieras, sin spoilers de cartas por abrir.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center shrink-0 hover:bg-pastel-rose/40 transition-colors cursor-pointer"
            aria-label="Cerrar Rincón de Jueguitos"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="#3B2E38" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {!activeEntry ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
            {ARCADE_GAMES.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => {
                  playSoftTap();
                  setWonRound(false);
                  setRoundKey((k) => k + 1);
                  setSelectedId(game.id);
                }}
                style={{ backgroundColor: game.bg, borderColor: game.accent }}
                className="pixel-btn min-h-[112px] p-2.5 sm:p-3 rounded-[16px] flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer"
              >
                <PixelSprite kind={game.kind} size={30} accentColor={game.accent} />
                <div className="space-y-0.5">
                  <p className="font-pixel text-xs font-bold text-ink-primary leading-tight">
                    {game.title}
                  </p>
                  <p className="text-[10.5px] text-ink-secondary leading-snug">
                    {game.subtitle}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div
            style={{ backgroundColor: activeEntry.bg }}
            className="rounded-[20px] border-2 border-[rgba(59,46,56,0.18)] p-3.5 sm:p-5 space-y-4"
          >
            {wonRound ? (
              <div className="pixel-stage rounded-[16px] p-6 text-center space-y-3 flex flex-col items-center">
                <PixelSprite kind={activeEntry.kind} size={44} accentColor={activeEntry.accent} />
                <p className="font-pixel text-lg font-bold text-ink-primary">
                  ¡Partida completada!
                </p>
                <p className="text-xs sm:text-sm text-ink-secondary">
                  Llevas {wins} {wins === 1 ? 'victoria' : 'victorias'} en el Rincón de Jueguitos.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap();
                      setWonRound(false);
                      setRoundKey((k) => k + 1);
                    }}
                    style={{ backgroundColor: '#F9D8E6', borderColor: '#C86D88' }}
                    className="pixel-btn min-h-[44px] px-5 rounded-full font-pixel text-xs font-bold text-ink-primary cursor-pointer"
                  >
                    Jugar otra vez
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSoftTap();
                      setWonRound(false);
                      setSelectedId(null);
                    }}
                    className="pixel-btn min-h-[44px] px-4 rounded-full bg-white font-pixel text-xs font-bold text-ink-primary cursor-pointer"
                  >
                    Elegir otro juego
                  </button>
                </div>
              </div>
            ) : (
              renderActiveGame()
            )}

            {!wonRound && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => {
                    playSoftTap();
                    setSelectedId(null);
                  }}
                  className="pixel-btn min-h-[44px] px-4 rounded-full bg-white font-pixel text-xs font-bold text-ink-primary cursor-pointer"
                >
                  Elegir otro juego
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

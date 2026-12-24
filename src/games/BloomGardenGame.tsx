import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playMusicBoxNote, playSoftTap } from '../utils/cozyAudio';

type BloomConfig = SpecificMiniGameConfig<'bloom'>;

interface PlotState {
  id: number;
  stage: 0 | 1 | 2; // 0 = semilla, 1 = brote, 2 = flor abierta
  bg: string;
  accent: string;
}

const INITIAL_PLOTS: PlotState[] = [
  { id: 0, stage: 0, bg: '#FDF1F6', accent: '#C86D88' },
  { id: 1, stage: 0, bg: '#F5F1FD', accent: '#7D69AC' },
  { id: 2, stage: 0, bg: '#FFF4EC', accent: '#C47A53' },
  { id: 3, stage: 0, bg: '#EFFBF6', accent: '#4A8B74' },
  { id: 4, stage: 0, bg: '#FFFBE9', accent: '#A68436' },
  { id: 5, stage: 0, bg: '#FDF1F6', accent: '#C86D88' },
];

const SeedPixelSvg: React.FC<{ accent: string }> = ({ accent }) => (
  <svg width="28" height="28" viewBox="0 0 16 16" shapeRendering="crispEdges" className="pixel-crisp" aria-hidden="true">
    <rect x="6" y="7" width="4" height="1" fill="#3B2E38" />
    <rect x="5" y="8" width="6" height="2" fill={accent} fillOpacity="0.65" />
    <rect x="3" y="10" width="10" height="1" fill="#3B2E38" />
    <rect x="4" y="11" width="8" height="3" fill="#FDE2CF" />
    <rect x="3" y="11" width="1" height="3" fill="#3B2E38" />
    <rect x="12" y="11" width="1" height="3" fill="#3B2E38" />
    <rect x="4" y="14" width="8" height="1" fill="#3B2E38" />
  </svg>
);

export const BloomGardenGame: React.FC<MiniGameProps<BloomConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const targetBlooms = Math.min(Math.max(config.targetBlooms, 4), 6);

  const [plots, setPlots] = useState<PlotState[]>(() => INITIAL_PLOTS.slice(0, targetBlooms));
  const [status, setStatus] = useState<string>('Toca cada maceta dos veces');

  const plotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const completedRef = useRef<boolean>(false);
  const finishTimerRef = useRef<number | null>(null);

  const bloomedCount = plots.filter((p) => p.stage === 2).length;

  const finishGarden = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPlots((prev) => prev.map((p) => ({ ...p, stage: 2 })));
    setStatus('¡Jardín pastel en flor!');
    finishTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 620);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishGarden();
    }
  }, [assistRequested, finishGarden]);

  useEffect(() => {
    return () => {
      if (finishTimerRef.current !== null) window.clearTimeout(finishTimerRef.current);
      plotRefs.current.forEach((btn) => {
        if (btn) anime.remove(btn);
      });
    };
  }, []);

  const handleWaterPlot = (plotId: number) => {
    if (completedRef.current) return;
    const current = plots.find((p) => p.id === plotId);
    if (!current || current.stage >= 2) return;

    const btn = plotRefs.current[plotId];
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        scale: [0.92, 1.1, 1],
        translateY: [0, -6, 0],
        duration: 360,
        easing: 'spring(1, 80, 12, 0)',
      });
    }

    const nextStage = (current.stage + 1) as 1 | 2;
    if (nextStage === 1) {
      playSoftTap();
      setStatus('¡Creció un brote! Un toque más para que florezca');
    } else {
      playMusicBoxNote(bloomedCount + 1);
      setStatus('¡Floreció una flor nueva!');
      triggerParticleBurst({
        originEl: btn,
        count: 10,
        reducedMotion,
        variant: 'pixel',
      });
    }

    setPlots((prev) => {
      const updated = prev.map((p) =>
        p.id === plotId ? { ...p, stage: nextStage } : p
      );
      if (updated.every((p) => p.stage === 2)) {
        finishGarden();
      }
      return updated;
    });
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {status}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          Flores: {bloomedCount} / {plots.length}
        </span>
      </div>

      {/* Cantero de macetitas pastel */}
      <div className="pixel-stage grid grid-cols-3 gap-2.5 w-full p-3 rounded-[16px]">
        {plots.map((plot) => {
          const isBloomed = plot.stage === 2;
          const stageLabel =
            plot.stage === 0 ? 'Regar' : plot.stage === 1 ? 'Casi lista' : '¡Flor!';

          return (
            <button
              key={plot.id}
              ref={(el) => {
                plotRefs.current[plot.id] = el;
              }}
              type="button"
              onClick={() => handleWaterPlot(plot.id)}
              style={{
                backgroundColor: isBloomed ? plot.bg : '#FFFFFF',
                borderColor: isBloomed ? plot.accent : 'rgba(59,46,56,0.22)',
              }}
              className="pixel-btn min-h-[82px] rounded-[15px] p-2 flex flex-col items-center justify-center gap-1 cursor-pointer"
              aria-label={`Maceta ${plot.id + 1}: ${stageLabel}`}
            >
              {plot.stage === 0 ? (
                <SeedPixelSvg accent={plot.accent} />
              ) : plot.stage === 1 ? (
                <PixelSprite kind="pixel-sprout" size={30} accentColor={plot.accent} />
              ) : (
                <PixelSprite kind="pixel-flower" size={32} accentColor={plot.accent} />
              )}
              <span className="font-pixel text-[10.5px] font-bold text-ink-primary leading-none">
                {stageLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

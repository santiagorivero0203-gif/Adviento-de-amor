import React, { useCallback, useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { CALENDAR_CONFIG } from '../data/adventContent';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';

type FinaleConfig = SpecificMiniGameConfig<'finale'>;

const KEEPSAKE_RELICS: Array<{
  id: number;
  label: string;
  kind: PixelSpriteKind;
  x: number;
  y: number;
  bg: string;
}> = [
  { id: 0, label: 'Dulces juntos', kind: 'pixel-mug', x: 58, y: 42, bg: '#FDE2CF' },
  { id: 1, label: 'Cinta musical', kind: 'pixel-cassette', x: 242, y: 42, bg: '#E5DCFA' },
  { id: 2, label: 'Vale especial', kind: 'pixel-ticket', x: 58, y: 152, bg: '#FDF2C8' },
  { id: 3, label: 'Sobre 24', kind: 'pixel-envelope', x: 242, y: 152, bg: '#F9D8E6' },
];

function downloadKeepsakeCard(badgeTitle: string): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, '#FFFDF9');
  grad.addColorStop(0.5, '#FFF8F2');
  grad.addColorStop(1, '#FDF1F6');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.strokeStyle = '#E9B9CE';
  ctx.lineWidth = 6;
  ctx.strokeRect(64, 64, 952, 1222);

  ctx.strokeStyle = 'rgba(110, 91, 104, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(86, 86, 908, 1178);

  // Emblema corazón pixel-art nítido en el centro superior
  const px = 16;
  const ox = 540 - 4 * px;
  const oy = 210;
  const heartGrid = [
    [0, 1, 1, 0, 0, 1, 1, 0],
    [1, 2, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 1, 0, 0, 0],
  ];
  ctx.imageSmoothingEnabled = false;
  heartGrid.forEach((row, ry) => {
    row.forEach((cell, rx) => {
      if (cell === 0) return;
      ctx.fillStyle = cell === 2 ? '#FFFFFF' : '#C86D88';
      ctx.fillRect(ox + rx * px, oy + ry * px, px, px);
    });
  });

  ctx.fillStyle = '#6E5B68';
  ctx.font = '600 28px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`24 DE DICIEMBRE · ${CALENDAR_CONFIG.year}`, 540, 410);

  ctx.fillStyle = '#3B2E38';
  ctx.font = '600 60px "Fraunces", Georgia, serif';
  ctx.fillText(badgeTitle, 540, 515);

  ctx.fillStyle = '#6E5B68';
  ctx.font = '400 34px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Para ${CALENDAR_CONFIG.recipientName},`, 540, 645);
  ctx.fillText('veinticuatro sobres después, sigues siendo', 540, 710);
  ctx.fillText('mi historia favorita de todo el año.', 540, 770);

  ctx.fillStyle = '#3B2E38';
  ctx.font = 'italic 42px "Fraunces", Georgia, serif';
  ctx.fillText(`— ${CALENDAR_CONFIG.senderName}`, 540, 990);

  ctx.fillStyle = '#6E5B68';
  ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Calendario de Adviento · Edición Recuerdo', 540, 1175);

  const link = document.createElement('a');
  link.download = `recuerdo-adviento-dia-24-${CALENDAR_CONFIG.year}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const FinaleKeepsakeGame: React.FC<MiniGameProps<FinaleConfig>> = ({
  config,
  accentColor,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const [activated, setActivated] = useState<number[]>([]);
  const [unlockedKeepsake, setUnlockedKeepsake] = useState<boolean>(false);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);

  const revealFinale = useCallback(() => {
    setActivated([0, 1, 2, 3]);
    setUnlockedKeepsake(true);
    if (badgeRef.current && !reducedMotion) {
      anime.remove(badgeRef.current);
      anime({
        targets: badgeRef.current,
        scale: [0.92, 1],
        opacity: [0, 1],
        easing: 'spring(1, 80, 12, 0)',
      });
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (assistRequested && !unlockedKeepsake) {
      revealFinale();
    }
  }, [assistRequested, revealFinale, unlockedKeepsake]);

  useEffect(() => {
    const badge = badgeRef.current;
    return () => {
      if (badge) anime.remove(badge);
      lineRefs.current.forEach((line) => {
        if (line) anime.remove(line);
      });
    };
  }, []);

  const handleActivateNode = (id: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (activated.includes(id)) return;
    const next = [...activated, id];
    setActivated(next);

    triggerParticleBurst({
      originEl: e.currentTarget,
      count: 10,
      reducedMotion,
      variant: 'pixel',
    });

    window.requestAnimationFrame(() => {
      const line = lineRefs.current[id];
      if (line && !reducedMotion) {
        anime.remove(line);
        anime({
          targets: line,
          strokeDashoffset: [anime.setDashoffset, 0],
          duration: 440,
          easing: 'easeOutExpo',
        });
      }
    });

    if (next.length === KEEPSAKE_RELICS.length) {
      window.setTimeout(() => {
        revealFinale();
      }, 300);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-md mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="pixel-stage relative w-full h-48 rounded-[16px] overflow-hidden">
        {/* Líneas hacia el cofre central */}
        <svg viewBox="0 0 300 194" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
          {KEEPSAKE_RELICS.map((node) => {
            const isLit = activated.includes(node.id);
            return (
              <g key={`line-${node.id}`}>
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={150}
                  y2={97}
                  stroke="rgba(110, 91, 104, 0.18)"
                  strokeDasharray="4 4"
                  strokeWidth="2"
                />
                {isLit && (
                  <line
                    ref={(el) => {
                      lineRefs.current[node.id] = el;
                    }}
                    x1={node.x}
                    y1={node.y}
                    x2={150}
                    y2={97}
                    stroke={accentColor}
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Cofre central del Día 24 */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-[14px] bg-white border-2 border-[rgba(59,46,56,0.28)] shadow-soft flex flex-col items-center justify-center">
          <PixelSprite
            kind={unlockedKeepsake ? 'pixel-heart' : 'pixel-chest'}
            size={30}
            accentColor={accentColor}
          />
          <span className="font-pixel text-[10px] font-bold text-ink-primary leading-none mt-0.5">
            DÍA 24
          </span>
        </div>

        {/* 4 reliquias pixel interactivas */}
        {KEEPSAKE_RELICS.map((node) => {
          const isLit = activated.includes(node.id);
          return (
            <button
              key={node.id}
              type="button"
              onClick={(e) => handleActivateNode(node.id, e)}
              style={{
                left: `${(node.x / 300) * 100}%`,
                top: `${(node.y / 194) * 100}%`,
                transform: 'translate(-50%, -50%)',
                backgroundColor: isLit ? node.bg : '#FFFFFF',
                borderColor: isLit ? accentColor : undefined,
              }}
              className="pixel-btn absolute min-w-[74px] min-h-[48px] px-2 py-1 rounded-[12px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
              aria-label={`Encender recuerdo: ${node.label}`}
            >
              <PixelSprite kind={node.kind} size={24} accentColor={accentColor} />
              <span className="font-pixel text-[10px] font-bold text-ink-primary leading-none">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {!unlockedKeepsake ? (
        <p className="font-pixel text-xs font-bold text-ink-secondary">
          Reliquias encendidas: {activated.length} / {KEEPSAKE_RELICS.length}
        </p>
      ) : (
        <div
          ref={badgeRef}
          className="w-full rounded-[16px] bg-white border-2 border-[rgba(59,46,56,0.2)] p-3.5 text-center flex flex-col items-center gap-2.5"
        >
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-wider font-bold text-ink-secondary">
              Insignia final desbloqueada
            </p>
            <p className="font-serif text-base sm:text-lg font-bold text-ink-primary">
              {config.finalBadgeTitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => downloadKeepsakeCard(config.finalBadgeTitle)}
              className="pixel-btn min-h-[44px] px-4 py-2 rounded-full bg-paper font-pixel text-xs font-bold text-ink-primary cursor-pointer"
            >
              Guardar recuerdo PNG
            </button>
            <button
              type="button"
              onClick={onComplete}
              style={{ backgroundColor: '#F9D8E6', borderColor: accentColor }}
              className="pixel-btn min-h-[44px] px-5 py-2 rounded-full font-pixel text-xs font-bold text-ink-primary cursor-pointer"
            >
              Abrir la Gran Carta 24
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import { triggerParticleBurst } from '../../animations/particleBurst';
import { animateSceneReplayBounce, animateSvgScene } from '../../animations/svgScenes';
import { CALENDAR_CONFIG } from '../../data/adventContent';
import { THEME_PALETTE } from '../../data/themePalette';
import {
  getDayLetterObjects,
  InteractivePixelProp,
  type LetterObjectProp,
} from '../../games/pixelSprites';
import { playSoftTap } from '../../utils/cozyAudio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay, SvgSceneType } from '../../types/advent';
import { LetterPhotoCard } from './LetterPhotoCard';
import { RomanticCoupon } from './RomanticCoupon';

interface LetterPaperProps {
  day: AdventDay;
  isCouponRedeemed: (code: string) => boolean;
  onToggleCoupon: (code: string) => void;
  onReplayMiniGame: () => void;
  onViewEnvelope: () => void;
  onClose: () => void;
}

function SceneIllustration({
  sceneType,
  accentColor,
  fillPastel,
  svgRef,
}: {
  sceneType: SvgSceneType;
  accentColor: string;
  fillPastel: string;
  svgRef: React.RefObject<SVGSVGElement>;
}) {
  switch (sceneType) {
    case 'drawing-heart':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <path
            className="svg-draw-path svg-pulse-item"
            d="M60 80C60 80 22 55 22 33C22 21.5 31 13 42.5 13C49.5 13 55.6 16.4 60 22.5C64.4 16.4 70.5 13 77.5 13C89 13 98 21.5 98 33C98 55 60 80 60 80Z"
            fill={fillPastel}
            fillOpacity="0.65"
            stroke={accentColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="svg-draw-path"
            d="M60 68C60 68 33 50.5 33 34.5C33 27.5 38.6 22 45.5 22C50.6 22 55.8 25.2 60 30.8C64.2 25.2 69.4 22 74.5 22C81.4 22 87 27.5 87 34.5C87 50.5 60 68 60 68Z"
            fill="none"
            stroke="#3B2E38"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'steaming-mug':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <path
            className="svg-float-item"
            d="M42 26C39 21 44 16 41 11"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="svg-float-item"
            d="M58 24C55 18 61 13 57 8"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="svg-float-item"
            d="M74 26C71 21 76 16 73 11"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            className="svg-draw-path"
            d="M32 36H82V61C82 72 73 80 62 80H52C41 80 32 72 32 61V36Z"
            fill={fillPastel}
            stroke="#3B2E38"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            className="svg-draw-path"
            d="M82 43H89C94 43 98 47 98 52C98 57 94 61 89 61H82"
            fill="none"
            stroke="#3B2E38"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line
            className="svg-draw-path"
            x1="26"
            y1="82"
            x2="88"
            y2="82"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'floating-stars':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <path
            className="svg-draw-path svg-float-item"
            d="M60 14L65.5 31L83 33.2L69.8 44.8L73.5 62L60 53L46.5 62L50.2 44.8L37 33.2L54.5 31L60 14Z"
            fill={fillPastel}
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            className="svg-draw-path svg-float-item"
            d="M27 48L29.8 55.2L37 58L29.8 60.8L27 68L24.2 60.8L17 58L24.2 55.2L27 48Z"
            fill="#FDF2C8"
            stroke="#3B2E38"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            className="svg-draw-path svg-float-item"
            d="M93 48L95.8 55.2L103 58L95.8 60.8L93 68L90.2 60.8L83 58L90.2 55.2L93 48Z"
            fill="#E5DCFA"
            stroke="#3B2E38"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'bouncing-gift':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <g className="svg-pulse-item" style={{ transformOrigin: '60px 58px' }}>
            <rect
              className="svg-draw-path"
              x="30"
              y="38"
              width="60"
              height="42"
              rx="8"
              fill={fillPastel}
              stroke="#3B2E38"
              strokeWidth="2.2"
            />
            <rect
              className="svg-draw-path"
              x="25"
              y="30"
              width="70"
              height="13"
              rx="5"
              fill="#FFFFFF"
              stroke="#3B2E38"
              strokeWidth="2.2"
            />
            <line
              className="svg-draw-path"
              x1="60"
              y1="30"
              x2="60"
              y2="80"
              stroke={accentColor}
              strokeWidth="3"
            />
            <path
              className="svg-draw-path"
              d="M60 30C52 17 38 19 41 28C43 31 53 30 60 30ZM60 30C68 17 82 19 79 28C77 31 67 30 60 30Z"
              fill={fillPastel}
              stroke={accentColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );
    case 'spinning-snowflake':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <g className="svg-spin-item" style={{ transformOrigin: '60px 48px' }}>
            <line className="svg-draw-path" x1="60" y1="14" x2="60" y2="82" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
            <line className="svg-draw-path" x1="26" y1="48" x2="94" y2="48" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
            <line className="svg-draw-path" x1="36" y1="24" x2="84" y2="72" stroke="#3B2E38" strokeWidth="1.8" strokeLinecap="round" />
            <line className="svg-draw-path" x1="84" y1="24" x2="36" y2="72" stroke="#3B2E38" strokeWidth="1.8" strokeLinecap="round" />
            <circle className="svg-draw-path" cx="60" cy="48" r="8" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
          </g>
        </svg>
      );
    case 'orbiting-hearts':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <circle
            className="svg-draw-path"
            cx="60"
            cy="48"
            r="28"
            fill="none"
            stroke="rgba(110, 91, 104, 0.25)"
            strokeDasharray="4 5"
            strokeWidth="1.6"
          />
          <circle cx="60" cy="48" r="10" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
          <g className="svg-spin-item" style={{ transformOrigin: '60px 48px' }}>
            <path
              d="M60 25C60 25 53 20.5 53 16.5C53 14.5 54.6 13 56.5 13C57.8 13 59 13.7 60 14.8C61 13.7 62.2 13 63.5 13C65.4 13 67 14.5 67 16.5C67 20.5 60 25 60 25Z"
              fill={accentColor}
            />
            <path
              d="M60 85C60 85 53 80.5 53 76.5C53 74.5 54.6 73 56.5 73C57.8 73 59 73.7 60 74.8C61 73.7 62.2 73 63.5 73C65.4 73 67 74.5 67 76.5C67 80.5 60 85 60 85Z"
              fill="#3B2E38"
            />
          </g>
        </svg>
      );
    case 'blooming-flower':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <circle className="svg-float-item" cx="60" cy="24" r="12" fill="#F9D8E6" stroke={accentColor} strokeWidth="1.8" />
          <circle className="svg-float-item" cx="82" cy="40" r="12" fill="#E5DCFA" stroke={accentColor} strokeWidth="1.8" />
          <circle className="svg-float-item" cx="74" cy="65" r="12" fill="#FDE2CF" stroke={accentColor} strokeWidth="1.8" />
          <circle className="svg-float-item" cx="46" cy="65" r="12" fill="#D7F2E8" stroke={accentColor} strokeWidth="1.8" />
          <circle className="svg-float-item" cx="38" cy="40" r="12" fill="#FDF2C8" stroke={accentColor} strokeWidth="1.8" />
          <circle className="svg-draw-path" cx="60" cy="48" r="10" fill="#FFFFFF" stroke="#3B2E38" strokeWidth="2" />
        </svg>
      );
    case 'music-notes':
      return (
        <svg ref={svgRef} viewBox="0 0 120 96" className="w-28 h-24 mx-auto" aria-hidden="true">
          <path
            className="svg-draw-path"
            d="M20 68C42 58 78 76 100 62"
            fill="none"
            stroke="rgba(110, 91, 104, 0.35)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <g className="svg-float-item">
            <path className="svg-draw-path" d="M44 56V26L68 21V51" fill="none" stroke="#3B2E38" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="38.5" cy="57" rx="6.5" ry="5" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
            <ellipse cx="62.5" cy="52" rx="6.5" ry="5" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
          </g>
          <g className="svg-float-item">
            <path className="svg-draw-path" d="M84 48V24L96 27" fill="none" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="79" cy="49" rx="5.5" ry="4.2" fill="#FDF2C8" stroke="#3B2E38" strokeWidth="1.8" />
          </g>
        </svg>
      );
  }
}

export const LetterPaper: React.FC<LetterPaperProps> = ({
  day,
  isCouponRedeemed,
  onToggleCoupon,
  onReplayMiniGame,
  onViewEnvelope,
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[day.theme];
  const paperRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const vinylRef = useRef<SVGSVGElement | null>(null);
  const eqBarRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const quoteRef = useRef<HTMLQuoteElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const songRef = useRef<HTMLDivElement | null>(null);
  const couponRef = useRef<HTMLDivElement | null>(null);

  const dayObjects = useMemo(() => getDayLetterObjects(day), [day]);
  const [selectedProp, setSelectedProp] = useState<LetterObjectProp | null>(null);

  useEffect(() => {
    setSelectedProp(null);
    const paper = paperRef.current;
    const staggerBlocks = paper
      ? Array.from(paper.querySelectorAll<HTMLElement>('.letter-stagger-block'))
      : [];

    if (paper) {
      anime.remove(paper);
      anime({
        targets: paper,
        opacity: [0, 1],
        translateY: reducedMotion ? [0, 0] : [18, 0],
        duration: reducedMotion ? 130 : 520,
        easing: 'easeOutExpo',
      });
    }

    if (staggerBlocks.length > 0 && !reducedMotion) {
      anime.remove(staggerBlocks);
      anime({
        targets: staggerBlocks,
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 500,
        delay: anime.stagger(65, { start: 120 }),
        easing: 'easeOutExpo',
      });
    }

    const cleanupScene = animateSvgScene(day.svgScene, svgRef.current, reducedMotion);

    const runningLoops: anime.AnimeInstance[] = [];
    if (day.letter.song && !reducedMotion) {
      if (vinylRef.current) {
        anime.remove(vinylRef.current);
        runningLoops.push(
          anime({
            targets: vinylRef.current,
            rotate: [0, 360],
            duration: 9000,
            loop: true,
            easing: 'linear',
          })
        );
      }
      const validBars = eqBarRefs.current.filter((b): b is HTMLSpanElement => b !== null);
      if (validBars.length > 0) {
        anime.remove(validBars);
        runningLoops.push(
          anime({
            targets: validBars,
            scaleY: [0.35, 1, 0.45],
            duration: 820,
            delay: anime.stagger(180),
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine',
          })
        );
      }
    }

    return () => {
      runningLoops.forEach((inst) => inst.pause());
      if (paper) anime.remove(paper);
      if (staggerBlocks.length > 0) anime.remove(staggerBlocks);
      if (vinylRef.current) anime.remove(vinylRef.current);
      eqBarRefs.current.forEach((b) => {
        if (b) anime.remove(b);
      });
      if (quoteRef.current) anime.remove(quoteRef.current);
      if (photoRef.current) anime.remove(photoRef.current);
      if (songRef.current) anime.remove(songRef.current);
      if (couponRef.current) anime.remove(couponRef.current);
      cleanupScene();
    };
  }, [day.day, day.svgScene, day.letter.song, reducedMotion]);

  const handleIllustrationTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSoftTap();
    animateSceneReplayBounce(svgRef.current, reducedMotion);
    triggerParticleBurst({
      originEl: e.currentTarget,
      count: 10,
      reducedMotion,
    });
  };

  const handleInspectProp = (prop: LetterObjectProp) => {
    setSelectedProp(prop);
    const sectionMap = {
      quote: quoteRef.current,
      photo: photoRef.current,
      song: songRef.current,
      coupon: couponRef.current,
    } as const;

    const targetEl = prop.targetSection ? sectionMap[prop.targetSection] : null;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
      if (!reducedMotion) {
        anime.remove(targetEl);
        anime({
          targets: targetEl,
          scale: [1, 1.025, 1],
          duration: 480,
          easing: 'spring(1, 80, 12, 0)',
        });
      }
    }
  };

  return (
    <article
      ref={paperRef}
      className="paper-texture relative rounded-[22px] sm:rounded-[24px] border border-[var(--border-subtle)] p-4 sm:p-8 shadow-soft space-y-5 sm:space-y-6"
    >
      {/* Cabecera editorial + ilustración SVG interactiva */}
      <div className="letter-stagger-block text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <span
            style={{ backgroundColor: palette.badgeBg, color: palette.badgeText }}
            className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold"
          >
            {day.dateLabel} · Día {day.day}
          </span>
        </div>

        <button
          type="button"
          onClick={handleIllustrationTap}
          className="inline-flex items-center justify-center rounded-[20px] p-1.5 hover:bg-white/60 transition-colors cursor-pointer"
          aria-label="Tocar ilustración para animar"
          title="Tócame"
        >
          <SceneIllustration
            sceneType={day.svgScene}
            accentColor={palette.sealAccent}
            fillPastel={palette.bg}
            svgRef={svgRef}
          />
        </button>

        <h2 className="font-serif type-letter-title font-semibold text-ink-primary">
          {day.letter.title}
        </h2>
      </div>

      {/* Bandeja de objetos pixel-art interactivos de esta carta */}
      <section
        aria-label="Objetos interactivos de la carta"
        style={{ backgroundColor: palette.bgSoft, borderColor: palette.border }}
        className="letter-stagger-block rounded-[18px] border p-3 sm:p-4 space-y-2.5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-pixel text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
            Objetos de esta carta · Tócalos
          </span>
          {selectedProp?.targetSection && (
            <span className="font-pixel text-[11px] font-bold text-ink-primary">
              Ver abajo ↓
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {dayObjects.map((prop) => (
            <InteractivePixelProp
              key={prop.id}
              prop={prop}
              accentColor={palette.sealAccent}
              isSelected={selectedProp?.id === prop.id}
              onInspect={handleInspectProp}
            />
          ))}
        </div>

        {selectedProp && (
          <p className="text-xs sm:text-[13px] font-medium text-ink-primary bg-white/95 border border-[var(--border-subtle)] rounded-[12px] px-3 py-2 text-center">
            <strong className="font-pixel mr-1.5">{selectedProp.label}:</strong>
            {selectedProp.reactionText}
          </p>
        )}
      </section>

      {/* Cuerpo de la carta */}
      <div className="space-y-4 type-letter-body text-ink-primary">
        <p className="letter-stagger-block font-serif italic text-ink-secondary">
          {day.letter.greeting}
        </p>

        {day.letter.paragraphs.map((paragraph, idx) => (
          <p key={idx} className="letter-stagger-block text-ink-primary">
            {paragraph}
          </p>
        ))}

        {day.letter.highlightQuote && (
          <blockquote
            ref={quoteRef}
            style={{
              backgroundColor: palette.bgSoft,
              borderLeftColor: palette.sealAccent,
            }}
            className="letter-stagger-block rounded-r-[16px] border-l-4 px-4 py-3.5 font-serif italic text-ink-primary text-base"
          >
            “{day.letter.highlightQuote}”
          </blockquote>
        )}
      </div>

      {/* Recuerdo fotográfico estilo Polaroid (sin textos sobre la foto) */}
      {day.letter.photos && day.letter.photos.length > 0 && (
        <div ref={photoRef} className="letter-stagger-block">
          <LetterPhotoCard photos={day.letter.photos} theme={day.theme} />
        </div>
      )}

      {/* Canción dedicada con vinilo pastel giratorio */}
      {day.letter.song && (
        <div
          ref={songRef}
          style={{ backgroundColor: '#FFFFFF', borderColor: palette.border }}
          className="letter-stagger-block rounded-[20px] border p-4 sm:p-5 flex items-center gap-4 shadow-soft"
        >
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center" aria-hidden="true">
            <svg ref={vinylRef} width="64" height="64" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="30" fill="#3B2E38" fillOpacity="0.9" />
              <circle cx="32" cy="32" r="24" stroke="#FFFDF9" strokeOpacity="0.16" strokeWidth="1.2" />
              <circle cx="32" cy="32" r="19" stroke="#FFFDF9" strokeOpacity="0.12" strokeWidth="1.2" />
              <circle cx="32" cy="32" r="13" fill={palette.bg} stroke={palette.sealAccent} strokeWidth="2" />
              <path
                d="M27 32C27 29.2 29.2 27 32 27"
                stroke="#FFFFFF"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="32" cy="32" r="3.5" fill="#FFFDF9" stroke="#3B2E38" strokeWidth="1.4" />
            </svg>
          </div>
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-secondary">
                Canción dedicada de hoy
              </p>
              <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                {[0, 1, 2, 3].map((barIdx) => (
                  <span
                    key={barIdx}
                    ref={(el) => {
                      eqBarRefs.current[barIdx] = el;
                    }}
                    style={{
                      backgroundColor: palette.sealAccent,
                      transformOrigin: 'center bottom',
                    }}
                    className="w-1 h-full rounded-full opacity-75"
                  />
                ))}
              </div>
            </div>
            <p className="font-serif text-base font-bold text-ink-primary">
              {day.letter.song.title} —{' '}
              <span className="font-sans font-semibold text-sm text-ink-secondary">
                {day.letter.song.artist}
              </span>
            </p>
            <p className="text-xs sm:text-sm text-ink-secondary">{day.letter.song.note}</p>
            {day.letter.song.url && (
              <a
                href={day.letter.song.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-bold underline underline-offset-4 text-ink-primary pt-1"
              >
                Escuchar canción
              </a>
            )}
          </div>
        </div>
      )}

      {/* Vale canjeable opcional */}
      {day.letter.coupon && (
        <div ref={couponRef} className="letter-stagger-block">
          <RomanticCoupon
            coupon={day.letter.coupon}
            theme={day.theme}
            isRedeemed={isCouponRedeemed(day.letter.coupon.code)}
            onToggleRedeem={onToggleCoupon}
          />
        </div>
      )}

      {/* Posdata y firma */}
      <div className="letter-stagger-block pt-2 border-t border-[var(--border-subtle)] space-y-2">
        {day.letter.postscript && (
          <p className="text-sm text-ink-secondary italic">{day.letter.postscript}</p>
        )}
        <div className="pt-1">
          <p className="font-serif italic text-base text-ink-primary">{day.letter.signature}</p>
          <p className="text-xs font-semibold text-ink-secondary mt-0.5">
            {CALENDAR_CONFIG.senderName}
          </p>
        </div>
      </div>

      {/* Acciones inferiores */}
      <div className="letter-stagger-block flex flex-wrap items-center justify-between gap-2.5 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onReplayMiniGame}
            className="min-h-[44px] px-4 py-2 rounded-full bg-white border border-[var(--border-subtle)] text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:bg-paper cursor-pointer"
          >
            Volver a jugar el detalle de hoy
          </button>
          <button
            type="button"
            onClick={onViewEnvelope}
            className="min-h-[44px] px-4 py-2 rounded-full bg-white border border-[var(--border-subtle)] text-xs font-semibold text-ink-secondary hover:text-ink-primary hover:bg-paper cursor-pointer"
          >
            Ver sobre
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{ backgroundColor: palette.bg, borderColor: palette.border }}
          className="min-h-[44px] px-5 py-2 rounded-full border text-xs font-bold text-ink-primary shadow-soft hover:brightness-95 cursor-pointer"
        >
          Volver al calendario
        </button>
      </div>
    </article>
  );
};

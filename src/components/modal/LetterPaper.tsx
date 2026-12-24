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
import { playMusicBoxNote } from '../../utils/cozyAudio';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay } from '../../types/advent';
import { LetterPhotoCard } from './LetterPhotoCard';
import { LetterScene3D } from './LetterScene3D';
import { RomanticCoupon } from './RomanticCoupon';

interface LetterPaperProps {
  day: AdventDay;
  isCouponRedeemed: (code: string) => boolean;
  onToggleCoupon: (code: string) => void;
  onReplayMiniGame: () => void;
  onViewEnvelope: () => void;
  onClose: () => void;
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
  const sceneContainerRef = useRef<HTMLDivElement | null>(null);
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

    const cleanupScene = animateSvgScene(day.svgScene, sceneContainerRef.current, reducedMotion);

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
    playMusicBoxNote(day.day % 8);
    const body3d = sceneContainerRef.current?.querySelector('.scene-3d-body') ?? sceneContainerRef.current;
    animateSceneReplayBounce(body3d, reducedMotion);
    triggerParticleBurst({
      originEl: e.currentTarget,
      count: 14,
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
      {/* Cabecera editorial + figura 3D interactiva */}
      <div className="letter-stagger-block text-center space-y-2.5">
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
          className="inline-flex items-center justify-center rounded-[22px] px-3 py-1 hover:bg-white/60 transition-colors cursor-pointer"
          aria-label="Tocar figura 3D para girar y celebrar"
          title="Tócame"
        >
          <LetterScene3D
            sceneType={day.svgScene}
            accentColor={palette.sealAccent}
            fillPastel={palette.bg}
            containerRef={sceneContainerRef}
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

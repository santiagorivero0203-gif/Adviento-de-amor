import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { THEME_PALETTE } from '../../data/themePalette';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { LetterPhoto, PastelTheme } from '../../types/advent';

interface LetterPhotoCardProps {
  photos: LetterPhoto[];
  theme: PastelTheme;
}

export const LetterPhotoCard: React.FC<LetterPhotoCardProps> = ({ photos, theme }) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[theme];
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const lightboxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [photos]);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    anime.remove(card);
    anime({
      targets: card,
      opacity: [0, 1],
      scale: reducedMotion ? [1, 1] : [0.96, 1],
      rotate: reducedMotion ? [0, 0] : [-1.2, -0.5],
      duration: reducedMotion ? 130 : 480,
      easing: 'easeOutExpo',
    });

    return () => {
      anime.remove(card);
    };
  }, [activeIndex, reducedMotion]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);

    const box = lightboxRef.current;
    if (box) {
      anime.remove(box);
      anime({
        targets: box,
        opacity: [0, 1],
        scale: reducedMotion ? [1, 1] : [0.94, 1],
        duration: reducedMotion ? 120 : 280,
        easing: 'easeOutExpo',
      });
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      if (box) anime.remove(box);
    };
  }, [lightboxOpen, reducedMotion]);

  if (photos.length === 0) {
    return null;
  }

  const current = photos[activeIndex] ?? photos[0];
  const hasMultiple = photos.length > 1;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    anime.remove(card);
    anime({
      targets: card,
      rotateX: -ny * 7,
      rotateY: nx * 7,
      rotate: 0,
      scale: 1.015,
      duration: 180,
      easing: 'easeOutQuad',
    });
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    const card = cardRef.current;
    if (!card) return;
    anime.remove(card);
    anime({
      targets: card,
      rotateX: 0,
      rotateY: 0,
      rotate: -0.5,
      scale: 1,
      duration: 380,
      easing: 'spring(1, 80, 12, 0)',
    });
  };

  return (
    <div className="py-2 flex flex-col items-center perspective-1000">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ borderColor: palette.border, transformStyle: 'preserve-3d' }}
        className="relative w-full max-w-sm rounded-[18px] bg-white border p-2.5 sm:p-3 shadow-elevated"
      >
        {/* Cinta washi pastel con trama diagonal sutil */}
        <span
          style={{
            backgroundColor: palette.bg,
            borderColor: palette.border,
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.45) 4px, transparent 4px, transparent 8px)',
          }}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-[4px] border opacity-95 -rotate-2 pointer-events-none z-10"
          aria-hidden="true"
        />

        {/* Esquineros fotográficos pastel discretos en el marco blanco */}
        <span
          style={{ borderColor: palette.sealAccent }}
          className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 rounded-tl-[5px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <span
          style={{ borderColor: palette.sealAccent }}
          className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 rounded-tr-[5px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <span
          style={{ borderColor: palette.sealAccent }}
          className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 rounded-bl-[5px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <span
          style={{ borderColor: palette.sealAccent }}
          className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 rounded-br-[5px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full rounded-[12px] overflow-hidden bg-paper cursor-zoom-in focus-visible:outline-none"
          aria-label={`Ver foto completa: ${current.alt}`}
        >
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            className="w-full max-h-[320px] sm:max-h-[380px] object-cover rounded-[12px] transition-transform duration-300 group-hover:scale-[1.015]"
          />
        </button>

        {hasMultiple && (
          <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
            <button
              type="button"
              onClick={handlePrev}
              style={{ backgroundColor: palette.bgSoft, borderColor: palette.border }}
              className="min-w-[44px] min-h-[44px] px-3.5 rounded-full border text-xs font-bold text-ink-primary cursor-pointer"
              aria-label="Foto anterior"
            >
              Anterior
            </button>
            <span className="font-pixel text-xs font-bold text-ink-secondary">
              {activeIndex + 1}/{photos.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              style={{ backgroundColor: palette.bgSoft, borderColor: palette.border }}
              className="min-w-[44px] min-h-[44px] px-3.5 rounded-full border text-xs font-bold text-ink-primary cursor-pointer"
              aria-label="Siguiente foto"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>

      {/* Lightbox a pantalla completa (sin texto superpuesto) */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-[#3B2E38]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Vista completa de la foto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setLightboxOpen(false);
            }
          }}
        >
          <div
            ref={lightboxRef}
            className="relative flex flex-col items-center gap-3 max-w-[95vw] max-h-[92dvh]"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="self-end w-11 h-11 rounded-full bg-canvas border border-[var(--border-subtle)] shadow-elevated flex items-center justify-center text-ink-primary cursor-pointer"
              aria-label="Cerrar foto"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="#3B2E38"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[82dvh] max-w-[94vw] object-contain rounded-[16px] shadow-elevated bg-canvas"
            />
          </div>
        </div>
      )}
    </div>
  );
};

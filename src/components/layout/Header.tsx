import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { CALENDAR_CONFIG } from '../../data/adventContent';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HeaderProps {
  isCreatorActive: boolean;
  isSoundOn: boolean;
  onToggleSound: () => void;
  onSecretTap: () => void;
  onOpenCreatorDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isCreatorActive,
  isSoundOn,
  onToggleSound,
  onSecretTap,
  onOpenCreatorDrawer,
}) => {
  const reducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const staggerEls = Array.from(header.querySelectorAll<HTMLElement>('.header-stagger'));
    const ornamentPaths = Array.from(
      header.querySelectorAll<SVGGeometryElement>('.header-ornament-path')
    );

    anime.remove([...staggerEls, ...ornamentPaths]);

    if (reducedMotion) {
      ornamentPaths.forEach((p) => {
        p.style.strokeDashoffset = '0';
      });
      anime({
        targets: staggerEls,
        opacity: [0, 1],
        duration: 120,
        easing: 'easeOutQuad',
      });
      return () => anime.remove([...staggerEls, ...ornamentPaths]);
    }

    const intro = anime({
      targets: staggerEls,
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 580,
      delay: anime.stagger(85, { start: 40 }),
      easing: 'easeOutExpo',
    });

    const draw = anime({
      targets: ornamentPaths,
      strokeDashoffset: [anime.setDashoffset, 0],
      duration: 920,
      delay: anime.stagger(120, { start: 220 }),
      easing: 'easeOutExpo',
    });

    return () => {
      intro.pause();
      draw.pause();
      anime.remove([...staggerEls, ...ornamentPaths]);
    };
  }, [reducedMotion]);

  return (
    <header
      ref={headerRef}
      className="relative z-10 text-center max-w-2xl mx-auto pt-4 pb-4 sm:pt-8 sm:pb-6 px-3 sm:px-4"
    >
      <div className="header-stagger inline-flex flex-wrap items-center justify-center gap-2 mb-3.5 sm:mb-4">
        <button
          type="button"
          onClick={onSecretTap}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full bg-white/95 border border-[var(--border-subtle)] shadow-soft text-xs font-semibold text-ink-secondary hover:bg-paper transition-colors cursor-pointer select-none"
          aria-label="Emblema del calendario de adviento"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect
              x="3"
              y="6"
              width="18"
              height="13"
              rx="3.5"
              fill="#F9D8E6"
              stroke="#3B2E38"
              strokeWidth="1.6"
            />
            <path
              d="M4 7.5L12 13.5L20 7.5"
              stroke="#3B2E38"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Diciembre {CALENDAR_CONFIG.year} · Para {CALENDAR_CONFIG.recipientName}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full bg-white/90 border border-[var(--border-subtle)] shadow-soft text-xs font-semibold text-ink-primary hover:bg-pastel-vanilla/60 transition-colors cursor-pointer"
          aria-label={isSoundOn ? 'Silenciar sonidos suaves' : 'Activar sonidos suaves'}
          aria-pressed={isSoundOn}
        >
          {isSoundOn ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 18V6L19 4V16"
                stroke="#C86D88"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="6.5" cy="18" r="2.5" fill="#F9D8E6" stroke="#3B2E38" strokeWidth="1.4" />
              <circle cx="16.5" cy="16" r="2.5" fill="#F9D8E6" stroke="#3B2E38" strokeWidth="1.4" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 18V6L19 4V16"
                stroke="#6E5B68"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="4" y1="4" x2="20" y2="20" stroke="#C86D88" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          <span>{isSoundOn ? 'Sonido: Sí' : 'Silencio'}</span>
        </button>

        {isCreatorActive && (
          <button
            type="button"
            onClick={onOpenCreatorDrawer}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-full bg-pastel-lavender border border-[#CABAEF] text-xs font-bold text-ink-primary shadow-soft hover:brightness-95 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#7D69AC]" />
            <span>Modo Creador</span>
          </button>
        )}
      </div>

      {/* Título editorial con ornamentos auto-dibujados */}
      <div className="header-stagger flex items-center justify-center gap-2.5 sm:gap-4 mb-2.5">
        <svg
          width="42"
          height="18"
          viewBox="0 0 42 18"
          fill="none"
          className="hidden sm:block shrink-0"
          aria-hidden="true"
        >
          <path
            className="header-ornament-path"
            d="M2 9 H31"
            stroke="#E9B9CE"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="header-ornament-path"
            d="M36 3 L37.5 7.2 L41.5 9 L37.5 10.8 L36 15 L34.5 10.8 L30.5 9 L34.5 7.2 Z"
            fill="#F9D8E6"
            stroke="#C86D88"
            strokeWidth="1.1"
          />
        </svg>

        <h1 className="font-serif type-hero font-semibold text-ink-primary">
          Calendario de Adviento
        </h1>

        <svg
          width="42"
          height="18"
          viewBox="0 0 42 18"
          fill="none"
          className="hidden sm:block shrink-0"
          aria-hidden="true"
        >
          <path
            className="header-ornament-path"
            d="M40 9 H11"
            stroke="#CABAEF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="header-ornament-path"
            d="M6 3 L7.5 7.2 L11.5 9 L7.5 10.8 L6 15 L4.5 10.8 L0.5 9 L4.5 7.2 Z"
            fill="#E5DCFA"
            stroke="#7D69AC"
            strokeWidth="1.1"
          />
        </svg>
      </div>

      <p className="header-stagger text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl mx-auto">
        {CALENDAR_CONFIG.welcomeSubtitle}
      </p>
    </header>
  );
};

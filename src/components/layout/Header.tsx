import React from 'react';
import { CALENDAR_CONFIG } from '../../data/adventContent';

interface HeaderProps {
  isCreatorActive: boolean;
  onSecretTap: () => void;
  onOpenCreatorDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isCreatorActive,
  onSecretTap,
  onOpenCreatorDrawer,
}) => {
  return (
    <header className="relative z-10 text-center max-w-2xl mx-auto pt-4 pb-4 sm:pt-8 sm:pb-7 px-3 sm:px-4">
      <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-3.5 sm:mb-5">
        <button
          type="button"
          onClick={onSecretTap}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[var(--border-subtle)] shadow-soft text-xs font-semibold text-ink-secondary hover:bg-paper transition-colors cursor-pointer select-none"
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

        {isCreatorActive && (
          <button
            type="button"
            onClick={onOpenCreatorDrawer}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pastel-lavender border border-[#CABAEF] text-xs font-bold text-ink-primary shadow-soft hover:brightness-95 cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#7D69AC]" />
            <span>Modo Creador</span>
          </button>
        )}
      </div>

      <h1 className="font-serif type-hero font-semibold text-ink-primary mb-3">
        Calendario de Adviento
      </h1>

      <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl mx-auto">
        {CALENDAR_CONFIG.welcomeSubtitle}
      </p>
    </header>
  );
};

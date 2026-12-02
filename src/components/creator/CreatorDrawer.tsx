import React, { useState } from 'react';
import type { CreatorModeState } from '../../hooks/useCreatorMode';
import type { AdventDay } from '../../types/advent';
import type { ModalStage } from '../modal/DayExperienceModal';

interface CreatorDrawerProps {
  creator: CreatorModeState;
  days: AdventDay[];
  onInspectDay: (day: AdventDay, stage: ModalStage) => void;
  onResetProgress: () => void;
}

export const CreatorDrawer: React.FC<CreatorDrawerProps> = ({
  creator,
  days,
  onInspectDay,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  if (!creator.isDrawerOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3B2E38]/25 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Panel oculto de Modo Creador"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          creator.closeDrawer();
        }
      }}
    >
      <aside className="w-full max-w-md h-full bg-white border-l border-[var(--border-subtle)] shadow-elevated p-5 sm:p-6 overflow-y-auto flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-pastel-lavender text-[11px] font-bold text-ink-primary mb-1">
              Acceso secreto
            </span>
            <h2 className="font-serif text-xl font-bold text-ink-primary">Modo Creador</h2>
            <p className="text-xs text-ink-secondary">
              Prueba cualquier día, salta minijuegos o simula fechas sin afectar la magia real.
            </p>
          </div>
          <button
            type="button"
            onClick={creator.closeDrawer}
            className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center cursor-pointer"
            aria-label="Cerrar Modo Creador"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="#3B2E38" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Controles rápidos */}
        <div className="space-y-3">
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-[18px] bg-paper border border-[var(--border-subtle)] cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-ink-primary">Desbloquear los 24 días</p>
              <p className="text-xs text-ink-secondary">Permite abrir cualquier cajita del calendario.</p>
            </div>
            <input
              type="checkbox"
              checked={creator.unlockAllDays}
              onChange={(e) => creator.setUnlockAllDays(e.target.checked)}
              className="w-5 h-5 accent-[#C86D88] cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-[18px] bg-paper border border-[var(--border-subtle)] cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-ink-primary">Saltar minijuegos al abrir</p>
              <p className="text-xs text-ink-secondary">Va directo al sobre 3D al tocar una cajita.</p>
            </div>
            <input
              type="checkbox"
              checked={creator.skipMiniGames}
              onChange={(e) => creator.setSkipMiniGames(e.target.checked)}
              className="w-5 h-5 accent-[#C86D88] cursor-pointer"
            />
          </label>

          <div className="p-3.5 rounded-[18px] bg-paper border border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-ink-primary">Simular día de diciembre</p>
              <button
                type="button"
                onClick={() => creator.setSimulatedDay(null)}
                className="text-xs font-semibold underline text-ink-secondary cursor-pointer"
              >
                Usar fecha real
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={24}
              value={creator.simulatedDay ?? 0}
              onChange={(e) => creator.setSimulatedDay(Number(e.target.value))}
              className="w-full accent-[#7D69AC]"
            />
            <p className="text-xs text-ink-secondary">
              {creator.simulatedDay === null
                ? 'Modo fecha real del dispositivo'
                : `Simulando hasta el ${creator.simulatedDay} de diciembre`}
            </p>
          </div>
        </div>

        {/* Selector rápido de los 24 días */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
            Probar día específico
          </p>
          <div className="grid grid-cols-4 gap-2">
            {days.map((d) => (
              <button
                key={d.day}
                type="button"
                onClick={() => {
                  creator.closeDrawer();
                  onInspectDay(d, creator.skipMiniGames ? 'envelope' : 'game');
                }}
                className="min-h-[44px] rounded-[14px] bg-paper border border-[var(--border-subtle)] text-xs font-bold text-ink-primary hover:bg-pastel-rose/50 cursor-pointer"
              >
                Día {d.day}
              </button>
            ))}
          </div>
        </div>

        {/* Reinicio de progreso y salida */}
        <div className="mt-auto pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full min-h-[44px] rounded-full border border-[var(--border-subtle)] bg-paper text-xs font-bold text-ink-primary hover:bg-pastel-rose/40 cursor-pointer"
            >
              Reiniciar progreso guardado
            </button>
          ) : (
            <div className="p-3 rounded-[18px] bg-pastel-rose/45 border border-[#E9B9CE] flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-ink-primary">¿Borrar cartas y vales?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-full bg-white text-xs font-semibold text-ink-secondary cursor-pointer"
                >
                  No
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-1.5 rounded-full bg-pastel-rose border border-[#C86D88] text-xs font-bold text-ink-primary cursor-pointer"
                >
                  Sí, reiniciar
                </button>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={creator.disableCreatorMode}
            className="w-full min-h-[44px] rounded-full border border-[var(--border-subtle)] bg-white text-xs font-semibold text-ink-secondary hover:text-ink-primary cursor-pointer"
          >
            Ocultar Modo Creador
          </button>
        </div>
      </aside>
    </div>
  );
};

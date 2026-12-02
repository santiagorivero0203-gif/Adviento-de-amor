import React, { useEffect, useState } from 'react';

interface CountdownPillProps {
  nextUnlockTarget: { day: number; targetDate: Date } | null;
  openedCount: number;
  unlockAllDays: boolean;
}

function formatRemaining(ms: number): string {
  if (ms <= 0) return 'Disponible ahora';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n: number) => String(n).padStart(2, '0');
  if (days > 0) {
    return `${days}d ${pad(hours)}h ${pad(minutes)}m`;
  }
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export const CountdownPill: React.FC<CountdownPillProps> = ({
  nextUnlockTarget,
  openedCount,
  unlockAllDays,
}) => {
  const [remainingText, setRemainingText] = useState<string>(() =>
    nextUnlockTarget ? formatRemaining(nextUnlockTarget.targetDate.getTime() - Date.now()) : ''
  );

  useEffect(() => {
    if (!nextUnlockTarget) return;

    const update = () => {
      setRemainingText(formatRemaining(nextUnlockTarget.targetDate.getTime() - Date.now()));
    };
    update();

    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, [nextUnlockTarget]);

  if (unlockAllDays) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pastel-lavender/70 border border-[#CABAEF] text-xs font-semibold text-ink-primary">
        <span className="w-2 h-2 rounded-full bg-[#7D69AC]" />
        Vista previa · 24 días abiertos
      </span>
    );
  }

  if (openedCount >= 24) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pastel-mint/75 border border-[#B2DFCE] text-xs font-semibold text-ink-primary">
        Completaste los 24 sobres
      </span>
    );
  }

  if (!nextUnlockTarget) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-pastel-rose/75 border border-[#E9B9CE] text-xs font-semibold text-ink-primary">
        Todos los días desbloqueados
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-paper border border-[var(--border-subtle)] text-xs text-ink-secondary">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="#6E5B68" strokeWidth="1.8" />
        <path
          d="M12 7.5V12L15 14"
          stroke="#6E5B68"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span>
        Día {nextUnlockTarget.day} en <strong className="text-ink-primary">{remainingText}</strong>
      </span>
    </div>
  );
};

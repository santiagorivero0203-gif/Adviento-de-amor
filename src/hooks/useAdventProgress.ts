import { useCallback, useEffect, useMemo, useState } from 'react';
import { CALENDAR_CONFIG } from '../data/adventContent';
import type { AdventProgressState, DayBoxStatus } from '../types/advent';

const STORAGE_KEY = 'advent_calendar_v1';

const DEFAULT_STATE: AdventProgressState = {
  version: 1,
  openedDays: {},
  redeemedCoupons: {},
};

function loadProgress(): AdventProgressState {
  if (typeof window === 'undefined') {
    return DEFAULT_STATE;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<AdventProgressState>;
    if (parsed.version !== 1 || typeof parsed.openedDays !== 'object' || parsed.openedDays === null) {
      return DEFAULT_STATE;
    }
    return {
      version: 1,
      openedDays: parsed.openedDays,
      redeemedCoupons:
        typeof parsed.redeemedCoupons === 'object' && parsed.redeemedCoupons !== null
          ? parsed.redeemedCoupons
          : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveProgress(state: AdventProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Silencioso si el almacenamiento está restringido en navegación privada.
  }
}

export interface AdventProgressOptions {
  unlockAllDays: boolean;
  simulatedDay: number | null;
}

export function useAdventProgress({ unlockAllDays, simulatedDay }: AdventProgressOptions) {
  const [progress, setProgress] = useState<AdventProgressState>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const maxUnlockedDay = useMemo(() => {
    if (unlockAllDays) {
      return 24;
    }
    if (simulatedDay !== null) {
      return Math.max(0, Math.min(24, simulatedDay));
    }

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDate = now.getDate();

    if (currentYear > CALENDAR_CONFIG.year) {
      return 24;
    }
    if (currentYear < CALENDAR_CONFIG.year) {
      return 0;
    }
    if (currentMonth > CALENDAR_CONFIG.month) {
      return 24;
    }
    if (currentMonth < CALENDAR_CONFIG.month) {
      return 0;
    }
    return Math.min(24, currentDate);
  }, [unlockAllDays, simulatedDay]);

  const getDayStatus = useCallback(
    (day: number): DayBoxStatus => {
      if (progress.openedDays[day]) {
        return 'opened';
      }
      if (day <= maxUnlockedDay) {
        return 'ready';
      }
      return 'locked';
    },
    [progress.openedDays, maxUnlockedDay]
  );

  const markDayOpened = useCallback((day: number, stars = 3) => {
    setProgress((prev) => {
      const existing = prev.openedDays[day];
      return {
        ...prev,
        openedDays: {
          ...prev.openedDays,
          [day]: {
            openedAt: existing?.openedAt ?? new Date().toISOString(),
            stars: Math.max(existing?.stars ?? 0, stars),
            readCount: (existing?.readCount ?? 0) + 1,
          },
        },
      };
    });
  }, []);

  const incrementDayRead = useCallback((day: number) => {
    setProgress((prev) => {
      const existing = prev.openedDays[day];
      if (!existing) {
        return prev;
      }
      return {
        ...prev,
        openedDays: {
          ...prev.openedDays,
          [day]: {
            ...existing,
            readCount: existing.readCount + 1,
          },
        },
      };
    });
  }, []);

  const toggleCouponRedeemed = useCallback((code: string) => {
    setProgress((prev) => {
      const nextCoupons = { ...prev.redeemedCoupons };
      if (nextCoupons[code]) {
        delete nextCoupons[code];
      } else {
        nextCoupons[code] = new Date().toISOString();
      }
      return {
        ...prev,
        redeemedCoupons: nextCoupons,
      };
    });
  }, []);

  const isCouponRedeemed = useCallback(
    (code: string): boolean => Boolean(progress.redeemedCoupons[code]),
    [progress.redeemedCoupons]
  );

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
    saveProgress(DEFAULT_STATE);
  }, []);

  const openedCount = useMemo(() => Object.keys(progress.openedDays).length, [progress.openedDays]);

  const nextUnlockTarget = useMemo<{ day: number; targetDate: Date } | null>(() => {
    if (unlockAllDays || maxUnlockedDay >= 24) {
      return null;
    }

    const nextDay = maxUnlockedDay + 1;
    const targetDate = new Date(CALENDAR_CONFIG.year, CALENDAR_CONFIG.month, nextDay, 0, 0, 0, 0);
    return { day: nextDay, targetDate };
  }, [unlockAllDays, maxUnlockedDay]);

  return {
    progress,
    openedCount,
    maxUnlockedDay,
    nextUnlockTarget,
    getDayStatus,
    markDayOpened,
    incrementDayRead,
    toggleCouponRedeemed,
    isCouponRedeemed,
    resetProgress,
  };
}

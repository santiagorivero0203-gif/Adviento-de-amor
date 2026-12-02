import { useCallback, useEffect, useRef, useState } from 'react';

export interface CreatorModeState {
  isCreatorActive: boolean;
  isDrawerOpen: boolean;
  unlockAllDays: boolean;
  skipMiniGames: boolean;
  simulatedDay: number | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  setUnlockAllDays: (value: boolean) => void;
  setSkipMiniGames: (value: boolean) => void;
  setSimulatedDay: (day: number | null) => void;
  registerSecretTap: () => void;
  disableCreatorMode: () => void;
}

const TAP_WINDOW_MS = 2500;
const REQUIRED_TAPS = 5;

export function useCreatorMode(): CreatorModeState {
  const [isCreatorActive, setIsCreatorActive] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('preview') === 'love';
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('preview') === 'love';
  });

  const [unlockAllDays, setUnlockAllDays] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('preview') === 'love';
  });

  const [skipMiniGames, setSkipMiniGames] = useState<boolean>(false);
  const [simulatedDay, setSimulatedDay] = useState<number | null>(null);

  const tapCountRef = useRef<number>(0);
  const tapResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tapResetTimerRef.current !== null) {
        window.clearTimeout(tapResetTimerRef.current);
      }
    };
  }, []);

  const registerSecretTap = useCallback(() => {
    if (tapResetTimerRef.current !== null) {
      window.clearTimeout(tapResetTimerRef.current);
    }

    tapCountRef.current += 1;

    if (tapCountRef.current >= REQUIRED_TAPS) {
      tapCountRef.current = 0;
      setIsCreatorActive(true);
      setIsDrawerOpen(true);
      return;
    }

    tapResetTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, TAP_WINDOW_MS);
  }, []);

  const openDrawer = useCallback(() => {
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const disableCreatorMode = useCallback(() => {
    setIsCreatorActive(false);
    setIsDrawerOpen(false);
    setUnlockAllDays(false);
    setSkipMiniGames(false);
    setSimulatedDay(null);
  }, []);

  return {
    isCreatorActive,
    isDrawerOpen,
    unlockAllDays,
    skipMiniGames,
    simulatedDay,
    openDrawer,
    closeDrawer,
    setUnlockAllDays,
    setSkipMiniGames,
    setSimulatedDay,
    registerSecretTap,
    disableCreatorMode,
  };
}

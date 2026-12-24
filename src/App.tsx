import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import { AdventGrid } from './components/calendar/AdventGrid';
import { CreatorDrawer } from './components/creator/CreatorDrawer';
import { FloatingBackdrop } from './components/layout/FloatingBackdrop';
import { Header } from './components/layout/Header';
import { ProgressRibbon } from './components/layout/ProgressRibbon';
import { CozyArcadeModal } from './components/modal/CozyArcadeModal';
import { DayExperienceModal, type ModalStage } from './components/modal/DayExperienceModal';
import { KeepsakeVaultModal } from './components/modal/KeepsakeVaultModal';
import { ADVENT_DAYS, CALENDAR_CONFIG } from './data/adventContent';
import { useAdventProgress } from './hooks/useAdventProgress';
import { useCreatorMode } from './hooks/useCreatorMode';
import { useReducedMotion } from './hooks/useReducedMotion';
import { isCozySoundEnabled, setCozySoundEnabled } from './utils/cozyAudio';
import type { AdventDay, DayBoxStatus } from './types/advent';

export const App: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const creator = useCreatorMode();
  const {
    openedCount,
    nextUnlockTarget,
    getDayStatus,
    markDayOpened,
    incrementDayRead,
    isCouponRedeemed,
    toggleCouponRedeemed,
    resetProgress,
  } = useAdventProgress({
    unlockAllDays: creator.unlockAllDays,
    simulatedDay: creator.simulatedDay,
  });

  const [activeDay, setActiveDay] = useState<AdventDay | null>(null);
  const [modalStage, setModalStage] = useState<ModalStage>('game');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSoundOn, setIsSoundOn] = useState<boolean>(() => isCozySoundEnabled());
  const [isVaultOpen, setIsVaultOpen] = useState<boolean>(false);
  const [isArcadeOpen, setIsArcadeOpen] = useState<boolean>(false);

  const toastRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const handleToggleSound = useCallback(() => {
    setIsSoundOn((prev) => {
      const next = !prev;
      setCozySoundEnabled(next);
      return next;
    });
  }, []);

  const unlockedTreasuresCount = useMemo(() => {
    return ADVENT_DAYS.reduce((acc, day) => {
      if (getDayStatus(day.day) !== 'opened') return acc;
      let count = 0;
      if (day.letter.photos && day.letter.photos.length > 0) count += 1;
      if (day.letter.coupon) count += 1;
      if (day.letter.song) count += 1;
      return acc + count;
    }, 0);
  }, [getDayStatus]);

  const showToast = useCallback(
    (message: string) => {
      setToastMessage(message);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }

      window.requestAnimationFrame(() => {
        const el = toastRef.current;
        if (el) {
          anime.remove(el);
          anime({
            targets: el,
            opacity: [0, 1],
            translateY: reducedMotion ? [0, 0] : [12, 0],
            duration: reducedMotion ? 120 : 280,
            easing: 'easeOutExpo',
          });
        }
      });

      toastTimerRef.current = window.setTimeout(() => {
        const el = toastRef.current;
        if (el) {
          anime.remove(el);
          anime({
            targets: el,
            opacity: [1, 0],
            duration: reducedMotion ? 100 : 240,
            easing: 'easeInQuad',
            complete: () => setToastMessage(null),
          });
        } else {
          setToastMessage(null);
        }
      }, 2700);
    },
    [reducedMotion]
  );

  useEffect(() => {
    const el = toastRef.current;
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (el) anime.remove(el);
    };
  }, []);

  const handleSelectDay = useCallback(
    (day: AdventDay, status: DayBoxStatus) => {
      if (status === 'locked') {
        showToast(`El sobre del ${day.dateLabel} se abrirá cuando llegue su día.`);
        return;
      }

      setActiveDay(day);
      if (status === 'opened') {
        incrementDayRead(day.day);
        setModalStage('letter');
        return;
      }

      setModalStage(creator.skipMiniGames ? 'envelope' : 'game');
    },
    [creator.skipMiniGames, incrementDayRead, showToast]
  );

  const handleInspectDay = useCallback((day: AdventDay, stage: ModalStage) => {
    setActiveDay(day);
    setModalStage(stage);
  }, []);

  const activeDayAlreadyOpened = activeDay
    ? getDayStatus(activeDay.day) === 'opened'
    : false;

  return (
    <div className="min-h-screen relative flex flex-col">
      <FloatingBackdrop />

      <Header
        isCreatorActive={creator.isCreatorActive}
        isSoundOn={isSoundOn}
        onToggleSound={handleToggleSound}
        onSecretTap={creator.registerSecretTap}
        onOpenCreatorDrawer={creator.openDrawer}
      />

      <ProgressRibbon
        openedCount={openedCount}
        totalCount={ADVENT_DAYS.length}
        unlockedTreasuresCount={unlockedTreasuresCount}
        nextUnlockTarget={nextUnlockTarget}
        unlockAllDays={creator.unlockAllDays}
        onOpenVault={() => setIsVaultOpen(true)}
        onOpenArcade={() => setIsArcadeOpen(true)}
      />

      <AdventGrid
        days={ADVENT_DAYS}
        getDayStatus={getDayStatus}
        onSelectDay={handleSelectDay}
      />

      <footer className="relative z-10 mt-auto pb-8 pt-2 px-4 text-center">
        <p className="text-xs text-ink-secondary">
          Hecho con cariño para {CALENDAR_CONFIG.recipientName} · {CALENDAR_CONFIG.year}
        </p>
      </footer>

      <DayExperienceModal
        day={activeDay}
        stage={modalStage}
        alreadyOpened={activeDayAlreadyOpened}
        isSoundOn={isSoundOn}
        onToggleSound={handleToggleSound}
        onStageChange={setModalStage}
        onMarkDayOpened={(dayNumber) => markDayOpened(dayNumber)}
        isCouponRedeemed={isCouponRedeemed}
        onToggleCoupon={toggleCouponRedeemed}
        onClose={() => setActiveDay(null)}
      />

      <KeepsakeVaultModal
        isOpen={isVaultOpen}
        days={ADVENT_DAYS}
        getDayStatus={getDayStatus}
        isCouponRedeemed={isCouponRedeemed}
        onToggleCoupon={toggleCouponRedeemed}
        onOpenLetter={(day) => handleInspectDay(day, 'letter')}
        onClose={() => setIsVaultOpen(false)}
      />

      <CozyArcadeModal
        isOpen={isArcadeOpen}
        onClose={() => setIsArcadeOpen(false)}
      />

      <CreatorDrawer
        creator={creator}
        days={ADVENT_DAYS}
        onInspectDay={handleInspectDay}
        onResetProgress={resetProgress}
      />

      {toastMessage && (
        <div
          ref={toastRef}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-white border border-[var(--border-subtle)] shadow-elevated text-xs sm:text-sm font-semibold text-ink-primary max-w-[90vw] text-center"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default App;

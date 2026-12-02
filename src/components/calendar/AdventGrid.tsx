import React, { useEffect, useRef } from 'react';
import { animateGridEntrance } from '../../animations/gridChoreography';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { AdventDay, DayBoxStatus } from '../../types/advent';
import { DayBox } from './DayBox';

interface AdventGridProps {
  days: AdventDay[];
  getDayStatus: (day: number) => DayBoxStatus;
  onSelectDay: (day: AdventDay, status: DayBoxStatus) => void;
}

export const AdventGrid: React.FC<AdventGridProps> = ({
  days,
  getDayStatus,
  onSelectDay,
}) => {
  const reducedMotion = useReducedMotion();
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const hasAnimatedRef = useRef<boolean>(false);

  useEffect(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    const validElements = cardRefs.current.filter((el): el is HTMLElement => el !== null);
    return animateGridEntrance(validElements, reducedMotion);
  }, [reducedMotion]);

  return (
    <main className="relative z-10 max-w-6xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {days.map((day, idx) => (
          <DayBox
            key={day.day}
            day={day}
            status={getDayStatus(day.day)}
            onSelect={onSelectDay}
            registerCardRef={(el) => {
              cardRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </main>
  );
};

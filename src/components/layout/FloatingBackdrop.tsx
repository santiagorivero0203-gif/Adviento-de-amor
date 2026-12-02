import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const FloatingBackdrop: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = layerRef.current;
    if (!container || reducedMotion) {
      return;
    }

    const shapes = Array.from(container.querySelectorAll<HTMLElement>('.backdrop-float'));
    if (shapes.length === 0) return;

    anime.remove(shapes);
    const anim = anime({
      targets: shapes,
      translateY: (_el: unknown, idx: number) => (idx % 2 === 0 ? [-10, 12] : [10, -12]),
      translateX: (_el: unknown, idx: number) => (idx % 2 === 0 ? [-6, 8] : [6, -8]),
      rotate: [-6, 6],
      duration: 6800,
      delay: anime.stagger(550),
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    });

    return () => {
      anim.pause();
      anime.remove(shapes);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Destellos y pétalos SVG muy sutiles */}
      <svg
        className="backdrop-float absolute top-14 left-[6%] opacity-45"
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 3L14 9L20 11L14 13L12 19L10 13L4 11L10 9L12 3Z"
          fill="#F9D8E6"
        />
      </svg>

      <svg
        className="backdrop-float absolute top-28 right-[8%] opacity-45"
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle cx="12" cy="12" r="7" fill="#E5DCFA" />
      </svg>

      <svg
        className="backdrop-float absolute bottom-24 left-[9%] opacity-40"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 19C12 19 5.5 14.8 5.5 10.2C5.5 7.9 7.3 6.2 9.5 6.2C10.7 6.2 11.5 6.8 12 7.7C12.5 6.8 13.3 6.2 14.5 6.2C16.7 6.2 18.5 7.9 18.5 10.2C18.5 14.8 12 19 12 19Z"
          fill="#FDE2CF"
        />
      </svg>

      <svg
        className="backdrop-float absolute bottom-16 right-[7%] opacity-45"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
      >
        <path
          d="M12 3L14 9L20 11L14 13L12 19L10 13L4 11L10 9L12 3Z"
          fill="#D7F2E8"
        />
      </svg>
    </div>
  );
};

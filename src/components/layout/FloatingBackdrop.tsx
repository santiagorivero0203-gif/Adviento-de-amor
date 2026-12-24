import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface FloatingShape {
  kind: 'star' | 'heart' | 'petal' | 'moon' | 'snowflake' | 'plane';
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  size: number;
  color: string;
  opacity: number;
  depth: 'near' | 'far';
}

const BACKDROP_SHAPES: FloatingShape[] = [
  { kind: 'star', top: '8%', left: '5%', size: 32, color: '#F9D8E6', opacity: 0.5, depth: 'near' },
  { kind: 'petal', top: '14%', right: '7%', size: 28, color: '#E5DCFA', opacity: 0.45, depth: 'far' },
  { kind: 'snowflake', top: '26%', left: '12%', size: 24, color: '#D7F2E8', opacity: 0.42, depth: 'far' },
  { kind: 'moon', top: '22%', right: '14%', size: 30, color: '#FDF2C8', opacity: 0.48, depth: 'near' },
  { kind: 'heart', top: '42%', left: '3%', size: 26, color: '#FDE2CF', opacity: 0.4, depth: 'far' },
  { kind: 'star', top: '46%', right: '4%', size: 26, color: '#F9D8E6', opacity: 0.44, depth: 'near' },
  { kind: 'plane', top: '58%', left: '9%', size: 30, color: '#E5DCFA', opacity: 0.36, depth: 'near' },
  { kind: 'petal', top: '64%', right: '10%', size: 26, color: '#D7F2E8', opacity: 0.44, depth: 'far' },
  { kind: 'snowflake', top: '76%', left: '6%', size: 26, color: '#FDF2C8', opacity: 0.4, depth: 'near' },
  { kind: 'heart', bottom: '12%', right: '6%', size: 32, color: '#F9D8E6', opacity: 0.45, depth: 'near' },
  { kind: 'star', bottom: '8%', left: '15%', size: 24, color: '#E5DCFA', opacity: 0.42, depth: 'far' },
  { kind: 'petal', bottom: '20%', left: '24%', size: 22, color: '#FDE2CF', opacity: 0.32, depth: 'far' },
  { kind: 'moon', bottom: '16%', right: '22%', size: 24, color: '#D7F2E8', opacity: 0.34, depth: 'far' },
  { kind: 'snowflake', top: '34%', right: '28%', size: 20, color: '#E5DCFA', opacity: 0.3, depth: 'far' },
];

const ShapeSvg: React.FC<{ shape: FloatingShape }> = ({ shape }) => {
  const { kind, size, color } = shape;

  switch (kind) {
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path d="M12 2.5L14.2 9.2L21 11.5L14.2 13.8L12 20.5L9.8 13.8L3 11.5L9.8 9.2L12 2.5Z" fill={color} />
        </svg>
      );
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 19.5C12 19.5 5 15 5 10.1C5 7.7 6.9 6 9.2 6C10.5 6 11.4 6.6 12 7.5C12.6 6.6 13.5 6 14.8 6C17.1 6 19 7.7 19 10.1C19 15 12 19.5 12 19.5Z"
            fill={color}
          />
        </svg>
      );
    case 'petal':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3C16.2 6.8 18 11 16.7 15C15.8 18 13.8 20.1 12 21C10.2 20.1 8.2 18 7.3 15C6 11 7.8 6.8 12 3Z"
            fill={color}
          />
        </svg>
      );
    case 'moon':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M15.8 15.6C12 15.6 9 12.6 9 8.8C9 6.9 9.7 5.2 11 4C7.3 4.5 4.5 7.6 4.5 11.5C4.5 15.7 7.9 19.1 12.1 19.1C15.3 19.1 18 17.1 19.1 14.3C18.2 15.1 17 15.6 15.8 15.6Z"
            fill={color}
          />
        </svg>
      );
    case 'snowflake':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3V21M3 12H21M5.6 5.6L18.4 18.4M18.4 5.6L5.6 18.4"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.5" fill={color} />
        </svg>
      );
    case 'plane':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 11.2L20.5 4.5L14.5 19.5L10.8 13.5L3 11.2Z"
            fill={color}
            stroke="#6E5B68"
            strokeOpacity="0.28"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M10.8 13.5L20.5 4.5" stroke="#6E5B68" strokeOpacity="0.28" strokeWidth="1" />
        </svg>
      );
  }
};

export const FloatingBackdrop: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = layerRef.current;
    if (!container || reducedMotion) {
      return;
    }

    const nearShapes = Array.from(container.querySelectorAll<HTMLElement>('.backdrop-near'));
    const farShapes = Array.from(container.querySelectorAll<HTMLElement>('.backdrop-far'));
    const allShapes = [...nearShapes, ...farShapes];
    if (allShapes.length === 0) return;

    anime.remove(allShapes);

    const animNear = anime({
      targets: nearShapes,
      translateY: (_el: unknown, idx: number) => (idx % 2 === 0 ? [-14, 16] : [14, -16]),
      translateX: (_el: unknown, idx: number) => (idx % 2 === 0 ? [-8, 10] : [8, -10]),
      rotate: (_el: unknown, idx: number) => (idx % 2 === 0 ? [-10, 10] : [10, -10]),
      scale: [0.94, 1.08],
      duration: 6400,
      delay: anime.stagger(480),
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    });

    const animFar = anime({
      targets: farShapes,
      translateY: (_el: unknown, idx: number) => (idx % 2 === 0 ? [9, -10] : [-9, 10]),
      translateX: (_el: unknown, idx: number) => (idx % 2 === 0 ? [6, -6] : [-6, 6]),
      rotate: [-6, 6],
      duration: 9200,
      delay: anime.stagger(650),
      direction: 'alternate',
      loop: true,
      easing: 'easeInOutSine',
    });

    return () => {
      animNear.pause();
      animFar.pause();
      anime.remove(allShapes);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {BACKDROP_SHAPES.map((shape, idx) => (
        <div
          key={idx}
          className={`absolute ${shape.depth === 'near' ? 'backdrop-near' : 'backdrop-far'}`}
          style={{
            top: shape.top,
            bottom: shape.bottom,
            left: shape.left,
            right: shape.right,
            opacity: shape.opacity,
          }}
        >
          <ShapeSvg shape={shape} />
        </div>
      ))}
    </div>
  );
};

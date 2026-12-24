import React, { useEffect, useRef } from 'react';
import anime from 'animejs';
import type { PastelTheme, RomanticCoupon as RomanticCouponData } from '../../types/advent';
import { triggerParticleBurst } from '../../animations/particleBurst';
import { THEME_PALETTE } from '../../data/themePalette';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playCozyVictory, playSoftTap } from '../../utils/cozyAudio';

interface RomanticCouponProps {
  coupon: RomanticCouponData;
  theme: PastelTheme;
  isRedeemed: boolean;
  onToggleRedeem: (code: string) => void;
}

export const RomanticCoupon: React.FC<RomanticCouponProps> = ({
  coupon,
  theme,
  isRedeemed,
  onToggleRedeem,
}) => {
  const reducedMotion = useReducedMotion();
  const palette = THEME_PALETTE[theme];
  const stampRef = useRef<HTMLSpanElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stampRef.current;
    if (!el || !isRedeemed || reducedMotion) return;

    anime.remove(el);
    anime({
      targets: el,
      scale: [1.9, 0.92, 1],
      rotate: [-14, -3],
      opacity: [0, 1],
      duration: 460,
      easing: 'spring(1, 80, 12, 0)',
    });

    return () => {
      anime.remove(el);
    };
  }, [isRedeemed, reducedMotion]);

  const handleToggle = () => {
    if (!isRedeemed) {
      playCozyVictory();
      triggerParticleBurst({
        originEl: cardRef.current,
        count: 18,
        reducedMotion,
        mode: 'fountain',
      });
    } else {
      playSoftTap();
    }
    onToggleRedeem(coupon.code);
  };

  return (
    <div
      ref={cardRef}
      style={{
        backgroundColor: palette.bgSoft,
        borderColor: palette.border,
      }}
      className="coupon-perforated rounded-[20px] border-2 border-dashed p-5 sm:p-6 shadow-soft space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          style={{ backgroundColor: '#FFFFFF', color: palette.badgeText }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border border-[var(--border-subtle)]"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 8.5C4 7.4 4.9 6.5 6 6.5H18C19.1 6.5 20 7.4 20 8.5V10.5C18.9 10.5 18 11.4 18 12.5C18 13.6 18.9 14.5 20 14.5V16.5C20 17.6 19.1 18.5 18 18.5H6C4.9 18.5 4 17.6 4 16.5V14.5C5.1 14.5 6 13.6 6 12.5C6 11.4 5.1 10.5 4 10.5V8.5Z"
              stroke={palette.sealAccent}
              strokeWidth="1.8"
            />
          </svg>
          Vale especial · {coupon.code}
        </span>

        {isRedeemed && (
          <span
            ref={stampRef}
            style={{ backgroundColor: '#D7F2E8', borderColor: '#4A8B74' }}
            className="inline-flex items-center px-3 py-0.5 rounded-full border-2 text-[11px] font-bold text-ink-primary -rotate-3"
          >
            Canjeado
          </span>
        )}
      </div>

      <div>
        <h4 className="font-serif text-lg font-bold text-ink-primary">{coupon.title}</h4>
        <p className="text-sm text-ink-secondary mt-1 leading-relaxed">{coupon.description}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-dashed border-[var(--border-dashed)]">
        <span className="text-xs font-medium text-ink-secondary">{coupon.validUntil}</span>
        <button
          type="button"
          onClick={handleToggle}
          style={{
            backgroundColor: isRedeemed ? '#FFFFFF' : palette.bg,
            borderColor: palette.border,
          }}
          className="min-h-[44px] px-4 py-2 rounded-full border text-xs font-bold text-ink-primary shadow-soft hover:brightness-95 transition-all cursor-pointer"
        >
          {isRedeemed ? 'Desmarcar canje' : 'Marcar como canjeado'}
        </button>
      </div>
    </div>
  );
};

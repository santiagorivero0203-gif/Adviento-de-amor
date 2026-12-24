import React, { useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import { THEME_PALETTE } from '../../data/themePalette';
import { PixelSprite } from '../../games/pixelSprites';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { playSoftTap } from '../../utils/cozyAudio';
import type { AdventDay, DayBoxStatus } from '../../types/advent';
import { RomanticCoupon } from './RomanticCoupon';

type VaultTab = 'photos' | 'coupons' | 'songs';

interface KeepsakeVaultModalProps {
  isOpen: boolean;
  days: AdventDay[];
  getDayStatus: (day: number) => DayBoxStatus;
  isCouponRedeemed: (code: string) => boolean;
  onToggleCoupon: (code: string) => void;
  onOpenLetter: (day: AdventDay) => void;
  onClose: () => void;
}

export const KeepsakeVaultModal: React.FC<KeepsakeVaultModalProps> = ({
  isOpen,
  days,
  getDayStatus,
  isCouponRedeemed,
  onToggleCoupon,
  onOpenLetter,
  onClose,
}) => {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<VaultTab>('photos');
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string; day: AdventDay } | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const dialog = dialogRef.current;
    if (dialog) {
      anime.remove(dialog);
      anime({
        targets: dialog,
        opacity: [0, 1],
        scale: reducedMotion ? [1, 1] : [0.95, 1],
        translateY: reducedMotion ? [0, 0] : [18, 0],
        duration: reducedMotion ? 130 : 360,
        easing: 'easeOutExpo',
      });
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (dialog) anime.remove(dialog);
    };
  }, [isOpen, lightboxSrc, onClose, reducedMotion]);

  const photoDays = useMemo(
    () => days.filter((d) => d.letter.photos && d.letter.photos.length > 0),
    [days]
  );
  const couponDays = useMemo(() => days.filter((d) => Boolean(d.letter.coupon)), [days]);
  const songDays = useMemo(() => days.filter((d) => Boolean(d.letter.song)), [days]);

  if (!isOpen) {
    return null;
  }

  const openPhotosCount = photoDays.filter((d) => getDayStatus(d.day) === 'opened').length;
  const openCouponsCount = couponDays.filter((d) => getDayStatus(d.day) === 'opened').length;
  const openSongsCount = songDays.filter((d) => getDayStatus(d.day) === 'opened').length;

  const tabs: Array<{ id: VaultTab; label: string; count: string }> = [
    { id: 'photos', label: 'Fotos', count: `${openPhotosCount}/${photoDays.length}` },
    { id: 'coupons', label: 'Vales', count: `${openCouponsCount}/${couponDays.length}` },
    { id: 'songs', label: 'Canciones', count: `${openSongsCount}/${songDays.length}` },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#3B2E38]/32 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Álbum de fotos, vales y canciones"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full sm:max-w-3xl max-h-[92dvh] overflow-y-auto rounded-t-[26px] sm:rounded-[28px] bg-white border border-[var(--border-subtle)] shadow-elevated px-4 pt-4 pb-safe sm:p-7 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pastel-rose/65 font-pixel text-[11px] font-bold text-ink-primary mb-1">
              <PixelSprite kind="pixel-chest" size={16} accentColor="#C86D88" />
              Sin spoilers
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink-primary">
              Álbum y Vales
            </h2>
            <p className="text-xs sm:text-sm text-ink-secondary">
              Aquí se guardan los recuerdos, vales y canciones de los sobres que ya abriste.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 rounded-full bg-paper border border-[var(--border-subtle)] flex items-center justify-center shrink-0 hover:bg-pastel-rose/40 transition-colors cursor-pointer"
            aria-label="Cerrar Álbum y Vales"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" stroke="#3B2E38" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Pestañas */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  playSoftTap();
                  setActiveTab(tab.id);
                }}
                className={`min-h-[44px] px-4 py-2 rounded-full border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-pastel-rose/75 border-[#C86D88] text-ink-primary shadow-soft'
                    : 'bg-paper border-[var(--border-subtle)] text-ink-secondary hover:text-ink-primary'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-pixel text-[11px] bg-white/90 px-2 py-0.5 rounded-full text-ink-primary">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Contenido Fotos (sin texto ni etiquetas sobre las fotos) */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {photoDays.map((day) => {
              const opened = getDayStatus(day.day) === 'opened';
              const palette = THEME_PALETTE[day.theme];
              const firstPhoto = day.letter.photos?.[0];

              if (!opened || !firstPhoto) {
                return (
                  <div
                    key={day.day}
                    className="aspect-square rounded-[18px] border border-dashed border-[var(--border-dashed)] bg-paper/80 p-3 flex flex-col items-center justify-center text-center gap-1.5"
                  >
                    <PixelSprite kind="pixel-envelope" size={26} accentColor={palette.sealAccent} />
                    <span className="font-pixel text-xs font-bold text-ink-secondary">
                      Día {day.day}
                    </span>
                    <span className="text-[11px] text-ink-secondary leading-tight">
                      Abre su sobre primero
                    </span>
                  </div>
                );
              }

              return (
                <div
                  key={day.day}
                  style={{ borderColor: palette.border }}
                  className="rounded-[16px] bg-white border p-1.5 shadow-soft flex flex-col gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxSrc({ src: firstPhoto.src, alt: firstPhoto.alt, day })
                    }
                    className="block w-full aspect-square rounded-[11px] overflow-hidden bg-paper cursor-zoom-in"
                    aria-label={`Ver foto del día ${day.day}`}
                  >
                    <img
                      src={firstPhoto.src}
                      alt={firstPhoto.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenLetter(day);
                    }}
                    className="min-h-[36px] rounded-full bg-paper text-[11px] font-bold text-ink-primary hover:bg-pastel-rose/40 transition-colors cursor-pointer"
                  >
                    Carta día {day.day}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Contenido Vales */}
        {activeTab === 'coupons' && (
          <div className="space-y-3.5">
            {couponDays.map((day) => {
              const opened = getDayStatus(day.day) === 'opened';
              const palette = THEME_PALETTE[day.theme];
              if (!opened || !day.letter.coupon) {
                return (
                  <div
                    key={day.day}
                    className="rounded-[20px] border-2 border-dashed border-[var(--border-dashed)] bg-paper/80 p-4 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <PixelSprite kind="pixel-ticket" size={28} accentColor={palette.sealAccent} />
                      <div>
                        <p className="font-serif text-base font-semibold text-ink-secondary">
                          Vale sellado · Día {day.day}
                        </p>
                        <p className="text-xs text-ink-secondary">
                          Abre su sobre primero para descubrirlo.
                        </p>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div key={day.day} className="space-y-1.5">
                  <RomanticCoupon
                    coupon={day.letter.coupon}
                    theme={day.theme}
                    isRedeemed={isCouponRedeemed(day.letter.coupon.code)}
                    onToggleRedeem={onToggleCoupon}
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLetter(day);
                      }}
                      className="text-xs font-bold underline underline-offset-4 text-ink-secondary hover:text-ink-primary px-2 py-1 cursor-pointer"
                    >
                      Ir a la carta del Día {day.day}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Contenido Canciones */}
        {activeTab === 'songs' && (
          <div className="space-y-3">
            {songDays.map((day) => {
              const opened = getDayStatus(day.day) === 'opened';
              const palette = THEME_PALETTE[day.theme];
              if (!opened || !day.letter.song) {
                return (
                  <div
                    key={day.day}
                    className="rounded-[20px] border border-dashed border-[var(--border-dashed)] bg-paper/80 p-4 flex items-center gap-3"
                  >
                    <PixelSprite kind="pixel-cassette" size={28} accentColor={palette.sealAccent} />
                    <div>
                      <p className="font-serif text-base font-semibold text-ink-secondary">
                        Canción secreta · Día {day.day}
                      </p>
                      <p className="text-xs text-ink-secondary">
                        Abre su sobre primero para escucharla.
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={day.day}
                  style={{ borderColor: palette.border, backgroundColor: palette.bgSoft }}
                  className="rounded-[20px] border p-4 flex flex-wrap items-center justify-between gap-3 shadow-soft"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <svg width="46" height="46" viewBox="0 0 64 64" fill="none" className="shrink-0" aria-hidden="true">
                      <circle cx="32" cy="32" r="29" fill="#3B2E38" fillOpacity="0.9" />
                      <circle cx="32" cy="32" r="22" stroke="#FFFDF9" strokeOpacity="0.16" strokeWidth="1.2" />
                      <circle cx="32" cy="32" r="13" fill={palette.bg} stroke={palette.sealAccent} strokeWidth="2" />
                      <circle cx="32" cy="32" r="3.5" fill="#FFFDF9" />
                    </svg>
                    <div className="min-w-0">
                      <p className="font-pixel text-[11px] font-bold text-ink-secondary">
                        Día {day.day} · {day.dateLabel}
                      </p>
                      <p className="font-serif text-base font-bold text-ink-primary truncate">
                        {day.letter.song.title} — {day.letter.song.artist}
                      </p>
                      <p className="text-xs text-ink-secondary">{day.letter.song.note}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {day.letter.song.url && (
                      <a
                        href={day.letter.song.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 inline-flex items-center rounded-full bg-white border border-[var(--border-subtle)] text-xs font-bold text-ink-primary hover:bg-pastel-vanilla/60"
                      >
                        Escuchar
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenLetter(day);
                      }}
                      className="min-h-[40px] px-3.5 rounded-full bg-white border border-[var(--border-subtle)] text-xs font-bold text-ink-primary hover:bg-pastel-rose/40 cursor-pointer"
                    >
                      Ver carta
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Vista ampliada limpia (sin texto sobre la foto) */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#3B2E38]/82 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxSrc(null);
          }}
        >
          <div className="flex flex-col items-center gap-3 max-w-[94vw] max-h-[92dvh]">
            <div className="flex items-center justify-between w-full gap-2">
              <button
                type="button"
                onClick={() => {
                  const targetDay = lightboxSrc.day;
                  setLightboxSrc(null);
                  onClose();
                  onOpenLetter(targetDay);
                }}
                className="min-h-[42px] px-4 rounded-full bg-canvas border border-[var(--border-subtle)] text-xs font-bold text-ink-primary shadow-elevated cursor-pointer"
              >
                Ir a la carta del Día {lightboxSrc.day.day}
              </button>
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                className="w-11 h-11 rounded-full bg-canvas border border-[var(--border-subtle)] shadow-elevated flex items-center justify-center text-ink-primary cursor-pointer"
                aria-label="Cerrar foto"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6L18 18M18 6L6 18" stroke="#3B2E38" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <img
              src={lightboxSrc.src}
              alt={lightboxSrc.alt}
              className="max-h-[80dvh] max-w-[92vw] object-contain rounded-[16px] shadow-elevated bg-canvas"
            />
          </div>
        </div>
      )}
    </div>
  );
};

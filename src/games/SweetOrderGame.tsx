import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import anime from 'animejs';
import type { MiniGameProps, SpecificMiniGameConfig } from './types';
import { PixelSprite, type PixelSpriteKind } from './pixelSprites';
import { triggerParticleBurst } from '../animations/particleBurst';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { playGentleNudge, playMusicBoxNote } from '../utils/cozyAudio';

type OrderConfig = SpecificMiniGameConfig<'order'>;

interface TreatDef {
  id: string;
  label: string;
  kind: PixelSpriteKind;
  bg: string;
  accent: string;
}

const TREATS: TreatDef[] = [
  { id: 'icecream', label: 'Helado', kind: 'pixel-icecream', bg: '#FDF1F6', accent: '#C86D88' },
  { id: 'mug', label: 'Dulce', kind: 'pixel-mug', bg: '#FFF4EC', accent: '#C47A53' },
  { id: 'star', label: 'Estrella', kind: 'pixel-star', bg: '#FFFBE9', accent: '#A68436' },
  { id: 'flower', label: 'Flor', kind: 'pixel-flower', bg: '#EFFBF6', accent: '#4A8B74' },
  { id: 'gift', label: 'Regalo', kind: 'pixel-gift', bg: '#F5F1FD', accent: '#7D69AC' },
  { id: 'heart', label: 'Corazón', kind: 'pixel-heart', bg: '#FDF1F6', accent: '#C86D88' },
];

function buildOrders(rounds: number): TreatDef[][] {
  const result: TreatDef[][] = [];
  for (let r = 0; r < rounds; r += 1) {
    const copy = [...TREATS];
    const order: TreatDef[] = [];
    for (let k = 0; k < 3; k += 1) {
      const idx = Math.floor(Math.random() * copy.length);
      order.push(copy.splice(idx, 1)[0]);
    }
    result.push(order);
  }
  return result;
}

export const SweetOrderGame: React.FC<MiniGameProps<OrderConfig>> = ({
  config,
  onComplete,
  assistRequested,
}) => {
  const reducedMotion = useReducedMotion();
  const totalRounds = Math.min(Math.max(config.rounds, 2), 4);
  const orders = useMemo(() => buildOrders(totalRounds), [totalRounds]);

  const [roundIdx, setRoundIdx] = useState<number>(0);
  const [servedCount, setServedCount] = useState<number>(0);
  const [status, setStatus] = useState<string>('Sirve los 3 detalles del pedido en orden');

  const trayRef = useRef<HTMLDivElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const completedRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);

  const currentOrder = orders[roundIdx] ?? orders[0];

  const finishOrder = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setStatus('¡Todos los pedidos servidos!');
    const t = window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 140 : 540);
    timersRef.current.push(t);
  }, [onComplete, reducedMotion]);

  useEffect(() => {
    if (assistRequested && !completedRef.current) {
      finishOrder();
    }
  }, [assistRequested, finishOrder]);

  useEffect(() => {
    const tray = trayRef.current;
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
      if (tray) anime.remove(tray);
      Object.values(btnRefs.current).forEach((b) => {
        if (b) anime.remove(b);
      });
    };
  }, []);

  const handlePickTreat = (treat: TreatDef) => {
    if (completedRef.current) return;
    const expected = currentOrder[servedCount];
    const btn = btnRefs.current[treat.id];

    if (expected && treat.id === expected.id) {
      const nextServed = servedCount + 1;
      playMusicBoxNote(roundIdx * 2 + nextServed);
      setServedCount(nextServed);

      if (btn && !reducedMotion) {
        anime.remove(btn);
        anime({
          targets: btn,
          scale: [0.92, 1.08, 1],
          duration: 260,
          easing: 'spring(1, 80, 12, 0)',
        });
      }

      triggerParticleBurst({
        originEl: trayRef.current,
        count: 7,
        reducedMotion,
        variant: 'pixel',
      });

      if (nextServed >= currentOrder.length) {
        if (roundIdx + 1 >= totalRounds) {
          finishOrder();
        } else {
          setStatus('¡Pedido listo! Viene el siguiente');
          const t = window.setTimeout(() => {
            setRoundIdx((r) => r + 1);
            setServedCount(0);
            setStatus('Sirve los 3 detalles del pedido en orden');
          }, 480);
          timersRef.current.push(t);
        }
      } else {
        setStatus(`¡Bien! Falta ${currentOrder.length - nextServed}`);
      }
      return;
    }

    playGentleNudge();
    setStatus(`Toca "${expected?.label ?? 'el siguiente'}" para completar la bandeja`);
    if (btn && !reducedMotion) {
      anime.remove(btn);
      anime({
        targets: btn,
        translateX: [0, -5, 5, -3, 0],
        duration: 300,
        easing: 'easeOutElastic(1, .6)',
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-sm mx-auto">
      <p className="text-xs sm:text-sm text-ink-secondary text-center">{config.prompt}</p>

      <div className="flex items-center justify-between w-full px-1 gap-2">
        <span className="font-pixel text-[11px] sm:text-xs font-bold text-ink-primary truncate">
          {status}
        </span>
        <span className="font-pixel text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[var(--border-subtle)] text-ink-primary shrink-0">
          Pedido {roundIdx + 1} / {totalRounds}
        </span>
      </div>

      {/* Ticket de pedido superior + Bandeja */}
      <div
        ref={trayRef}
        className="pixel-stage w-full rounded-[16px] p-3 flex items-center justify-center gap-2.5"
      >
        {currentOrder.map((item, idx) => {
          const isDone = idx < servedCount;
          const isCurrent = idx === servedCount;
          return (
            <div
              key={`${roundIdx}-${item.id}-${idx}`}
              style={{
                backgroundColor: isDone ? '#D7F2E8' : isCurrent ? '#FDF2C8' : '#FFFFFF',
                borderColor: isDone ? '#4A8B74' : isCurrent ? item.accent : 'rgba(110,91,104,0.25)',
              }}
              className={`w-[78px] min-h-[68px] rounded-[14px] border-2 p-1.5 flex flex-col items-center justify-center gap-1 transition-all ${
                isCurrent ? 'scale-[1.04]' : isDone ? 'opacity-90' : 'border-dashed opacity-70'
              }`}
            >
              <PixelSprite kind={item.kind} size={26} accentColor={item.accent} />
              <span className="font-pixel text-[10.5px] font-bold text-ink-primary leading-none">
                {isDone ? 'OK' : item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Despensa pastel de 6 botones */}
      <div className="grid grid-cols-3 gap-2 w-full">
        {TREATS.map((treat) => (
          <button
            key={treat.id}
            ref={(el) => {
              btnRefs.current[treat.id] = el;
            }}
            type="button"
            onClick={() => handlePickTreat(treat)}
            style={{ backgroundColor: treat.bg }}
            className="pixel-btn min-h-[54px] px-2 py-1.5 rounded-[14px] flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            aria-label={`Servir ${treat.label}`}
          >
            <PixelSprite kind={treat.kind} size={24} accentColor={treat.accent} />
            <span className="font-pixel text-[11px] font-bold text-ink-primary leading-none">
              {treat.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { PixelSprite, type PixelSpriteKind } from '../../games/pixelSprites';
import type { SvgSceneType } from '../../types/advent';

interface LetterScene3DProps {
  sceneType: SvgSceneType;
  accentColor: string;
  fillPastel: string;
  containerRef: React.RefObject<HTMLDivElement>;
}

const INK = '#3B2E38';

const FloatingSparklesLayer: React.FC<{ accentColor: string }> = ({ accentColor }) => (
  <svg
    viewBox="0 0 140 108"
    className="absolute inset-0 w-full h-full pointer-events-none"
    style={{ transform: 'translateZ(20px)' }}
    aria-hidden="true"
  >
    <path
      className="svg-blink-item"
      style={{ transformOrigin: '20px 24px' }}
      d="M20 17L21.7 22.3L27 24L21.7 25.7L20 31L18.3 25.7L13 24L18.3 22.3L20 17Z"
      fill="#FDF2C8"
      stroke={accentColor}
      strokeWidth="1"
    />
    <path
      className="svg-blink-item"
      style={{ transformOrigin: '122px 28px' }}
      d="M122 22L123.3 26.7L128 28L123.3 29.3L122 34L120.7 29.3L116 28L120.7 26.7L122 22Z"
      fill="#E5DCFA"
      stroke={accentColor}
      strokeWidth="1"
    />
    <circle className="svg-float-item" cx="116" cy="78" r="2.8" fill="#F9D8E6" />
    <circle className="svg-float-item" cx="24" cy="74" r="2.4" fill="#D7F2E8" />
  </svg>
);

const ArcadeCube3D: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const faces: Array<{ transform: string; bg: string; kind: PixelSpriteKind }> = [
    { transform: 'rotateY(0deg) translateZ(29px)', bg: '#E5DCFA', kind: 'pixel-controller' },
    { transform: 'rotateY(90deg) translateZ(29px)', bg: '#F9D8E6', kind: 'pixel-heart' },
    { transform: 'rotateY(180deg) translateZ(29px)', bg: '#FDF2C8', kind: 'pixel-star' },
    { transform: 'rotateY(-90deg) translateZ(29px)', bg: '#D7F2E8', kind: 'pixel-cat' },
    { transform: 'rotateX(90deg) translateZ(29px)', bg: '#FDE2CF', kind: 'pixel-dog' },
    { transform: 'rotateX(-90deg) translateZ(29px)', bg: '#FFF8F2', kind: 'pixel-gift' },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center preserve-3d">
      <div
        className="scene-3d-rotor relative w-[58px] h-[58px] preserve-3d"
        style={{ transform: 'rotateX(-20deg) rotateY(25deg)' }}
      >
        {faces.map((face, idx) => (
          <div
            key={idx}
            style={{
              transform: face.transform,
              backgroundColor: face.bg,
              borderColor: accentColor,
            }}
            className="absolute inset-0 rounded-[12px] border-2 shadow-soft flex items-center justify-center"
          >
            <PixelSprite kind={face.kind} size={28} accentColor={accentColor} />
          </div>
        ))}
      </div>
    </div>
  );
};

const CrystalPrism3D: React.FC<{ accentColor: string; fillPastel: string }> = ({
  accentColor,
  fillPastel,
}) => {
  const planes = [0, 45, 90, 135];
  return (
    <div className="relative w-full h-full flex items-center justify-center preserve-3d">
      <div className="scene-carousel-rotor relative w-[74px] h-[74px] preserve-3d flex items-center justify-center">
        {planes.map((deg) => (
          <div
            key={deg}
            style={{
              transform: `rotateY(${deg}deg)`,
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg width="68" height="76" viewBox="0 0 68 76" fill="none">
              <polygon
                points="34,4 62,34 34,72 6,34"
                fill={fillPastel}
                fillOpacity="0.48"
                stroke={accentColor}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line x1="6" y1="34" x2="62" y2="34" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.4" />
            </svg>
          </div>
        ))}
        {/* Medallón central 15 */}
        <div
          style={{
            backgroundColor: '#FFFDF9',
            borderColor: accentColor,
            transform: 'translateZ(18px)',
          }}
          className="w-10 h-10 rounded-full border-2 shadow-soft flex items-center justify-center"
        >
          <span className="font-serif text-base font-bold text-ink-primary">15</span>
        </div>
      </div>
    </div>
  );
};

const ChristmasCarousel3D: React.FC<{ accentColor: string }> = ({ accentColor }) => {
  const charms: Array<{ deg: number; bg: string; kind: PixelSpriteKind }> = [
    { deg: 0, bg: '#F9D8E6', kind: 'pixel-heart' },
    { deg: 90, bg: '#FDF2C8', kind: 'pixel-star' },
    { deg: 180, bg: '#D7F2E8', kind: 'pixel-gift' },
    { deg: 270, bg: '#E5DCFA', kind: 'pixel-envelope' },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center preserve-3d">
      {/* Estrella dorada central */}
      <div
        style={{ backgroundColor: '#FDF2C8', borderColor: '#A68436' }}
        className="w-11 h-11 rounded-full border-2 shadow-soft flex items-center justify-center z-10"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5L14.6 8.8L21.5 9.5L16.2 14L17.8 20.8L12 17.2L6.2 20.8L7.8 14L2.5 9.5L9.4 8.8L12 2.5Z"
            fill={accentColor}
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Carrusel CSS 3D orbitando alrededor */}
      <div
        className="scene-carousel-rotor absolute inset-0 flex items-center justify-center preserve-3d"
        style={{ transform: 'rotateX(-12deg)' }}
      >
        {charms.map((item) => (
          <div
            key={item.deg}
            style={{
              transform: `rotateY(${item.deg}deg) translateZ(46px)`,
              backgroundColor: item.bg,
              borderColor: accentColor,
            }}
            className="absolute w-9 h-9 rounded-[11px] border-2 shadow-soft flex items-center justify-center"
          >
            <PixelSprite kind={item.kind} size={22} accentColor={accentColor} />
          </div>
        ))}
      </div>
    </div>
  );
};

const LayeredSvgArtwork: React.FC<{
  sceneType: SvgSceneType;
  accentColor: string;
  fillPastel: string;
}> = ({ sceneType, accentColor, fillPastel }) => {
  switch (sceneType) {
    case 'drawing-heart':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Sombra volumétrica trasera */}
          <path
            d="M74 90C74 90 34 64 34 40C34 28 43 19 55 19C62 19 68 22.5 74 29C80 22.5 86 19 93 19C105 19 114 28 114 40C114 64 74 90 74 90Z"
            fill={accentColor}
            fillOpacity="0.18"
          />
          <g className="svg-pulse-item" style={{ transformOrigin: '70px 54px' }}>
            <path
              className="svg-draw-path"
              d="M70 87C70 87 30 61 30 37C30 25 39 16 51 16C58 16 64.5 19.8 70 26.2C75.5 19.8 82 16 89 16C101 16 110 25 110 37C110 61 70 87 70 87Z"
              fill={fillPastel}
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Facetas 3D origami */}
            <path d="M70 26.2L70 87" stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.5" />
            <path d="M44 26C39 30 38 38 41 44" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
            <path
              className="svg-draw-path"
              d="M70 73C70 73 43 55 43 39C43 32 48.5 26.5 55.5 26.5C60.5 26.5 65.5 29.8 70 35C74.5 29.8 79.5 26.5 84.5 26.5C91.5 26.5 97 32 97 39C97 55 70 73 70 73Z"
              fill="none"
              stroke={INK}
              strokeWidth="1.4"
            />
          </g>
        </svg>
      );

    case 'icecream-swirl':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Barquilla 3D con trama */}
          <path
            className="svg-draw-path"
            d="M50 56L70 96L90 56Z"
            fill="#FDE2CF"
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M58 60L70 86M82 60L70 86M56 68H84" stroke="#C47A53" strokeOpacity="0.45" strokeWidth="1.4" />
          {/* Bola inferior menta */}
          <circle className="svg-draw-path" cx="58" cy="48" r="15" fill="#D7F2E8" stroke={INK} strokeWidth="2" />
          <circle className="svg-draw-path" cx="82" cy="48" r="15" fill="#FDF2C8" stroke={INK} strokeWidth="2" />
          {/* Bola superior fresa con brillo */}
          <g className="svg-float-item">
            <circle className="svg-draw-path" cx="70" cy="34" r="16" fill="#F9D8E6" stroke={accentColor} strokeWidth="2.2" />
            <path d="M61 28C63 24 67 23 70 23" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            {/* Cereza / corazoncito arriba */}
            <circle cx="70" cy="16" r="5" fill={accentColor} stroke={INK} strokeWidth="1.5" />
            <path d="M70 11C72 7 76 6 79 8" stroke="#4A8B74" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>
        </svg>
      );

    case 'vinyl-turntable':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Base isométrica pastel */}
          <rect x="24" y="34" width="92" height="58" rx="14" fill="#E5DCFA" stroke={INK} strokeWidth="2" />
          <rect className="svg-draw-path" x="24" y="24" width="92" height="58" rx="14" fill="#FFFDF9" stroke={INK} strokeWidth="2" />
          {/* Vinilo girando */}
          <g className="svg-spin-item" style={{ transformOrigin: '60px 53px' }}>
            <circle cx="60" cy="53" r="22" fill={INK} fillOpacity="0.88" />
            <circle cx="60" cy="53" r="16" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.2" fill="none" />
            <circle cx="60" cy="53" r="9" fill="#F9D8E6" stroke={accentColor} strokeWidth="1.8" />
            <path d="M56 53A4 4 0 0 1 60 49" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            <circle cx="60" cy="53" r="2.3" fill="#FFFDF9" />
          </g>
          {/* Brazo del tocadiscos */}
          <g className="svg-rock-item" style={{ transformOrigin: '101px 36px' }}>
            <circle cx="101" cy="36" r="5" fill={fillPastel} stroke={INK} strokeWidth="1.8" />
            <path d="M101 36L95 62L85 67" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
          {/* Notas flotando */}
          <path className="svg-rise-item" d="M36 22V10L46 8V19" stroke={accentColor} strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle className="svg-rise-item" cx="34" cy="22" r="2.6" fill={accentColor} />
        </svg>
      );

    case 'cinema-clapper':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Cuerpo 3D de la claqueta */}
          <rect x="36" y="46" width="72" height="46" rx="8" fill={fillPastel} stroke={INK} strokeWidth="2.1" />
          <rect className="svg-draw-path" x="32" y="42" width="72" height="46" rx="8" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" />
          {/* Líneas de escena */}
          <line x1="42" y1="58" x2="94" y2="58" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.8" />
          <line x1="42" y1="70" x2="80" y2="70" stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.8" />
          <path
            d="M84 74C84 74 78 70 78 66.5C78 64.5 79.5 63 81.3 63C82.4 63 83.4 63.6 84 64.6C84.6 63.6 85.6 63 86.7 63C88.5 63 90 64.5 90 66.5C90 70 84 74 84 74Z"
            fill={accentColor}
          />
          {/* Barra superior articulada */}
          <g className="svg-clap-item" style={{ transformOrigin: '34px 42px' }}>
            <rect x="32" y="27" width="72" height="14" rx="4" fill="#FDF2C8" stroke={INK} strokeWidth="2" />
            <path d="M44 27L38 41M60 27L54 41M76 27L70 41M92 27L86 41" stroke={accentColor} strokeWidth="3.2" />
          </g>
        </svg>
      );

    case 'tropical-juice':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Pitillo doblado */}
          <path className="svg-draw-path" d="M76 34L86 14L100 18" stroke={accentColor} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Rodaja de fruta pastel */}
          <circle cx="90" cy="36" r="11" fill="#FDF2C8" stroke={INK} strokeWidth="1.8" />
          <circle cx="90" cy="36" r="6" fill="#FDE2CF" />
          {/* Vaso 3D con capas de jugo */}
          <path d="M45 36H93L85 90C84.5 93 82 95 79 95H59C56 95 53.5 93 53 90L45 36Z" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M48 50H90L85 88C84.5 91 82.5 92.5 80 92.5H58C55.5 92.5 53.5 91 53 88L48 50Z" fill="#FDE2CF" />
          <path d="M51 68H87L85 88C84.5 91 82.5 92.5 80 92.5H58C55.5 92.5 53.5 91 53 88L51 68Z" fill="#F9D8E6" fillOpacity="0.85" />
          <ellipse cx="69" cy="36" rx="24" ry="5.5" fill="#FFF8F2" stroke={INK} strokeWidth="1.8" />
          {/* Burbujas subiendo */}
          <circle className="svg-rise-item" cx="62" cy="72" r="3" fill="#FFFFFF" />
          <circle className="svg-rise-item" cx="74" cy="64" r="2.5" fill="#FFFFFF" />
          <circle className="svg-rise-item" cx="68" cy="54" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'streak-flame':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Aro orbital suave */}
          <ellipse cx="70" cy="84" rx="34" ry="8" fill="#F9D8E6" fillOpacity="0.55" stroke={accentColor} strokeDasharray="4 4" strokeWidth="1.4" />
          {/* Llama pastel 3D por capas */}
          <g className="svg-pulse-item" style={{ transformOrigin: '70px 76px' }}>
            <path
              className="svg-draw-path"
              d="M70 14C86 30 98 46 95 66C92 81 82 90 70 90C58 90 48 81 45 66C42 49 52 34 58 26C58 34 62 36 64 36C64 26 66 20 70 14Z"
              fill="#FDE2CF"
              stroke={accentColor}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M70 34C80 46 86 56 84 70C82 80 76 86 70 86C64 86 58 80 56 70C54 58 62 46 70 34Z"
              fill="#F9D8E6"
            />
            <path
              d="M70 54C75 61 78 67 77 74C76 79 73 83 70 83C67 83 64 79 63 74C62 67 65 61 70 54Z"
              fill="#FDF2C8"
            />
          </g>
          {/* Corazoncitos subiendo */}
          <circle className="svg-rise-item" cx="46" cy="36" r="3" fill={accentColor} />
          <circle className="svg-rise-item" cx="96" cy="32" r="3.5" fill="#7D69AC" />
        </svg>
      );

    case 'crescent-cradle':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          <g className="svg-rock-item" style={{ transformOrigin: '70px 54px' }}>
            {/* Luna esculpida 3D */}
            <path
              className="svg-draw-path"
              d="M84 78C61 78 44 61 44 39C44 27 49 17 57 11C38 15 24 32 24 52C24 75 43 94 66 94C84 94 99 83 105 67C99 74 92 78 84 78Z"
              fill="#FDF2C8"
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M36 42C34 55 39 68 49 76" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
            {/* Estrellita colgando de la punta */}
            <line x1="94" y1="68" x2="94" y2="82" stroke={accentColor} strokeWidth="1.5" />
            <path
              className="svg-blink-item"
              style={{ transformOrigin: '94px 86px' }}
              d="M94 79L96 84L101 86L96 88L94 93L92 88L87 86L92 84L94 79Z"
              fill="#E5DCFA"
              stroke={INK}
              strokeWidth="1.2"
            />
          </g>
          {/* Nubecita pastel flotando */}
          <path
            className="svg-float-item"
            d="M78 46H108C113 46 116 42 116 38C116 34 113 31 109 31C108 26 103 22 97 22C91 22 86 26 85 31C80 31 76 35 76 39C76 43 77 46 78 46Z"
            fill="#FFFFFF"
            stroke={accentColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sushi-bento':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Bandeja isométrica */}
          <rect x="24" y="54" width="92" height="34" rx="10" fill="#FDE2CF" stroke={INK} strokeWidth="2.1" />
          <rect x="24" y="46" width="92" height="34" rx="10" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" />
          {/* 2 roles de sushi 3D */}
          <g className="svg-float-item">
            <rect x="38" y="42" width="26" height="20" rx="8" fill={INK} fillOpacity="0.85" />
            <ellipse cx="51" cy="44" rx="13" ry="7" fill="#FFFDF9" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="51" cy="44" rx="6" ry="3.2" fill="#F9D8E6" stroke={accentColor} strokeWidth="1.2" />
          </g>
          <g className="svg-float-item">
            <rect x="74" y="46" width="26" height="20" rx="8" fill={INK} fillOpacity="0.85" />
            <ellipse cx="87" cy="48" rx="13" ry="7" fill="#FFFDF9" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="87" cy="48" rx="6" ry="3.2" fill="#D7F2E8" stroke="#4A8B74" strokeWidth="1.2" />
          </g>
          {/* Palillos pastel levantándose */}
          <g className="svg-rock-item" style={{ transformOrigin: '108px 24px' }}>
            <line x1="68" y1="30" x2="114" y2="18" stroke="#C47A53" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="72" y1="36" x2="116" y2="27" stroke="#C47A53" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'open-storybook':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Tapa inferior */}
          <path d="M22 82Q70 72 118 82L114 88Q70 79 26 88Z" fill={accentColor} fillOpacity="0.45" />
          {/* Páginas abiertas 3D */}
          <path
            className="svg-draw-path"
            d="M24 44Q48 36 70 46V84Q48 74 24 82Z"
            fill="#FFFDF9"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            className="svg-draw-path"
            d="M116 44Q92 36 70 46V84Q92 74 116 82Z"
            fill="#FFF8F2"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="34" y1="56" x2="58" y2="54" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="34" y1="65" x2="58" y2="63" stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="82" y1="54" x2="106" y2="56" stroke={accentColor} strokeOpacity="0.45" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="82" y1="63" x2="106" y2="65" stroke={accentColor} strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" />
          {/* Estrellas saliendo del libro */}
          <path className="svg-rise-item" d="M70 12L73 21L82 24L73 27L70 36L67 27L58 24L67 21L70 12Z" fill="#FDF2C8" stroke={accentColor} strokeWidth="1.6" />
          <circle className="svg-rise-item" cx="50" cy="28" r="3.5" fill="#E5DCFA" />
          <circle className="svg-rise-item" cx="92" cy="26" r="3.5" fill="#F9D8E6" />
        </svg>
      );

    case 'artist-easel':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Patas del caballete 3D */}
          <line x1="56" y1="74" x2="42" y2="98" stroke="#C47A53" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="84" y1="74" x2="98" y2="98" stroke="#C47A53" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="70" y1="14" x2="70" y2="94" stroke="#C47A53" strokeWidth="2.8" strokeLinecap="round" />
          {/* Lienzo pastel */}
          <rect className="svg-draw-path" x="38" y="22" width="64" height="50" rx="8" fill="#FFFDF9" stroke={INK} strokeWidth="2.2" />
          {/* Corazón pintado en el lienzo */}
          <path
            className="svg-pulse-item"
            style={{ transformOrigin: '70px 47px' }}
            d="M70 61C70 61 53 50 53 40.5C53 35.5 56.8 32 61.5 32C64.6 32 67.5 33.7 70 36.8C72.5 33.7 75.4 32 78.5 32C83.2 32 87 35.5 87 40.5C87 50 70 61 70 61Z"
            fill="#F9D8E6"
            stroke={accentColor}
            strokeWidth="2"
          />
          {/* Pincel flotando */}
          <g className="svg-rock-item" style={{ transformOrigin: '104px 42px' }}>
            <line x1="94" y1="54" x2="114" y2="26" stroke="#7D69AC" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="92" cy="57" r="4" fill="#FDF2C8" stroke={INK} strokeWidth="1.4" />
          </g>
        </svg>
      );

    case 'retro-tv':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Antenas conejo moviéndose */}
          <g className="svg-rock-item" style={{ transformOrigin: '70px 30px' }}>
            <line x1="62" y1="30" x2="48" y2="12" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="78" y1="30" x2="92" y2="12" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="48" cy="12" r="3.2" fill="#F9D8E6" stroke={INK} strokeWidth="1.4" />
            <circle cx="92" cy="12" r="3.2" fill="#E5DCFA" stroke={INK} strokeWidth="1.4" />
          </g>
          {/* Carcasa 3D pastel */}
          <rect x="28" y="34" width="88" height="58" rx="14" fill={fillPastel} stroke={INK} strokeWidth="2.1" />
          <rect className="svg-draw-path" x="24" y="30" width="88" height="58" rx="14" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" />
          {/* Pantalla */}
          <rect x="33" y="39" width="54" height="40" rx="9" fill="#E5DCFA" stroke={INK} strokeWidth="1.8" />
          <path
            className="svg-pulse-item"
            style={{ transformOrigin: '60px 59px' }}
            d="M60 69C60 69 49 62 49 55.5C49 52.5 51.4 50 54.5 50C56.5 50 58.4 51.2 60 53.2C61.6 51.2 63.5 50 65.5 50C68.6 50 71 52.5 71 55.5C71 62 60 69 60 69Z"
            fill="#F9D8E6"
            stroke={accentColor}
            strokeWidth="1.8"
          />
          {/* Perillas */}
          <circle cx="99" cy="49" r="5" fill="#FDF2C8" stroke={INK} strokeWidth="1.6" />
          <circle cx="99" cy="65" r="5" fill="#D7F2E8" stroke={INK} strokeWidth="1.6" />
        </svg>
      );

    case 'golden-arepa':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Vaporcito cálido */}
          <path className="svg-rise-item" d="M52 34C49 28 54 22 51 16" stroke={accentColor} strokeWidth="2" strokeLinecap="round" fill="none" />
          <path className="svg-rise-item" d="M70 30C67 24 72 18 69 12" stroke={accentColor} strokeWidth="2" strokeLinecap="round" fill="none" />
          <path className="svg-rise-item" d="M88 34C85 28 90 22 87 16" stroke={accentColor} strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Platito */}
          <ellipse cx="70" cy="84" rx="46" ry="12" fill="#FFFDF9" stroke={INK} strokeWidth="2" />
          {/* Arepa 3D gordita dorada */}
          <ellipse cx="70" cy="68" rx="34" ry="20" fill="#FDE2CF" stroke={INK} strokeWidth="2.2" />
          <ellipse className="svg-draw-path" cx="70" cy="63" rx="33" ry="18" fill="#FDF2C8" stroke={INK} strokeWidth="2.1" />
          {/* Rayitas del budare */}
          <path d="M52 57C57 54 63 54 68 56M74 66C80 65 86 62 90 59" stroke="#C47A53" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
          {/* Cuadrito de mantequilla derritiéndose */}
          <rect
            className="svg-pulse-item"
            style={{ transformOrigin: '70px 60px' }}
            x="61"
            y="53"
            width="18"
            height="12"
            rx="3"
            fill="#FFFDF9"
            stroke="#A68436"
            strokeWidth="1.8"
          />
        </svg>
      );

    case 'soundwave-envelope':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Barras de nota de voz arriba */}
          {[42, 53, 64, 75, 86, 97].map((bx, i) => (
            <rect
              key={bx}
              className="svg-bar-item"
              style={{ transformOrigin: `${bx + 2.5}px 38px` }}
              x={bx}
              y={i % 2 === 0 ? 16 : 22}
              width="5"
              height={i % 2 === 0 ? 22 : 16}
              rx="2.5"
              fill={i % 2 === 0 ? accentColor : '#F9D8E6'}
            />
          ))}
          {/* Casete pastel 3D */}
          <rect x="28" y="48" width="88" height="46" rx="10" fill="#E5DCFA" stroke={INK} strokeWidth="2" />
          <rect className="svg-draw-path" x="24" y="44" width="88" height="46" rx="10" fill="#FFFDF9" stroke={INK} strokeWidth="2" />
          <rect x="33" y="52" width="70" height="22" rx="6" fill={fillPastel} stroke={INK} strokeWidth="1.5" />
          <g className="svg-spin-item" style={{ transformOrigin: '50px 63px' }}>
            <circle cx="50" cy="63" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <line x1="50" y1="59" x2="50" y2="67" stroke={accentColor} strokeWidth="1.6" />
          </g>
          <g className="svg-spin-item" style={{ transformOrigin: '86px 63px' }}>
            <circle cx="86" cy="63" r="6" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <line x1="86" y1="59" x2="86" y2="67" stroke={accentColor} strokeWidth="1.6" />
          </g>
          <line x1="56" y1="63" x2="80" y2="63" stroke={accentColor} strokeWidth="2" />
        </svg>
      );

    case 'grad-planet':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Anillo orbital trasero */}
          <ellipse
            cx="70"
            cy="58"
            rx="50"
            ry="15"
            transform="rotate(-14 70 58)"
            fill="none"
            stroke="#A68436"
            strokeOpacity="0.45"
            strokeWidth="3"
          />
          {/* Esfera pastel 3D */}
          <circle className="svg-draw-path" cx="70" cy="56" r="24" fill="#D7F2E8" stroke={INK} strokeWidth="2.1" />
          <path d="M56 44C60 39 66 37 72 37" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
          {/* Birrete pequeño coronando el planeta */}
          <g className="svg-float-item">
            <polygon points="70,18 94,28 70,38 46,28" fill="#E5DCFA" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M90 29V42" stroke="#A68436" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="90" cy="44" r="3" fill="#FDF2C8" stroke="#A68436" strokeWidth="1.5" />
          </g>
          {/* Arco delantero del anillo */}
          <path
            d="M23 68C44 78 96 66 117 47"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'blooming-flower':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Envoltorio de ramo */}
          <polygon points="50,64 90,64 70,98" fill="#FDE2CF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M58 76H82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
          {/* Flores pastel por capas */}
          <g className="svg-pulse-item" style={{ transformOrigin: '70px 44px' }}>
            <circle cx="70" cy="24" r="12" fill="#F9D8E6" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="90" cy="38" r="12" fill="#E5DCFA" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="82" cy="58" r="11" fill="#D7F2E8" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="58" cy="58" r="11" fill="#FDF2C8" stroke={accentColor} strokeWidth="1.8" />
            <circle cx="50" cy="38" r="12" fill="#FDE2CF" stroke={accentColor} strokeWidth="1.8" />
            <circle className="svg-draw-path" cx="70" cy="43" r="11" fill="#FFFDF9" stroke={INK} strokeWidth="2" />
            <circle cx="70" cy="43" r="4" fill={accentColor} />
          </g>
        </svg>
      );

    case 'beach-sunwave':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Sol cálido flotando */}
          <g className="svg-pulse-item" style={{ transformOrigin: '100px 26px' }}>
            <circle cx="100" cy="26" r="12" fill="#FDF2C8" stroke="#A68436" strokeWidth="2" />
          </g>
          {/* Sombrilla de playa 3D */}
          <g className="svg-rock-item" style={{ transformOrigin: '60px 80px' }}>
            <line x1="60" y1="36" x2="60" y2="82" stroke="#C47A53" strokeWidth="3" strokeLinecap="round" />
            <path
              className="svg-draw-path"
              d="M28 50C32 30 46 22 60 22C74 22 88 30 92 50Z"
              fill="#F9D8E6"
              stroke={INK}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M60 22C50 32 48 40 48 50M60 22C70 32 72 40 72 50" stroke="#FFFDF9" strokeWidth="2.2" fill="none" />
          </g>
          {/* Olas menta 3D */}
          <path
            className="svg-float-item"
            d="M18 82Q34 72 50 82T82 82T114 82L122 92H18Z"
            fill="#D7F2E8"
            stroke="#4A8B74"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pet-duo':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Corazón central flotando entre ambos */}
          <path
            className="svg-pulse-item"
            style={{ transformOrigin: '70px 28px' }}
            d="M70 38C70 38 61 32 61 26.5C61 23.8 63 22 65.5 22C67.3 22 68.8 23 70 24.8C71.2 23 72.7 22 74.5 22C77 22 79 23.8 79 26.5C79 32 70 38 70 38Z"
            fill="#F9D8E6"
            stroke={accentColor}
            strokeWidth="1.8"
          />
          {/* Gatito pastel izquierda */}
          <g className="svg-rock-item" style={{ transformOrigin: '44px 68px' }}>
            <polygon points="28,50 32,36 42,46" fill="#F9D8E6" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            <polygon points="60,50 56,36 46,46" fill="#F9D8E6" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="44" cy="64" r="19" fill="#FFFDF9" stroke={INK} strokeWidth="2" />
            <path d="M36 62Q39 59 42 62M46 62Q49 59 52 62" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />
            <circle cx="44" cy="67" r="2" fill={accentColor} />
            <circle cx="34" cy="67" r="3" fill="#F9D8E6" />
            <circle cx="54" cy="67" r="3" fill="#F9D8E6" />
          </g>
          {/* Perrito pastel derecha */}
          <g className="svg-rock-item" style={{ transformOrigin: '96px 68px' }}>
            <ellipse cx="77" cy="62" rx="6" ry="13" fill="#C47A53" fillOpacity="0.65" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="115" cy="62" rx="6" ry="13" fill="#C47A53" fillOpacity="0.65" stroke={INK} strokeWidth="1.8" />
            <circle cx="96" cy="64" r="19" fill="#FDE2CF" stroke={INK} strokeWidth="2" />
            <ellipse cx="96" cy="70" rx="9" ry="7" fill="#FFFDF9" />
            <circle cx="90" cy="60" r="2.2" fill={INK} />
            <circle cx="102" cy="60" r="2.2" fill={INK} />
            <ellipse cx="96" cy="67" rx="3" ry="2.2" fill={INK} />
          </g>
        </svg>
      );

    case 'bouncing-gift':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Caja 3D */}
          <rect x="38" y="48" width="64" height="44" rx="9" fill={fillPastel} stroke={INK} strokeWidth="2.1" />
          <rect x="65" y="48" width="10" height="44" fill={accentColor} fillOpacity="0.55" />
          {/* Estrellas asomando */}
          <circle className="svg-rise-item" cx="56" cy="40" r="3" fill="#FDF2C8" stroke={accentColor} strokeWidth="1.2" />
          <circle className="svg-rise-item" cx="84" cy="38" r="3.5" fill="#F9D8E6" stroke={accentColor} strokeWidth="1.2" />
          {/* Tapa levantándose suavemente */}
          <g className="svg-clap-item" style={{ transformOrigin: '34px 48px' }}>
            <rect className="svg-draw-path" x="32" y="34" width="76" height="15" rx="6" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" />
            <path
              d="M70 34C61 20 45 22 49 32C51 35 61 34 70 34ZM70 34C79 20 95 22 91 32C89 35 79 34 70 34Z"
              fill={fillPastel}
              stroke={accentColor}
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      );

    case 'orbiting-hearts':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Órbitas inclinadas 3D */}
          <ellipse cx="70" cy="54" rx="46" ry="22" transform="rotate(-18 70 54)" fill="none" stroke={accentColor} strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.8" />
          <ellipse cx="70" cy="54" rx="46" ry="22" transform="rotate(18 70 54)" fill="none" stroke="#7D69AC" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.8" />
          {/* Corazón central */}
          <circle cx="70" cy="54" r="15" fill="#FDF2C8" stroke={accentColor} strokeWidth="2" />
          <path
            className="svg-pulse-item"
            style={{ transformOrigin: '70px 54px' }}
            d="M70 61C70 61 62 56 62 51.5C62 49.3 63.8 47.5 66 47.5C67.5 47.5 68.8 48.3 70 49.6C71.2 48.3 72.5 47.5 74 47.5C76.2 47.5 78 49.3 78 51.5C78 56 70 61 70 61Z"
            fill={accentColor}
          />
          {/* Dos esferas pastel orbitando */}
          <g className="svg-spin-item" style={{ transformOrigin: '70px 54px' }}>
            <circle cx="70" cy="18" r="8" fill="#F9D8E6" stroke={INK} strokeWidth="1.8" />
            <circle cx="70" cy="90" r="8" fill="#E5DCFA" stroke={INK} strokeWidth="1.8" />
          </g>
        </svg>
      );

    case 'polaroid-camera':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Foto Polaroid asomando por debajo */}
          <g className="svg-slide-photo">
            <rect x="48" y="66" width="44" height="34" rx="4" fill="#FFFDF9" stroke={INK} strokeWidth="1.8" />
            <rect x="53" y="70" width="34" height="21" rx="2" fill="#F9D8E6" />
            <path d="M70 86C70 86 64 82 64 78.5C64 76.8 65.4 75.5 67 75.5C68.2 75.5 69.2 76.2 70 77.2C70.8 76.2 71.8 75.5 73 75.5C74.6 75.5 76 76.8 76 78.5C76 82 70 86 70 86Z" fill={accentColor} />
          </g>
          {/* Cuerpo 3D de la cámara */}
          <rect x="30" y="24" width="84" height="54" rx="14" fill={fillPastel} stroke={INK} strokeWidth="2.1" />
          <rect className="svg-draw-path" x="26" y="20" width="84" height="54" rx="14" fill="#FFFDF9" stroke={INK} strokeWidth="2.1" />
          <rect x="27" y="42" width="82" height="10" fill={fillPastel} />
          {/* Lente central */}
          <circle cx="68" cy="47" r="16" fill="#E5DCFA" stroke={INK} strokeWidth="2.1" />
          <circle cx="68" cy="47" r="9" fill={INK} fillOpacity="0.85" />
          <circle cx="64" cy="43" r="3" fill="#FFFFFF" />
          {/* Flash parpadeando */}
          <rect className="svg-blink-item" style={{ transformOrigin: '94px 31px' }} x="86" y="27" width="14" height="8" rx="3" fill="#FDF2C8" stroke={INK} strokeWidth="1.5" />
        </svg>
      );

    case 'snow-globe':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          {/* Cúpula de cristal pastel */}
          <circle className="svg-draw-path" cx="70" cy="48" r="34" fill="#EFFBF6" fillOpacity="0.85" stroke={INK} strokeWidth="2.1" />
          {/* Pino pastel dentro */}
          <polygon points="70,28 54,54 86,54" fill="#D7F2E8" stroke="#4A8B74" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="70,40 50,68 90,68" fill="#D7F2E8" stroke="#4A8B74" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="70" cy="26" r="4" fill="#FDF2C8" stroke="#A68436" strokeWidth="1.4" />
          {/* Copitos cayendo suavemente */}
          <circle className="svg-rise-item" cx="52" cy="36" r="2.6" fill="#FFFFFF" stroke={accentColor} strokeWidth="0.9" />
          <circle className="svg-rise-item" cx="88" cy="40" r="2.6" fill="#FFFFFF" stroke={accentColor} strokeWidth="0.9" />
          <circle className="svg-rise-item" cx="62" cy="46" r="2.2" fill="#FFFFFF" />
          <circle className="svg-rise-item" cx="80" cy="52" r="2.2" fill="#FFFFFF" />
          {/* Brillo cristal */}
          <path d="M48 34C52 24 60 20 68 19" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.9" />
          {/* Pedestal 3D */}
          <path d="M40 78H100L106 94H34Z" fill="#FDE2CF" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <rect x="54" y="83" width="32" height="6" rx="3" fill="#FDF2C8" stroke="#A68436" strokeWidth="1.2" />
        </svg>
      );

    // Escenas clásicas mejoradas en volumen 3D para compatibilidad completa
    case 'steaming-mug':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          <path className="svg-rise-item" d="M52 30C49 24 54 19 51 13" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
          <path className="svg-rise-item" d="M68 27C65 21 71 16 67 10" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
          <path className="svg-rise-item" d="M84 30C81 24 86 19 83 13" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
          <path className="svg-draw-path" d="M42 40H92V67C92 78 83 86 72 86H62C51 86 42 78 42 67V40Z" fill={fillPastel} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path className="svg-draw-path" d="M92 48H99C104 48 108 52 108 57C108 62 104 66 99 66H92" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <ellipse cx="67" cy="40" rx="25" ry="5" fill="#FFFDF9" stroke={INK} strokeWidth="1.8" />
        </svg>
      );

    case 'floating-stars':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          <path className="svg-draw-path svg-float-item" d="M70 16L76.5 36L96 38.5L81.5 51.5L85.5 72L70 61.5L54.5 72L58.5 51.5L44 38.5L63.5 36L70 16Z" fill={fillPastel} stroke={accentColor} strokeWidth="2.2" strokeLinejoin="round" />
          <path className="svg-float-item" d="M32 54L35 61L42 64L35 67L32 74L29 67L22 64L29 61L32 54Z" fill="#FDF2C8" stroke={INK} strokeWidth="1.5" />
          <path className="svg-float-item" d="M108 54L111 61L118 64L111 67L108 74L105 67L98 64L105 61L108 54Z" fill="#E5DCFA" stroke={INK} strokeWidth="1.5" />
        </svg>
      );

    case 'spinning-snowflake':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          <g className="svg-spin-item" style={{ transformOrigin: '70px 54px' }}>
            <line className="svg-draw-path" x1="70" y1="16" x2="70" y2="92" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
            <line className="svg-draw-path" x1="32" y1="54" x2="108" y2="54" stroke={accentColor} strokeWidth="2.6" strokeLinecap="round" />
            <line className="svg-draw-path" x1="43" y1="27" x2="97" y2="81" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <line className="svg-draw-path" x1="97" y1="27" x2="43" y2="81" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="70" cy="54" r="10" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
          </g>
        </svg>
      );

    case 'music-notes':
      return (
        <svg viewBox="0 0 140 108" className="w-full h-full" aria-hidden="true">
          <path className="svg-draw-path" d="M24 76C48 64 92 84 116 68" fill="none" stroke="rgba(110, 91, 104, 0.35)" strokeWidth="2" strokeLinecap="round" />
          <g className="svg-float-item">
            <path className="svg-draw-path" d="M52 64V30L78 24V58" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="46" cy="65" rx="7" ry="5.5" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
            <ellipse cx="72" cy="59" rx="7" ry="5.5" fill={fillPastel} stroke={accentColor} strokeWidth="2" />
          </g>
          <g className="svg-float-item">
            <path className="svg-draw-path" d="M96 54V28L109 31" fill="none" stroke={accentColor} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <ellipse cx="90" cy="55" rx="6" ry="4.5" fill="#FDF2C8" stroke={INK} strokeWidth="1.8" />
          </g>
        </svg>
      );

    case 'arcade-cube':
    case 'crystal-prism':
    case 'christmas-carousel':
      return null;
  }
};

export const LetterScene3D: React.FC<LetterScene3DProps> = ({
  sceneType,
  accentColor,
  fillPastel,
  containerRef,
}) => {
  return (
    <div
      ref={containerRef}
      className="perspective-1000 relative w-36 h-28 mx-auto flex flex-col items-center justify-center select-none"
    >
      <div className="scene-3d-body preserve-3d relative w-36 h-24 flex items-center justify-center">
        {sceneType === 'arcade-cube' ? (
          <ArcadeCube3D accentColor={accentColor} />
        ) : sceneType === 'crystal-prism' ? (
          <CrystalPrism3D accentColor={accentColor} fillPastel={fillPastel} />
        ) : sceneType === 'christmas-carousel' ? (
          <ChristmasCarousel3D accentColor={accentColor} />
        ) : (
          <LayeredSvgArtwork
            sceneType={sceneType}
            accentColor={accentColor}
            fillPastel={fillPastel}
          />
        )}

        <FloatingSparklesLayer accentColor={accentColor} />
      </div>

      {/* Sombra elíptica suave sincronizada en el suelo */}
      <div
        className="scene-3d-shadow w-20 h-2.5 rounded-full pointer-events-none -mt-1"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(92, 61, 82, 0.22) 0%, rgba(92, 61, 82, 0) 72%)',
        }}
        aria-hidden="true"
      />
    </div>
  );
};

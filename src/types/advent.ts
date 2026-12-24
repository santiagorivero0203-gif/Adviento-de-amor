export type PastelTheme = 'rose' | 'lavender' | 'peach' | 'mint' | 'vanilla';

export type SvgSceneType =
  | 'drawing-heart'
  | 'steaming-mug'
  | 'floating-stars'
  | 'bouncing-gift'
  | 'spinning-snowflake'
  | 'orbiting-hearts'
  | 'blooming-flower'
  | 'music-notes'
  | 'icecream-swirl'
  | 'vinyl-turntable'
  | 'cinema-clapper'
  | 'tropical-juice'
  | 'streak-flame'
  | 'crescent-cradle'
  | 'sushi-bento'
  | 'open-storybook'
  | 'artist-easel'
  | 'retro-tv'
  | 'golden-arepa'
  | 'soundwave-envelope'
  | 'grad-planet'
  | 'crystal-prism'
  | 'beach-sunwave'
  | 'pet-duo'
  | 'arcade-cube'
  | 'polaroid-camera'
  | 'snow-globe'
  | 'christmas-carousel';

export type MiniGameConfig =
  | { type: 'scratch'; hiddenPhrase: string; prompt: string }
  | { type: 'catch'; targetCount: number; charm: 'heart' | 'star' | 'flower'; prompt: string }
  | { type: 'memory'; pairs: number; prompt: string }
  | { type: 'constellation'; shape: 'heart' | 'star' | 'moon'; prompt: string }
  | { type: 'trivia'; question: string; options: string[]; correctIndex: number; hint: string }
  | { type: 'unscramble'; word: string; clue: string }
  | { type: 'lovemeter'; targetTaps: number; prompt: string }
  | { type: 'sweetstack'; targetScoops: number; prompt: string }
  | { type: 'melody'; rounds: number; prompt: string }
  | { type: 'pixelpaint'; pattern: 'heart' | 'flower'; prompt: string }
  | { type: 'claw'; targetPrizes: number; prompt: string }
  | { type: 'rhythm'; targetHits: number; prompt: string }
  | { type: 'pop'; targetPops: number; prompt: string }
  | { type: 'slidepuzzle'; prompt: string }
  | { type: 'peekaboo'; targetPets: number; prompt: string }
  | { type: 'bloom'; targetBlooms: number; prompt: string }
  | { type: 'order'; rounds: number; prompt: string }
  | { type: 'finale'; finalBadgeTitle: string; prompt: string };

export interface RomanticCoupon {
  code: string;
  title: string;
  description: string;
  validUntil: string;
}

export interface SongDedication {
  title: string;
  artist: string;
  note: string;
  url?: string;
}

export interface LetterPhoto {
  src: string;
  alt: string;
  caption?: string;
}

export interface AdventDay {
  day: number; // 1 a 24
  dateLabel: string; // Ej: "1 de Diciembre"
  boxHint: string; // Pista corta de 2-4 palabras visible en la cajita
  theme: PastelTheme;
  svgScene: SvgSceneType;
  miniGame: MiniGameConfig;
  letter: {
    greeting: string;
    title: string;
    paragraphs: string[];
    highlightQuote?: string;
    postscript?: string;
    signature: string;
    coupon?: RomanticCoupon;
    song?: SongDedication;
    photos?: LetterPhoto[];
  };
}

export type DayBoxStatus = 'locked' | 'ready' | 'opened';

export interface OpenedDayRecord {
  openedAt: string;
  stars: number;
  readCount: number;
}

export interface AdventProgressState {
  version: 1;
  openedDays: Record<number, OpenedDayRecord>;
  redeemedCoupons: Record<string, string>;
}

export interface CalendarConfig {
  recipientName: string;
  senderName: string;
  year: number;
  month: number; // 0-indexed (11 = Diciembre)
  welcomeSubtitle: string;
}

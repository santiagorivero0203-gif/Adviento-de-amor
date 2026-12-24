// Sintetizador ligero tipo caja de música / celesta con AudioContext nativo.
// Cero archivos externos, ganancia suave y persistencia en localStorage.

const SOUND_STORAGE_KEY = 'advent_cozy_sound_v1';

const PENTATONIC_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
const PAD_TONES: Record<0 | 1 | 2 | 3, number> = {
  0: 523.25, // Do5
  1: 659.25, // Mi5
  2: 783.99, // Sol5
  3: 880.0, // La5
};

let audioCtx: AudioContext | null = null;
let cachedEnabled: boolean | null = null;

function readInitialEnabled(): boolean {
  if (typeof window === 'undefined') {
    return true;
  }
  try {
    const raw = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === '0' || raw === 'false') {
      return false;
    }
    return true;
  } catch {
    return true;
  }
}

export function isCozySoundEnabled(): boolean {
  if (cachedEnabled === null) {
    cachedEnabled = readInitialEnabled();
  }
  return cachedEnabled;
}

export function setCozySoundEnabled(enabled: boolean): void {
  cachedEnabled = enabled;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? '1' : '0');
    } catch {
      // Silencioso en navegación privada con almacenamiento restringido.
    }
  }
  if (enabled) {
    playSoftTap();
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined' || !isCozySoundEnabled()) {
    return null;
  }

  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextCtor) {
    return null;
  }

  try {
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

interface ToneOptions {
  frequency: number;
  duration?: number;
  delay?: number;
  gainPeak?: number;
  overtoneRatio?: number;
}

function playCelestaTone({
  frequency,
  duration = 0.34,
  delay = 0,
  gainPeak = 0.05,
  overtoneRatio = 2,
}: ToneOptions): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const startTime = ctx.currentTime + delay;
    const oscMain = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const gainMain = ctx.createGain();
    const gainOver = ctx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(frequency, startTime);

    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(frequency * overtoneRatio, startTime);

    gainMain.gain.setValueAtTime(0.0001, startTime);
    gainMain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.015);
    gainMain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    gainOver.gain.setValueAtTime(0.0001, startTime);
    gainOver.gain.exponentialRampToValueAtTime(gainPeak * 0.24, startTime + 0.01);
    gainOver.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.6);

    oscMain.connect(gainMain);
    oscOver.connect(gainOver);
    gainMain.connect(ctx.destination);
    gainOver.connect(ctx.destination);

    oscMain.start(startTime);
    oscOver.start(startTime);
    oscMain.stop(startTime + duration + 0.02);
    oscOver.stop(startTime + duration + 0.02);
  } catch {
    // Evitar excepciones si el navegador bloquea el audio antes del primer gesto.
  }
}

export function playMusicBoxNote(stepIndex: number): void {
  const safeIndex = Math.max(0, stepIndex) % PENTATONIC_SCALE.length;
  playCelestaTone({
    frequency: PENTATONIC_SCALE[safeIndex],
    duration: 0.36,
    gainPeak: 0.052,
  });
}

export function playPadTone(padIndex: 0 | 1 | 2 | 3): void {
  playCelestaTone({
    frequency: PAD_TONES[padIndex],
    duration: 0.42,
    gainPeak: 0.058,
  });
}

export function playSoftTap(): void {
  playCelestaTone({
    frequency: 698.46, // Fa5 suave
    duration: 0.14,
    gainPeak: 0.036,
    overtoneRatio: 1.5,
  });
}

export function playGentleNudge(): void {
  playCelestaTone({
    frequency: 349.23, // Fa4 cálido
    duration: 0.18,
    gainPeak: 0.04,
    overtoneRatio: 1.5,
  });
  playCelestaTone({
    frequency: 293.66, // Re4 cálido
    duration: 0.24,
    delay: 0.11,
    gainPeak: 0.036,
    overtoneRatio: 1.5,
  });
}

export function playWaxSealOpen(): void {
  const harpNotes = [523.25, 659.25, 783.99, 987.77, 1046.5];
  harpNotes.forEach((freq, idx) => {
    playCelestaTone({
      frequency: freq,
      duration: 0.52,
      delay: idx * 0.07,
      gainPeak: 0.045 + idx * 0.003,
    });
  });
}

export function playCozyVictory(): void {
  const melody = [523.25, 659.25, 783.99, 1046.5];
  melody.forEach((freq, idx) => {
    playCelestaTone({
      frequency: freq,
      duration: idx === melody.length - 1 ? 0.65 : 0.28,
      delay: idx * 0.085,
      gainPeak: idx === melody.length - 1 ? 0.062 : 0.048,
    });
  });
}

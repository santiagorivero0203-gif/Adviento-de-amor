import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        pixel: ['"Pixelify Sans"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        canvas: 'var(--bg-canvas)',
        paper: 'var(--bg-paper)',
        surface: 'var(--bg-surface)',
        ink: {
          primary: 'var(--ink-primary)',
          secondary: 'var(--ink-secondary)',
        },
        pastel: {
          rose: 'var(--pastel-rose)',
          lavender: 'var(--pastel-lavender)',
          peach: 'var(--pastel-peach)',
          mint: 'var(--pastel-mint)',
          vanilla: 'var(--pastel-vanilla)',
        },
      },
      borderRadius: {
        card: 'var(--radius-card)',
        modal: 'var(--radius-modal)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        elevated: 'var(--shadow-elevated)',
      },
    },
  },
  plugins: [],
};

export default config;

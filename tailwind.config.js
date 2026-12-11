/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0c0c0c',
        'ink-soft': '#141416',
        paper: '#ece7dd',
        'paper-ink': '#1a1714',
        mist: '#d7e2ea',
        ember: '#ff5a1f',
        'ember-deep': '#c2410c',
      },
      fontFamily: {
        sans: ['Kanit', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Kanit', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-right': {
          '0%': { transform: 'translate3d(-50%, 0, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        'marquee-left': 'marquee-left 32s linear infinite',
        'marquee-right': 'marquee-right 36s linear infinite',
      },
    },
  },
  plugins: [],
};

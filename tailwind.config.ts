import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './data/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#E65100',
          light: '#FF9800',
          accent: '#FFD54F',
          surface: '#FFF8F2',
          muted: '#F7E4D1',
        },
      },
      boxShadow: {
        soft: '0 14px 45px rgba(0, 0, 0, 0.08)',
      },
      fontFamily: {
        sans: ['var(--font-hind)', 'var(--font-noto)', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};

export default config;

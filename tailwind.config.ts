import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FBF6EE',
          deep: '#F2E7D6',
        },
        espresso: {
          DEFAULT: '#2A1C12',
          soft: '#4A3526',
          faint: '#7A6553',
        },
        ember: {
          DEFAULT: '#B4551F',
          dark: '#8E4116',
          light: '#D97B3E',
        },
        sage: '#5C6B54',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;

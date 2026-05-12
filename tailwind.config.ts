import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFCF7',
          100: '#FBF6EE',
          200: '#F5EEE0',
          300: '#EDE2CC',
        },
        ink: {
          900: '#15101F',
          800: '#1F1830',
          700: '#2A2240',
          500: '#4A405E',
          400: '#6B6280',
        },
        lavender: {
          50: '#F4F0FF',
          100: '#E8DEFF',
          200: '#D6C5FF',
          300: '#B89DFF',
          400: '#9B7BFC',
          500: '#7C56F5',
          600: '#5E35DA',
        },
        gold: {
          200: '#F5E1B8',
          300: '#EFCB8A',
          400: '#E0B26A',
          500: '#C99450',
        },
        peach: {
          200: '#FFE0CC',
          300: '#FFC9A8',
          400: '#FFAE82',
        },
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      animation: {
        'gradient-x': 'gradient-x 8s ease infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-slower': 'float 14s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/></svg>\")",
      },
      boxShadow: {
        'luxe': '0 30px 60px -20px rgba(80, 50, 130, 0.18), 0 8px 24px -8px rgba(80, 50, 130, 0.08)',
        'glass': '0 12px 40px -10px rgba(124, 86, 245, 0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
        'gold-glow': '0 20px 50px -15px rgba(224, 178, 106, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;

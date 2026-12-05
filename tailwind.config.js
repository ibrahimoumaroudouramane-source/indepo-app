/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          50: '#1a1a1a',
          100: '#161616',
          200: '#121212',
          300: '#0e0e0e',
          400: '#0c0c0c',
          500: '#0A0A0A',
          600: '#080808',
          700: '#060606',
          800: '#040404',
          900: '#020202',
        },
        gold: {
          DEFAULT: '#FFD700',
          50: '#FFFBEA',
          100: '#FFF3C2',
          200: '#FFE680',
          300: '#FFD933',
          400: '#FFD700',
          500: '#E6c200',
          600: '#b89a00',
          700: '#8a7300',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        tighter: '-0.03em',
      },
    },
  },
  plugins: [],
};

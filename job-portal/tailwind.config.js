/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
      colors: {
        accent: '#e8ff47',
        'accent-dark': '#c8df27',
        surface: {
          DEFAULT: '#0d0d0f',
          2: '#17171b',
          3: '#1f1f25',
        },
        border: {
          DEFAULT: '#2a2a32',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.35s ease forwards',
        pulse: 'pulse 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

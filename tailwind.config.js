/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0e0e0f', 'ink-soft': '#1a1a1c', 'line-dark': 'rgba(255,255,255,.12)',
        paper: '#f6f3ee', 'paper-raised': '#ffffff', line: '#e3ddd3',
        text: '#17171a', muted: '#5d5a55', primary: '#F97316', 'primary-deep': '#c2570c',
        secondary: '#1a1a1c',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        body: ['var(--font-body)', 'Arial', 'sans-serif'],
      },
      container: { center: true, padding: { DEFAULT: '1rem', md: '2rem' }, screens: { xl: '1200px' } },
      animation: { 'fade-in': 'fadeIn .5s ease-in-out', 'slide-down': 'slideDown .5s ease-in-out' },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideDown: { from: { transform: 'translateY(-100%)' }, to: { transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

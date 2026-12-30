/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      // Tokens are defined for light and dark in src/index.css.
      colors: { paper: token('paper'), ink: token('ink'), muted: token('muted'), line: token('line'), fill: token('fill'), edge: token('edge'), brand: { red: '#E10600', dark: '#0C0C0F' } },
      fontFamily: {
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

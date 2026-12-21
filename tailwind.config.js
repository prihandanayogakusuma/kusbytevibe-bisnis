// Nilai tiap token ada di src/index.css (mode terang dan gelap).
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`
const TOKENS = [
  'canvas',
  'surface',
  'band',
  'hero',
  'line',
  'line-strong',
  'heading',
  'body',
  'muted',
  'brand',
  'accent',
  'accent-strong',
  'vibe',
  'ok',
  'warn',
  'danger',
  'shade',
]

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ...Object.fromEntries(TOKENS.map((name) => [name, token(name)])),
        // Biru logo, sama di kedua mode (tombol utama dan label).
        blue: { 600: '#0052ff', 700: '#0045d6' },
        slate: { 950: '#050b20' },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Montserrat', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

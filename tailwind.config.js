/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        dark: '#0f172a',
      },
      boxShadow: {
        soft: '0 12px 32px -12px rgba(37, 99, 235, 0.35)',
      },
    },
  },
  plugins: [],
}


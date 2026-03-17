/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tokyo-night': {
          bg: 'var(--terminal-bg)',
          accent: 'var(--terminal-accent)',
          text: 'var(--terminal-text)',
        },
      },
    },
  },
  plugins: [],
}

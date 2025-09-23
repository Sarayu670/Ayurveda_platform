/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ayurveda: {
          primary: '#8B5A3C',
          secondary: '#D4A574',
          accent: '#F4E4BC',
          dark: '#5D4037',
          light: '#FFF8E1',
          cream: '#FDF6E8' // Warm cream background similar to dashboard
        }
      },
      fontFamily: {
        'serif': ['Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f4f6fa',
          100: '#eaedf6',
          200: '#d0d7ea',
          300: '#a5b5da',
          400: '#708bc4',
          500: '#3b5c9b',
          600: '#1e3a8a', // Premium Royal Navy
          700: '#1a3070',
          800: '#111c3a', // Midnight Navy
          900: '#090d1a', // Midnight Black
        },
        secondary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0284c7', // Radiant Sky Cyan
          600: '#0369a1',
          700: '#075985',
          800: '#0c4a6e',
          900: '#082f49',
        },
        accent: {
          gold: '#f59e0b', // Falcon Gold
          amber: '#d97706',
          light: '#fffbeb',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(30, 58, 138, 0.15)',
        'glow-secondary': '0 0 15px rgba(2, 132, 199, 0.25)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4f46e5',
          600: '#4f46e5',
        },
        secondary: {
          DEFAULT: '#8b5cf6',
          500: '#8b5cf6',
        },
        accent: {
          DEFAULT: '#ec4899',
          500: '#ec4899',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #4f46e5 0%, #8b5cf6 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
      },
    },
  },
  plugins: [],
}

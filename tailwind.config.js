/** @type {import('tailwindcss').Config} */
export default {
 content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Roboto Mono', 'monospace'],
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFBA08',
          dark: '#E6A700',
        },
      },
    //   keyframes: {
    },
  },
  plugins: [],
}


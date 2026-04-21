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
          50: '#f5f8ee',
          100: '#e8f0d8',
          200: '#d4e5b5',
          300: '#bdd68c',
          400: '#aaca68',
          500: '#97C459',
          600: '#3B6D11',
          700: '#315d0e',
          800: '#27500A',
          900: '#1d3f08',
        },
      },
    },
  },
  plugins: [],
}


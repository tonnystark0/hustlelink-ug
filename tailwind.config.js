/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        shopify: {
          dark: '#002E25',
          green: '#008060',
          greenHover: '#006E52',
          lightGreen: '#F0FDF4',
        },
        slate: {
          850: '#151F32',
          900: '#0F172A',
          950: '#020617',
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'San Francisco', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

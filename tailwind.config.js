/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0d0d0d",
        accent: "#ff5a1f",
      },
      fontFamily: {
        sans: ['Orbitron', 'Inter', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'cursive'],
        sora: ['Sora', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

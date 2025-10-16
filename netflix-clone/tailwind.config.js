/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        netflix: "#E50914",
      },
    },
  },
  plugins: [
  require('@tailwindcss/line-clamp'),
  require('tailwind-scrollbar-hide'),
  require('@tailwindcss/aspect-ratio'),
],

};

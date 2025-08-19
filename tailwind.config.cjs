/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luminaBrown: '#704A3C',
        luminaBlue: '#1E3A5F',
        luminaLightGray: '#F5F0EB',
        luminaCardBg: '#E4DED7',
        luminaAccentBrown: '#5b1f00',
      },
    },
  },
  plugins: [],
}

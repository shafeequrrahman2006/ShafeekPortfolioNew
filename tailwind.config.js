/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        backgroundBlack: "#131311",
        backgroundDark: "#131311",
        cardDark: "#1C1D1A",
        cardDarkSecondary: "#20201D",
        cardBorder: "#2A2A27",
        cardHoverBorder: "#41413F",
        accentLime: "#C6FD50",
        accentLimeHover: "#B4F138",
        textWhite: "#FAFAFA",
        textGrey: "#969694",
        textLight: "#B9B9B7",
        cream: "#F3F2EA",
        accentRed: "#FF2A2A",
        accentDarkRed: "#E50914",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        handwriting: ['"Sedgwick Ave"', '"Caveat"', 'cursive'],
      },
      boxShadow: {
        'glow-lime': '0 0 24px rgba(198, 253, 80, 0.35)',
        'glow-lime-sm': '0 0 12px rgba(198, 253, 80, 0.25)',
      },
    },
  },
  plugins: [],
}

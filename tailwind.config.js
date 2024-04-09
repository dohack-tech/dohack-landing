/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        highlight: "#7A73FF",
        "purple-dohack": "#7A73FF",
        "green-dohack": "#7CDD5F",
        "green-dark": "#1E4F1E",
        "green-darker": "#052205",
        brown: "#320707",
        pink: "#FAA9CB",
        pink_02: "#FFD7EF",
        gray_01: "#F8F6F4",
        gray_02: "#EFEDEB",
        gray_03: "#D9D9D9",
      },
      fontFamily: {
        firaSansCondensed: ["Fira Sans Condensed"],
        inter: ["Inter", "sans-serif"],
        highlight: ["Neue Metana Next", "Georgia", "serif"],
        inter: ["Inter", "serif"],
        fira: ["Fira Sans Condensed", "serif"],
        numans: [
          "Numans",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Oxygen",
          "Ubuntu",
          "Cantarell",
          "Fira Sans",
          "Droid Sans",
          "Helvetica Neue",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

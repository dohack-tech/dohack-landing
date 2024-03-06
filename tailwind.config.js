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
        "green-dohack": "#91EE75",
      },
      fontFamily: {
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

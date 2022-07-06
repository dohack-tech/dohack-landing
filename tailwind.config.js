/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        highlight: "#91EE75",
        "purple-dohack": "#7A73FF",
      },
      fontFamily: {
        highlight: ["Neue Metana Next", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

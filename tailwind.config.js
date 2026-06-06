/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#E6F1FB",
          100: "#B5D4F4",
          500: "#185FA5",
          700: "#0C447C",
        },
        up:   "#3B6D11",
        down: "#A32D2D",
        "up-bg":   "#EAF3DE",
        "down-bg": "#FCEBEB",
      },
    },
  },
  plugins: [],
};

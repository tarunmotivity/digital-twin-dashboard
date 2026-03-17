/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#10b981",
        "background-dark": "#0a0f18",
        "card-dark": "#161e2d",
      },
      fontFamily: {
        display: ["Inter"],
      },
    },
  },
  plugins: [],
};
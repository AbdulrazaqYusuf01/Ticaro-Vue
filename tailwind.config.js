/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "status-open": "rgb(16, 185, 129)", // Green tone
        "status-in-progress": "rgb(245, 158, 11)", // Amber tone
        "status-closed": "rgb(107, 114, 128)", // Gray tone
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};

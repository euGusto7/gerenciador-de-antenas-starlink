/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        starlink: {
          dark: "#0B0E14",
          blue: "#1E90FF",
          gray: "#1A1D24",
        },
      },
    },
  },
  plugins: [],
};

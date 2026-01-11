/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4A6C62", // Sage Green yang elegan
        secondary: "#DBC1AC", // Soft Gold/Beige
        accent: "#F9F7F2", // Cream Background
        textMain: "#2C3E50", // Dark Slate untuk teks
        textLight: "#64748B"
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          lg: "1124px",
          xl: "1124px",
          "2xl": "1124px",
        },
      },
    },
  },
  plugins: [],
}
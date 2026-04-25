/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#dc2626", // Red
        secondary: "#171717", // Black/Dark
        accent: "#f87171", // Light Red
        background: "#ffffff", // White
        dark: "#000000", // Solid Black
        light: "#f3f4f6", // Light Gray for contrast
      }
    },
  },
  plugins: [],
}

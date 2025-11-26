/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9", // Sky 500
        secondary: "#14b8a6", // Teal 500
        accent: "#f59e0b", // Amber 500
        danger: "#ef4444", // Red 500
        background: "#f8fafc", // Slate 50
        surface: "#ffffff",
      },
    },
  },
  plugins: [],
}

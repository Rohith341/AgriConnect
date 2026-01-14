/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vegkart: {
          green: "#16a34a",
          dark: "#14532d",
          light: "#bbf7d0",
          accent: "#facc15",
        },
      },
    },
  },
  plugins: [],
};


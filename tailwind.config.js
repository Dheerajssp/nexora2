/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nexora-blue': '#1e3c72',
        'nexora-secondary': '#2a5298',
        'nexora-green': '#4CAF50',
      }
    },
  },
  plugins: [],
}
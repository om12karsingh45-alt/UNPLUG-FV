/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mumbaiAccent: '#ff1493',
        mumbaiDark: '#121212',
        mumbaiLight: '#f3f4f6'
      }
    },
  },
  plugins: [],
}

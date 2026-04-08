/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'calendar-blue': '#1e88e5',
        'calendar-blue-light': '#64b5f6',
      },
    },
  },
  plugins: [],
}

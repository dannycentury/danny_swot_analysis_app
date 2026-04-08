/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        swot: {
          strength: '#10b981',     // Green
          weakness: '#f59e0b',     // Amber/Orange
          opportunity: '#3b82f6',  // Blue
          threat: '#ef4444',       // Red
        }
      }
    },
  },
  plugins: [],
}

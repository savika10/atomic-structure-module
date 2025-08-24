/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,js,ts,jsx,tsx}",
    "./public/**/*.html",
    "./index.html", // if you have an index.html in root
    // Add more paths based on your project structure
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
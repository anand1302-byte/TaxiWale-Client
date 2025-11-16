/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#F59E0B',
        secondary: '#3B82F6',
        danger: '#EF4444',
        success: '#10B981',
        warning: '#F59E0B',
      }
    },
  },
  plugins: [],
}
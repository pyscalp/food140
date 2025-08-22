/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#EF4444', // red-500
        'brand-primary-dark': '#DC2626', // red-600
        'brand-secondary': '#F59E0B', // amber-500
        'brand-background': '#FFFBEB', // amber-50
        'brand-text': '#1E293B', // slate-800
        'brand-text-light': '#475569', // slate-600
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
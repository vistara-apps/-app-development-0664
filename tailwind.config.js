/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220, 15%, 8%)',
        surface: 'hsl(220, 15%, 12%)',
        text: 'hsl(220, 15%, 90%)',
        'text-secondary': 'hsl(220, 15%, 70%)',
        accent: 'hsl(170, 70%, 45%)',
        primary: 'hsl(230, 70%, 50%)',
        border: 'hsl(220, 15%, 20%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
}
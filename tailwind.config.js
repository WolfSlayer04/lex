/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#135bec",
        "primary-dark": "#0f4bc4",
        "primary-light": "#3f7bf3",
        "secondary": "#10b981",
        "background-light": "#f6f6f8",
        "background-dark": "#101622",
        "surface-dark": "#1a2332",
        "surface-border": "#2b3649",
        "border-dark": "#232f48",
        "text-muted": "#92a4c9",
        "success": "#22c55e",
        "accent-green": "#0bda5e",
      },
      fontFamily: {
        "display": ["Public Sans", "Noto Sans", "sans-serif"],
        "sans": ["Public Sans", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}

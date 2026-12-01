/** @type {import('tailwindcss').Config} */
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Fraunces"', "Georgia", "serif"],
        // Legacy aliases so older markup keeps rendering sensibly
        poppins: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        pacifico: ['"Fraunces"', "Georgia", "serif"],
      },
      colors: {
        // Magenta from the logo wordmark
        brand: {
          50: "#fdf2f7",
          100: "#fce7f1",
          200: "#fbcfe4",
          300: "#f8a8cc",
          400: "#f272a9",
          500: "#e74688",
          600: "#d02a6b",
          700: "#b01c55",
          800: "#911a48",
          900: "#79193f",
          950: "#4a0822",
        },
        // Teal from "Network Foundation"
        ocean: {
          50: "#effbfc",
          100: "#d6f3f7",
          200: "#b2e7ef",
          300: "#7cd4e3",
          400: "#3fb8cf",
          500: "#239bb5",
          600: "#1f7d98",
          700: "#20657c",
          800: "#235466",
          900: "#214657",
          950: "#112d3b",
        },
        // Warm neutrals for backgrounds and text
        sand: {
          50: "#fcfaf8",
          100: "#f7f2ee",
          200: "#efe6df",
          300: "#e2d4c9",
        },
        ink: {
          DEFAULT: "#1d1a23",
          soft: "#4b4553",
          muted: "#77707f",
        },
        // Legacy tokens (kept for any remaining references)
        cardColor_1: "#d6f3f7",
        cardColor_2: "#fce7f1",
        cardColor_3: "#d6f3f7",
        cardColor_4: "#fce7f1",
        bgColor: "#f7f2ee",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(29,26,35,0.04), 0 8px 24px -12px rgba(29,26,35,0.12)",
        lift: "0 2px 4px rgba(29,26,35,0.04), 0 18px 40px -16px rgba(29,26,35,0.22)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [typography],
};

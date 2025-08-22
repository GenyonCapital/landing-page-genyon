import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#E6FFF6",
          100: "#C8FFEA",
          200: "#9BFFDB",
          300: "#60F7C8",
          400: "#2EEAB1",
          500: "#10B981",
          600: "#0C996B",
          700: "#0A7A56",
          800: "#085F45",
          900: "#064C39"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(16,185,129,0.25)"
      }
    },
  },
  plugins: [],
} satisfies Config;

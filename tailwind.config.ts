import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        primary: {
          DEFAULT: "#8B0000", // BHU Maroon
          light: "#A52A2A",
          dark: "#5C0000",
          50: "#fff5f5",
          100: "#ffe3e3",
          200: "#ffcb2b",
          300: "#ffa3a3",
          400: "#ff6b6b",
          500: "#8B0000",
          600: "#7a0000",
          700: "#690000",
          800: "#580000",
          900: "#470000",
        },
        secondary: {
          DEFAULT: "#FFD700", // BHU Gold
          light: "#FFE4B5",
          dark: "#DAA520",
          50: "#fefdf0",
          100: "#fdfbe0",
          200: "#fbf7b3",
          300: "#faf280",
          400: "#f8ee53",
          500: "#FFD700",
          600: "#e6c200",
          700: "#cca800",
          800: "#b39000",
          900: "#997800",
        },
        accent: {
          DEFAULT: "#DAA520", // Goldenrod
          light: "#EEE8AA",
          dark: "#B8860B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      animation: {
        "marquee-infinite": "marquee 30s linear infinite",
        "marquee-fast": "marquee 15s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

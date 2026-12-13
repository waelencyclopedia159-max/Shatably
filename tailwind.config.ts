import type { Config } from "tailwindcss";

// Brand tokens: warm beige (sand), charcoal (ink), elegant gold.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: { 50: "#FBF8F3", 100: "#F5EEE1", 200: "#EADFC8", 300: "#DCCBA9", 400: "#C9B38A", 500: "#A98F63" },
        ink: { DEFAULT: "#1E1D1B", 800: "#2B2926", 700: "#3A3733", 500: "#5F584E" },
        gold: { DEFAULT: "#B8893A", 300: "#E3C98F", 400: "#D4AA5E", 600: "#96702B" },
      },
      fontFamily: {
        sans: ["var(--font-cairo)", "Tajawal", "Segoe UI", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -14px rgba(30,29,27,.22)",
        lift: "0 24px 44px -20px rgba(30,29,27,.32)",
      },
      borderRadius: { blob: "28px 28px 28px 8px" },
    },
  },
  plugins: [],
};
export default config;

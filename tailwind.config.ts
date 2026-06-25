import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#1F3D2B", deep: "#16301F", light: "#2E5339", soft: "#3C6E47" },
        cream: { DEFAULT: "#F6F2E8", light: "#FBF9F3" },
        wood: { DEFAULT: "#A9784E", dark: "#7A5430", light: "#C9A57B" },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

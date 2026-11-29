import type { Config } from "tailwindcss";

/**
 * Warm brand tokens inspired by a cosy lodge look: deep chocolate browns ("forest" scale),
 * golden amber ("clay" scale) on cream neutrals ("sand"). The scale names are kept from the
 * original template so every existing component picks the new colours up automatically.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#f8f3ee", 100: "#efe6dc", 200: "#dccbb8", 300: "#c2a88e", 400: "#a0806a", 500: "#82614e", 600: "#6b4e3f", 700: "#5a4337", 800: "#46342b", 900: "#33251e" },
        clay: { 50: "#fff9e8", 100: "#fdefc4", 200: "#f9de8c", 300: "#f2c860", 400: "#e9b43c", 500: "#d9a22a", 600: "#b88416", 700: "#946712", 800: "#70500f", 900: "#523a0c" },
        sand: { 50: "#faf6f1", 100: "#f3ece3", 200: "#e6dacb", 300: "#d3c1ab" },
        ink: { DEFAULT: "#2b211c", soft: "#54443b", mute: "#7a685c" },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Fraunces Variable'", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: { soft: "0 1px 2px rgba(51,37,30,.07), 0 8px 24px -10px rgba(51,37,30,.28)" },
      keyframes: {
        sheet: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { sheet: "sheet .2s ease-out" },
    },
  },
  plugins: [],
};
export default config;
import type { Config } from "tailwindcss";

/**
 * Brand tokens, sampled from the Arlanda logo: deep navy blue ("forest" scale) and
 * golden yellow ("clay" scale) on cool neutrals ("sand"). The scale names are kept from
 * the original template so existing components pick the colours up automatically.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#f0f4fc", 100: "#dfe8f8", 200: "#bfd0f0", 300: "#91afe3", 400: "#6089d0", 500: "#3c68b3", 600: "#2b4f96", 700: "#213f7b", 800: "#1c3464", 900: "#172b52" },
        clay: { 50: "#fffbea", 100: "#fff3c4", 200: "#ffe58a", 300: "#ffda54", 400: "#f6cc28", 500: "#e8b900", 600: "#c89d00", 700: "#9c7900", 800: "#775d08", 900: "#594608" },
        sand: { 50: "#f7f9fc", 100: "#eef2f8", 200: "#dde4ef", 300: "#c3cddf" },
        ink: { DEFAULT: "#14213d", soft: "#3b4863", mute: "#5b6781" },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Fraunces Variable'", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: { soft: "0 1px 2px rgba(20,33,61,.06), 0 8px 24px -10px rgba(20,33,61,.22)" },
      keyframes: {
        sheet: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { sheet: "sheet .2s ease-out" },
    },
  },
  plugins: [],
};
export default config;

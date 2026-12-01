import type { Config } from "tailwindcss";

/**
 * Colours come from CSS variables defined in globals.css. The public website uses warm browns ("forest")
 * and golds ("clay") on cream ("sand"); the admin area (.admin-ui) swaps in a blue palette with a dark mode.
 * The scale names are kept so every existing component picks up whichever palette is active.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "rgb(var(--forest-50) / <alpha-value>)", 100: "rgb(var(--forest-100) / <alpha-value>)", 200: "rgb(var(--forest-200) / <alpha-value>)", 300: "rgb(var(--forest-300) / <alpha-value>)", 400: "rgb(var(--forest-400) / <alpha-value>)", 500: "rgb(var(--forest-500) / <alpha-value>)", 600: "rgb(var(--forest-600) / <alpha-value>)", 700: "rgb(var(--forest-700) / <alpha-value>)", 800: "rgb(var(--forest-800) / <alpha-value>)", 900: "rgb(var(--forest-900) / <alpha-value>)" },
        clay: { 50: "rgb(var(--clay-50) / <alpha-value>)", 100: "rgb(var(--clay-100) / <alpha-value>)", 200: "rgb(var(--clay-200) / <alpha-value>)", 300: "rgb(var(--clay-300) / <alpha-value>)", 400: "rgb(var(--clay-400) / <alpha-value>)", 500: "rgb(var(--clay-500) / <alpha-value>)", 600: "rgb(var(--clay-600) / <alpha-value>)", 700: "rgb(var(--clay-700) / <alpha-value>)", 800: "rgb(var(--clay-800) / <alpha-value>)", 900: "rgb(var(--clay-900) / <alpha-value>)" },
        sand: { 50: "rgb(var(--sand-50) / <alpha-value>)", 100: "rgb(var(--sand-100) / <alpha-value>)", 200: "rgb(var(--sand-200) / <alpha-value>)", 300: "rgb(var(--sand-300) / <alpha-value>)" },
        ink: { DEFAULT: "rgb(var(--ink) / <alpha-value>)", soft: "rgb(var(--ink-soft) / <alpha-value>)", mute: "rgb(var(--ink-mute) / <alpha-value>)" },
      },
      fontFamily: {
        sans: ["'Inter Variable'", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Fraunces Variable'", "ui-serif", "Georgia", "serif"],
      },
      boxShadow: { soft: "0 1px 2px rgba(23,32,51,.06), 0 10px 30px -14px rgba(24,60,132,.28)" },
      keyframes: {
        sheet: { from: { opacity: "0", transform: "translateY(12px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { sheet: "sheet .2s ease-out" },
    },
  },
  plugins: [],
};
export default config;

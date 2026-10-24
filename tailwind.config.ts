import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        paperdeep: "rgb(var(--c-paperdeep) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        inksoft: "rgb(var(--c-inksoft) / <alpha-value>)",
        vault: "rgb(var(--c-vault) / <alpha-value>)",
        merah: "rgb(var(--c-merah) / <alpha-value>)",
        brass: "rgb(var(--c-brass) / <alpha-value>)",
      },
      fontFamily: {
        display: ["Cinzel", "Georgia", "serif"],
        sans: ["Archivo", "system-ui", "sans-serif"],
        mono: ["'Martian Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        plate: "0 1px 2px rgba(35,39,32,.18), 0 6px 18px -6px rgba(35,39,32,.28)",
        press: "inset 0 2px 6px rgba(35,39,32,.28)",
      },
      maxWidth: {
        ledger: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;

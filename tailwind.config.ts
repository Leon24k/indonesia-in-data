import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f4efe1",
        paperdeep: "#eae3cf",
        ink: "#232720",
        inksoft: "#5a6152",
        vault: "#2e5641",
        merah: "#b3271e",
        brass: "#8a6d1f",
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

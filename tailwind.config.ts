import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "rgb(var(--black) / <alpha-value>)",
        "black-2": "rgb(var(--black-2) / <alpha-value>)",
        gold: "rgb(var(--gold) / <alpha-value>)",
        "gold-bright": "rgb(var(--gold-bright) / <alpha-value>)",
        "gold-deep": "rgb(var(--gold-deep) / <alpha-value>)",
        cream: "rgb(var(--cream) / <alpha-value>)",
        grey: "rgb(var(--grey) / <alpha-value>)",
        "grey-dim": "rgb(var(--grey-dim) / <alpha-value>)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-dm-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
      },
      transitionTimingFunction: {
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.10" },
          "50%": { opacity: "0.16" },
        },
      },
      animation: {
        breathe: "breathe 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

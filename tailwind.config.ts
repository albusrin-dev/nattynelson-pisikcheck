import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0c10",
        surface: "#1f2833",
        surface2: "#2a3340",
        neon: "#39ff14",
        neonDim: "#2bd60f",
        muted: "#94a3b8",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 24px rgba(57,255,20,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;

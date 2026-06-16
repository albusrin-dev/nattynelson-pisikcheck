import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0c10",        // deep black
        surface: "#1f2833",   // card background
        surface2: "#2a3340",

        primary: "#ff2d2d",   // 🔴 main red
        primaryDark: "#cc2424",

        text: "#e6edf3",      // white-ish
        muted: "#94a3b8",     // gray
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(255,45,45,0.35)", // red glow
      },
    },
  },
  plugins: [],
};

export default config;
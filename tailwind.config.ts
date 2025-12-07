// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        text: "var(--text)",
        accent: "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        screens: {
          'xs': '480px',
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        "rotate-cube": "rotateCube 30s infinite linear",
        "radar-sweep": "radarSweep 8s linear infinite",
        "pulse-glow": "pulseGlow 4s infinite alternate",
        "scan": "scan 3s linear forwards",
        "float": "float 30s infinite linear",
      },
      keyframes: {
        rotateCube: {
          from: { transform: "rotateX(-25deg) rotateY(0deg)" },
          to: { transform: "rotateX(-25deg) rotateY(360deg)" },
        },
        radarSweep: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        pulseGlow: {
          from: { opacity: "0.3" },
          to: { opacity: "0.6" },
        },
        scan: {
          "0%": { top: "0" },
          "100%": { top: "100%" },
        },
        float: {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(400px, -400px) rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
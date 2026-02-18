import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        retro: ['"Playfair Display"', "Georgia", "serif"],
        slab: ['"Roboto Slab"', '"Courier New"', "monospace"],
        display: ['"Bebas Neue"', "Impact", "sans-serif"],
      },
      colors: {
        "atomic-teal": "#4ECDC4",
        "atomic-pink": "#FF6B6B",
        "atomic-yellow": "#FFE66D",
        "atomic-cream": "#FFF8E7",
        "atomic-brown": "#3D2B1F",
        "atomic-orange": "#FF8C42",
        "atomic-mint": "#A8E6CF",
        "atomic-coral": "#FF9A8B",
        "diner-red": "#C0392B",
        "diner-blue": "#2471A3",
        "diner-chrome": "#BDC3C7",
      },
      boxShadow: {
        retro: "4px 4px 0px 0px rgba(0,0,0,0.8)",
        "retro-lg": "6px 6px 0px 0px rgba(0,0,0,0.8)",
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

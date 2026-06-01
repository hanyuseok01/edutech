import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        skySoft: "#F3FAFF",
        skyWash: "#EAF4FF",
        navy: "#0B2A5B",
        pointBlue: "#3B82F6",
        cream: "#FFF7E8",
        mint: "#E8FFF5",
        blush: "#FFF0F3",
        coralSoft: "#FF6B7A"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(11, 42, 91, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;

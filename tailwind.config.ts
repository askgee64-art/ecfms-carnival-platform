import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui_v2/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          bg: "#111111",
          card: "#1E1E1E",
          cardDark: "#151515",
          gold: "#FDE047",
          goldLight: "#FEF08A",
          textMain: "#F8FAFC",
          textMuted: "#9CA3AF"
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        display: ['var(--font-dm-sans)', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 25px rgba(253, 224, 71, 0.15)',
        'glow-strong': '0 0 30px rgba(253, 224, 71, 0.4), inset 0 0 15px rgba(253, 224, 71, 0.2)',
        'inner-card': 'inset 0 20px 40px -20px rgba(255,255,255,0.05)',
      }
    }
  },
  plugins: [],
};
export default config;
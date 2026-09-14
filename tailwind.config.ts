import type { Config } from "tailwindcss";

/**
 * Innomarks Tech design system.
 *
 * Aesthetic inspired by Vercel / Linear / Stripe:
 *  - deep navy/slate backgrounds
 *  - electric blue -> cyan accent gradients (derived from the Innomarks
 *    blue-to-green logo gradient; blue/cyan is the primary accent)
 *  - Inter as the typeface, generous whitespace, subtle borders
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy/slate surface scale
        navy: {
          950: "#04070f",
          900: "#070b15",
          850: "#0a0f1d",
          800: "#0e1526",
          700: "#151d33",
          600: "#1e2942",
          500: "#2a3757",
          400: "#3b4a70",
        },
        // Electric blue/cyan accents
        accent: {
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          blue: "#3b82f6",
          bright: "#38bdf8",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      backgroundImage: {
        // Subtle "developer grid" backdrop used behind the hero
        "hero-grid":
          "linear-gradient(to bottom, rgba(6,182,212,0.06) 1px, transparent 1px), linear-gradient(to right, rgba(6,182,212,0.06) 1px, transparent 1px)",
        "accent-gradient": "linear-gradient(135deg, #3b82f6 0%, #06b6d4 55%, #2dd4bf 100%)",
      },
      boxShadow: {
        glow: "0 0 60px -15px rgba(6,182,212,0.35)",
        card: "0 10px 30px -12px rgba(2,6,23,0.8)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

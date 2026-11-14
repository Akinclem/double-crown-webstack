import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Double Crown Healthcare brand — Royal Blue, Scottish Red, Crown Gold, Ceramic White
        CareBusiness: {
          50: "#f0f6ff",
          100: "#e0edff",
          200: "#bae0fd",
          300: "#7cc4fa",
          400: "#38a5f6",
          500: "#004aad",   // Crown Royal Blue
          600: "#003d91",   // Deep Royal Blue
          700: "#003075",
          800: "#00265c",
          900: "#001a40",
          950: "#00102b",
        },
        brandBlue: {
          DEFAULT: "#004aad",
          50: "#f0f6ff",
          100: "#e0edff",
          400: "#2563eb",
          500: "#004aad",
          600: "#003d91",
          700: "#003075",
        },
        brandRed: {
          DEFAULT: "#e61937",
          50: "#fff1f2",
          100: "#ffe4e6",
          400: "#ff3355",
          500: "#e61937",
          600: "#cc112f",
          700: "#a10a22",
        },
        brandGold: {
          DEFAULT: "#f59e0b",
          50: "#fffbeb",
          100: "#fef3c7",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
        navy: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        gold: {
          300: "#fde68a",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        sunset: {
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
        },
        peak: {
          400: "#fde047",
          500: "#eab308",
          600: "#ca8a04",
        },
        care: {
          400: "#60a5fa",
          500: "#004aad",
          600: "#003d91",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "96vw",
        "site-wide": "98vw",
      },
    },
  },
  plugins: [
    typography,
  ],
};

export default config;

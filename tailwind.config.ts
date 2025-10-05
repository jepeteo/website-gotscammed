import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // GotScammed.org Custom Color Palette
        "asc-primary": "#2563EB",
        "asc-accent": "#16A34A",
        "asc-warning": "#F59E0B",
        "asc-error": "#DC2626",
        "asc-neutral-100": "#F9FAFB",
        "asc-neutral-200": "#E5E7EB",
        "asc-neutral-600": "#4B5563",
        "asc-neutral-900": "#111827",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

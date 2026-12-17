import type { Config } from "tailwindcss";

// Accent-derived values are set by ColorProvider so the color picker
// recolors the whole site.
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        poster: ["var(--font-poster)", "Impact", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      colors: {
        accent: "var(--accent)",
        "on-accent": "var(--on-accent)",
        "accent-text": "var(--accent-text)",
        arena: "var(--arena)",
        ringside: "var(--ringside)",
        chalk: "#f5f2ee",
        muted: "#c4bcb8",
      },
    },
  },
  plugins: [],
} satisfies Config;

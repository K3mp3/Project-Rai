import type { Config } from "tailwindcss";

export default <Config>{
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // Zinc 950
        surface: {
          DEFAULT: "#18181b", // Zinc 900
          light: "#27272a", // Zinc 800
        },
        primary: {
          DEFAULT: "#ef4444", // Red 500
          dark: "#dc2626",
        },
        secondary: {
          DEFAULT: "#3b82f6", // Blue 500
          dark: "#2563eb",
        },
        accent: {
          DEFAULT: "#8b5cf6", // Violet
          dark: "#7c3aed",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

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
        background: "#0a0a12",
        primary: {
          DEFAULT: "#6366f1", // Indigo
          dark: "#4f46e5",
        },
        secondary: {
          DEFAULT: "#ec4899", // Pink
          dark: "#db2777",
        },
        accent: {
          DEFAULT: "#8b5cf6", // Violet
          dark: "#7c3aed",
        },
        surface: "#1e1b2e",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

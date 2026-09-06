import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b1220",
        blue: "#2563eb",
        cyan: "#06b6d4"
      },
      boxShadow: {
        glow: "0 0 60px rgba(37,99,235,.18)"
      }
    }
  },
  plugins: []
};

export default config;
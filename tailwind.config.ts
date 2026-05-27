import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#15202b",
        mint: "#40c9a2",
        coral: "#ff7a66",
        skyglass: "#dff6ff"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(20, 32, 43, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;

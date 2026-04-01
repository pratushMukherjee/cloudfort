import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "cf-primary": "#1a1f36",
        "cf-secondary": "#2d3250",
        "cf-accent": "#4f46e5",
        "cf-success": "#10b981",
        "cf-warning": "#f59e0b",
        "cf-danger": "#ef4444",
        "cf-info": "#3b82f6",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terra: {
          clay: "#A67C64",
          light: "rgba(166, 124, 100, 0.1)",
          hover: "#956E58",
        },
        forest: "#1A3635",
        sage: {
          DEFAULT: "#687E75",
          light: "#C8D5C8",
          dark: "#4A5E55",
          mist: "#F4F7F4",
        },
        hum: {
          charcoal: "#2C2C2C",
          body: "#454545",
          gray: "#5A5A5A",
          sand: "#E8E2DB",
          cream: "#F8F6F3",
          white: "#FEFDFB",
        },
        success: "#5A8A6A",
        warning: "#C4944A",
      },
      fontFamily: {
        display: ["DM Serif Display", "Georgia", "serif"],
        sans: ["DM Sans", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      boxShadow: {
        "hum-sm": "0 1px 3px rgba(44, 44, 44, 0.04)",
        "hum-md": "0 4px 12px rgba(44, 44, 44, 0.06)",
        "hum-lg": "0 8px 24px rgba(44, 44, 44, 0.08)",
        "hum-xl": "0 12px 32px rgba(44, 44, 44, 0.10)",
        "hum-glow": "0 0 20px rgba(166, 124, 100, 0.15)",
        "hum-glow-success": "0 0 20px rgba(90, 138, 106, 0.2)",
      },
    },
  },
  plugins: [],
};
export default config;

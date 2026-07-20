import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        deep: {
          DEFAULT: "#0E2A3B", // deep water navy
          800: "#123650",
          900: "#0A1F2C",
        },
        sail: {
          DEFAULT: "#2E9C93", // teal sail
          light: "#5FBDB4",
          dark: "#1F6E67",
        },
        rope: {
          DEFAULT: "#C89B4A", // gold rope / crown
          light: "#E2C078",
          dark: "#9C7834",
        },
        sand: {
          DEFAULT: "#F6F1E6", // warm shore cream
          dark: "#EDE4CF",
        },
        sunset: "#FF8F6B", // coral warmth accent
        ink: "#12222A",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        horizon: "linear-gradient(180deg, #0E2A3B 0%, #123650 55%, #2E9C93 100%)",
        "shore-fade": "linear-gradient(180deg, #F6F1E6 0%, #FFFFFF 100%)",
      },
      keyframes: {
        drift: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        drift: "drift 32s linear infinite",
        bob: "bob 4s ease-in-out infinite",
        rise: "rise 0.7s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
export default config;

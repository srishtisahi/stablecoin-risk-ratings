import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#070b14",
        panel: "#0e1626",
        ink: "#d7e2ff",
        accent: "#44d2ff",
        success: "#31d39a",
        warning: "#f6c35b",
        danger: "#ff6b86"
      },
      boxShadow: {
        panel: "0 18px 40px rgba(0,0,0,0.38)",
        glow: "0 0 0 1px rgba(68,210,255,0.25), 0 0 38px rgba(68,210,255,0.16)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 16% 14%, rgba(68,210,255,0.2), transparent 48%), radial-gradient(circle at 88% 6%, rgba(246,195,91,0.16), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;

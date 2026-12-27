import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",
        carbon: "#171717",
        graphite: "#262626",
        steel: "#404040",
        ash: "#737373",
        fog: "#A3A3A3",
        bone: "#D4D4D4",
        snow: "#F5F5F5",
        accent: "#DB0000",
        gold: "#DB0000", // alias antigo de accent
        navy: "#1F1F1F",
      },
      borderRadius: { surface: "24px", control: "18px", pill: "999px" },
      fontFamily: { display: ["var(--font-display)"], sans: ["var(--font-sans)"] },
      boxShadow: { lift: "0 18px 50px rgba(0,0,0,.25)" },
    },
  },
  plugins: [],
};
export default config;
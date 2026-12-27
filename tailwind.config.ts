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
        gold: "#C5A059",
        navy: "#131B2E",
      },
      borderRadius: { surface: "24px", control: "18px", pill: "999px" },
      fontFamily: { display: ["var(--font-display)"], sans: ["var(--font-sans)"] },
      boxShadow: { lift: "0 18px 50px rgba(0,0,0,.25)" },
    },
  },
  plugins: [],
};
export default config;

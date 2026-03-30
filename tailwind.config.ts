import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        calm: {
          50: "#F8FAFF",
          100: "#EEF2FF",
          200: "#D4DFFA",
          300: "#A8BEF5",
          400: "#7B9DEF",
          500: "#5B82E0",
          600: "#4068C8",
          700: "#2D4F9E",
        },
        lavender: {
          50: "#FAF5FF",
          100: "#F3E8FF",
          200: "#E9D5FF",
          300: "#D8B4FE",
          400: "#C084FC",
          500: "#A855F7",
        },
        warmwhite: "#FEFCF9",
        softgray: "#F7F5F2",
      },
      fontFamily: {
        display: ["var(--font-dm-serif)"],
        body: ["var(--font-inter)"],
      },
    },
  },
  plugins: [],
};
export default config;

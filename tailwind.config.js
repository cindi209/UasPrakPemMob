/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "#0D0D1A",
        surface: "#16213E",
        cyan: "#00F5FF",
        magenta: "#FF2E92",
        success: "#39FF14",
        warning: "#FFD700",
        danger: "#FF6B35",
        textMain: "#F5F5F5",
        textMuted: "#8B8B9E",
        borderRetro: "#2A2A4A",
      },
      fontFamily: {
        pixel: ["PressStart2P"],
        retro: ["VT323"],
      },
    },
  },
  plugins: [],
}
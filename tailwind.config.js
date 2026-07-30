/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#0a0a0a",
        panel: "#121212",
        neon: {
          DEFAULT: "#e9ff2e",
          soft: "#f4ff8a",
          dim: "#8a9a12"
        }
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 20px rgba(233,255,46,0.55), 0 0 60px rgba(233,255,46,0.15)",
        "neon-sm": "0 0 10px rgba(233,255,46,0.5)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(233,255,46,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(233,255,46,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

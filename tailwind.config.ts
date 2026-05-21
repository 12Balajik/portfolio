import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#03040b",
        panel: "rgba(10, 14, 30, 0.62)",
        cyanx: "#58e6ff",
        violex: "#9b6cff",
        mintx: "#7dffd2"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 38px rgba(88, 230, 255, 0.24)",
        violet: "0 0 48px rgba(155, 108, 255, 0.22)"
      },
      backgroundImage: {
        "radial-grid": "radial-gradient(circle at top left, rgba(88,230,255,.2), transparent 28%), radial-gradient(circle at 80% 15%, rgba(155,108,255,.26), transparent 30%), linear-gradient(180deg, #03040b 0%, #070a16 45%, #03040b 100%)"
      }
    }
  },
  plugins: []
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /**
         * Palet mengikuti foto pengantin: beludru hitam, sulaman emas,
         * kain gading, dan bunga putih.
         * ink      — teks utama & permukaan gelap
         * ink-deep — permukaan tergelap (sampul, navigasi, lightbox)
         */
        ink: {
          DEFAULT: "#1B1613",
          deep: "#0C0A09",
          soft: "#6E6157",
          light: "#A99C8B",
          mist: "#EBE4D8",
        },
        ivory: {
          base: "#FAF7F1",
          warm: "#F2ECE1",
          card: "#FFFDF8",
        },
        gold: {
          champagne: "#C6A15A",
          light: "#E0C68F",
          dark: "#97722F",
        },
        cream: {
          DEFAULT: "#F3E8D6",
          soft: "#E5D3B8",
        },
      },
      fontFamily: {
        serif: ["var(--ff-serif)", "Georgia", "serif"],
        sans: ["var(--ff-sans)", "system-ui", "sans-serif"],
        script: ["var(--ff-script)", "cursive"],
        arabic: ["var(--ff-arabic)", "serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(27, 22, 19, 0.14)",
        "gold-glow": "0 10px 30px -5px rgba(198, 161, 90, 0.38)",
        nav: "0 10px 35px -5px rgba(12, 10, 9, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;

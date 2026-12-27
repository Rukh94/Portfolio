import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Strictly TWO primary color families: White & Carton Brown
        paper: {
          DEFAULT: "#FFFFFF",
          soft: "#FAF8F5",
          cream: "#F3EFE8",
          border: "#E5DACB",
        },
        carton: {
          50: "#FAF6F0",
          100: "#F3ECE2",
          200: "#E8DBCA",
          300: "#DECBB1",
          400: "#C7A684",
          500: "#B08968", // Signature natural carton cardboard brown
          600: "#9A714F", // High-contrast primary accent on white
          700: "#785234", // Rich kraft umber
          800: "#543822", // Deep carton ink
          900: "#3D2818", // Espresso editorial ink
          950: "#1E140D", // Dark corrugated hero / sheet surface
          dark: "#291B12", // Elevated dark carton card surface
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sheet: "2.25rem",
        "sheet-lg": "2.75rem",
      },
      boxShadow: {
        kraft: "0 20px 50px -24px rgba(30, 20, 13, 0.28)",
        "kraft-sm": "0 8px 24px -12px rgba(30, 20, 13, 0.16)",
        "portrait-frame": "0 24px 60px -20px rgba(15, 9, 5, 0.55)",
      },
      backgroundImage: {
        "corrugated-dark":
          "repeating-linear-gradient(90deg, rgba(222,203,177,0.035) 0px, rgba(222,203,177,0.035) 1px, transparent 1px, transparent 36px)",
        "corrugated-light":
          "repeating-linear-gradient(90deg, rgba(154,113,79,0.06) 0px, rgba(154,113,79,0.06) 1px, transparent 1px, transparent 44px)",
      },
    },
  },
  plugins: [],
};

export default config;

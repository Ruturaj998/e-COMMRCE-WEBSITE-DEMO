import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        heritage: {
          950: "#102d24",
          900: "#173c30",
          800: "#245443",
          100: "#dce8df"
        },
        ivory: "#f8f4e9",
        cream: "#efe6d2",
        gold: "#b48943"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"]
      },
      boxShadow: {
        soft: "0 12px 35px rgba(16,45,36,.10)"
      }
    }
  },
  plugins: []
};

export default config;

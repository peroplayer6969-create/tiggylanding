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
        // Burnt orange / tangerine scale (primary accent)
        brand: {
          50: "#fbf1e6",
          100: "#f7e3ce",
          200: "#f0c9a3",
          300: "#ebae78",
          400: "#e99b57",
          500: "#e58a45",
          600: "#ce722f",
          700: "#b05e24",
          800: "#8a4a1d",
          900: "#6b3a17",
          950: "#3d2108",
        },
        charcoal: {
          DEFAULT: "#252525",
          deep: "#191919",
        },
        sand: {
          DEFAULT: "#e9dfd0",
          dark: "#dccdb4",
        },
        cream: {
          DEFAULT: "#f6f1e9",
          dark: "#efe7d9",
        },
        taupe: {
          DEFAULT: "#a69b8d",
          dark: "#8a7f70",
        },
        ink: "#252525",
        muted: "#6f6455",
        line: "#e2d7c4",
        whatsapp: {
          header: "#252525",
          chat: "#f3ecdf",
          out: "#f8e7d2",
          accent: "#e58a45",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-system", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "ui-sans-system", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(25,25,25,0.05), 0 8px 24px rgba(25,25,25,0.07)",
        lift: "0 2px 4px rgba(25,25,25,0.07), 0 20px 44px rgba(25,25,25,0.16)",
        phone: "0 4px 8px rgba(25,25,25,0.1), 0 32px 64px rgba(25,25,25,0.28)",
      },
      animation: {
        "float-slow": "floatSlow 7s ease-in-out infinite",
        "float-slower": "floatSlow 9s ease-in-out infinite reverse",
        "msg-in": "msgIn 0.35s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fadeIn 0.5s ease both",
        marquee: "marquee 32s linear infinite",
        eq: "eq 0.9s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        msgIn: {
          "0%": { opacity: "0", transform: "translateY(8px) scale(0.97)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        eq: {
          "0%, 100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;

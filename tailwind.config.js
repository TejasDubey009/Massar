/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        // Deep teal-green — evokes growth, education, and Gulf design language
        brand: {
          50: "#edfbf6",
          100: "#d2f5e8",
          200: "#a8ebd5",
          300: "#70dabd",
          400: "#3bc2a1",
          500: "#17a688",
          600: "#0b8770",
          700: "#0a6c5b",
          800: "#0c564a",
          900: "#0c473e",
          950: "#042d27",
        },
        // Warm desert gold — prosperity, sand, highlight
        gold: {
          50: "#fdf9ec",
          100: "#faefc9",
          200: "#f4dc8f",
          300: "#eec456",
          400: "#eab130",
          500: "#dd9418",
          600: "#c47313",
          700: "#a35314",
          800: "#854217",
          900: "#6f3717",
        },
        // Warm sand neutrals
        sand: {
          50: "#faf9f6",
          100: "#f4f2eb",
          200: "#e9e5d9",
          300: "#d8d1be",
          400: "#bfb497",
          500: "#a99c77",
          600: "#948868",
          700: "#7b6f56",
          800: "#655c4a",
          900: "#544d40",
        },
        ink: {
          DEFAULT: "#14140f",
          soft: "#3d3d35",
          muted: "#6b6b60",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(20,20,15,0.04), 0 8px 24px -12px rgba(20,20,15,0.12)",
        lift: "0 2px 4px rgba(20,20,15,0.04), 0 18px 40px -16px rgba(12,71,62,0.22)",
        card: "0 1px 3px rgba(20,20,15,0.06), 0 1px 2px rgba(20,20,15,0.04)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.4s ease both",
      },
    },
  },
  plugins: [],
};

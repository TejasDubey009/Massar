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
        // Deep Arabian Gulf Navy — authority, trust, premium dark surface
        navy: {
          50: "#e8edf4",
          100: "#c2cfdf",
          200: "#99afc9",
          300: "#6f8fb3",
          400: "#4d76a3",
          500: "#2b5d93",
          600: "#1e4a7a",
          700: "#143861",
          800: "#0d2848",
          900: "#0A192F",
          950: "#060f1c",
        },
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
        // Brushed Sand Gold — prestige, prosperity, UAE highlight
        gold: {
          50: "#fdf9ec",
          100: "#faefc9",
          200: "#f4dc8f",
          300: "#eec456",
          400: "#e6b93a",
          500: "#C5A059",
          600: "#b8892a",
          700: "#9a7020",
          800: "#7d5b1a",
          900: "#664a16",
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
        sans: ["'Plus Jakarta Sans'", "Cairo", "Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Cairo", "Inter", "system-ui", "sans-serif"],
        arabic: ["Cairo", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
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
        glass: "0 4px 32px rgba(10,25,47,0.22), inset 0 0 0 1px rgba(197,160,89,0.18)",
        "glass-hover": "0 8px 48px rgba(10,25,47,0.32), inset 0 0 0 1px rgba(197,160,89,0.35)",
        "gold-glow": "0 0 24px rgba(197,160,89,0.35), 0 0 48px rgba(197,160,89,0.15)",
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
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 12px rgba(197,160,89,0.3)" },
          "50%": { boxShadow: "0 0 32px rgba(197,160,89,0.65), 0 0 64px rgba(197,160,89,0.2)" },
        },
        "arabesque-drift": {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "100% 100%" },
        },
        "particle-burst": {
          "0%": { opacity: "1", transform: "translate(0,0) scale(1)" },
          "100%": { opacity: "0", transform: "translate(var(--px),var(--py)) scale(0)" },
        },
        "spin-arc": {
          "0%": { strokeDashoffset: "var(--arc-start)" },
          "100%": { strokeDashoffset: "var(--arc-end)" },
        },
        "flip-in": {
          "0%": { transform: "rotateY(-90deg)", opacity: "0" },
          "100%": { transform: "rotateY(0deg)", opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.92)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "countdown-tick": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "20%": { transform: "translateY(0)", opacity: "1" },
          "80%": { transform: "translateY(0)", opacity: "1" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 0.4s ease both",
        shimmer: "shimmer 3s linear infinite",
        float: "float 4s ease-in-out infinite",
        "pulse-gold": "pulse-gold 2.5s ease-in-out infinite",
        "arabesque-drift": "arabesque-drift 60s linear infinite alternate",
        "particle-burst": "particle-burst 0.6s ease-out forwards",
        "scale-in": "scale-in 0.25s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};

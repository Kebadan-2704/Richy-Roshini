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
        lilac: {
          50: "#FAF7FC",
          100: "#F3ECF7",
          200: "#E9DDF0",
          300: "#DCC9E8", // Pastel Lilac (Primary identity)
          400: "#C6A8D6",
          500: "#A78BAE", // Muted Mauve
          600: "#8C6E94",
          700: "#6B4D6E", // Rose Plum
          800: "#49364F", // Deep Plum
          900: "#322337",
          950: "#1E1422",
        },
        plum: {
          50: "#FAF7FC",
          100: "#F3ECF7",
          200: "#E9DDF0",
          300: "#DCC9E8",
          400: "#C6A8D6",
          500: "#8C6E94",
          600: "#6B4D6E",
          700: "#583E5D",
          800: "#49364F",
          900: "#322337",
          950: "#1E1422",
        },
        gold: {
          50: "#FCF9F2",
          100: "#F9F5EC",
          200: "#F0E7D2",
          300: "#DFCCA9",
          400: "#C7A77B", // Champagne Gold
          500: "#B08C5D",
          600: "#8E6A3C",
          700: "#70522A",
          800: "#563D1C",
          900: "#3F2B12",
        },
        cream: "#FFFDF9",
        pearl: "#FFFCFE",
        lavenderSoft: "#E9DDF0",
        slateMuted: "#5E5663",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        script: ["var(--font-great-vibes)", "cursive"],
        cinzel: ["var(--font-cinzel)", "Cinzel", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      boxShadow: {
        'soft-purple': '0 10px 30px -10px rgba(167, 139, 174, 0.25)',
        'luxury': '0 20px 40px -15px rgba(73, 54, 79, 0.12)',
        'gold-glow': '0 0 25px rgba(199, 167, 123, 0.35)',
        'card-elevated': '0 12px 35px -5px rgba(73, 54, 79, 0.08), 0 4px 12px -2px rgba(73, 54, 79, 0.04)',
      },
      backgroundImage: {
        'lilac-gradient': 'linear-gradient(135deg, #FFFCFE 0%, #F3ECF7 50%, #E9DDF0 100%)',
        'card-gradient': 'linear-gradient(180deg, rgba(255, 252, 254, 0.95) 0%, rgba(243, 236, 247, 0.9) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #DFCCA9 0%, #C7A77B 50%, #B08C5D 100%)',
        'plum-gradient': 'linear-gradient(135deg, #49364F 0%, #322337 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'petal': 'petalFall 10s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        },
        petalFall: {
          '0%': { transform: 'translate(0, -10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translate(100px, 100vh) rotate(360deg)', opacity: '0' },
        }
      }
    },
  },
  plugins: [],
};
export default config;

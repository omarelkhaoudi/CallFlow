export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "ui-sans-serif", "system-ui"]
      },
      colors: {
        ink: "#06080c",
        panel: "#0b0e14",
        line: "rgba(255,255,255,0.06)"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(20, 184, 166, 0.15)",
        card: "0 4px 20px rgba(0, 0, 0, 0.4)"
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    }
  },
  plugins: []
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        valentine: {
          50: "#fff0f1",
          100: "#ffe3e5",
          200: "#ffcdd2",
          300: "#ffa8b0",
          400: "#ff7382",
          500: "#fe3d52",
          600: "#ed1833",
          700: "#c80d25",
          800: "#a60f22",
          900: "#8c1221",
        },
      },
      fontFamily: {
        'dancing': ['"Dancing Script"', 'cursive'],
        'poppins': ['Poppins', 'sans-serif'],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 3s infinite",
        "bounce-slow": "bounce 3s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
    },
  },
  plugins: [],
};

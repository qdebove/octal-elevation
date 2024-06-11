import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        quicksand: ["Quicksand", "sans-serif"],
      },
      backgroundImage: {
        customGradient:
          "linear-gradient(135deg, #fffbf3 0%, #fff3da 50%, #ffede5 100%)",
      },
      colors: {
        primary: {
          50: "#e7edf0",
          100: "#cfdde1",
          200: "#b7cdd2",
          300: "#9fbdc3",
          400: "#87adb4",
          500: "#6e8c93", // base primary color
          600: "#5a7176",
          700: "#46565a",
          800: "#323b3d",
        },
        secondary: {
          50: "#e9e9e4",
          100: "#d4d4c8",
          200: "#bfbfac",
          300: "#a9aa91",
          400: "#949576",
          500: "#7f8060", // base secondary color
          600: "#67684d",
          700: "#4f503a",
          800: "#373827",
        },
        tertiary: {
          50: "#f2e7e1",
          100: "#e5cfc4",
          200: "#d8b7a7",
          300: "#cc9f8a",
          400: "#bf876e",
          500: "#b27052", // base tertiary color
          600: "#905943",
          700: "#6e4233",
          800: "#4c2b23",
        },
        alert: {
          50: "#fff4e6",
          100: "#ffeacc",
          200: "#ffd599",
          300: "#ffc066",
          400: "#ffac33",
          500: "#ff9800", // base alert color
          600: "#cc7a00",
          700: "#995c00",
          800: "#663d00",
        },
        error: {
          50: "#ffe6e6",
          100: "#ffcccc",
          200: "#ff9999",
          300: "#ff6666",
          400: "#ff3333",
          500: "#ff0000", // base error color
          600: "#cc0000",
          700: "#990000",
          800: "#660000",
        },
        warning: {
          50: "#fff8e6",
          100: "#fff0cc",
          200: "#ffe199",
          300: "#ffd266",
          400: "#ffc333",
          500: "#ffb400", // base warning color
          600: "#cc9000",
          700: "#996c00",
          800: "#664800",
        },
        success: {
          50: "#e6f4e6",
          100: "#cceacc",
          200: "#99d599",
          300: "#66c066",
          400: "#33ac33",
          500: "#009800", // base success color
          600: "#007a00",
          700: "#005c00",
          800: "#003d00",
        },
        info: {
          50: "#e6f0f9",
          100: "#cce1f2",
          200: "#99c3e5",
          300: "#66a5d8",
          400: "#3388cc",
          500: "#006bba", // base info color
          600: "#005493",
          700: "#003c6d",
          800: "#002546",
        },
      },
      animation: {
        moveBackground: "moveBackground 120s linear infinite",
      },
    },
  },
  variants: {
    extend: {
      animation: ["responsive"],
    },
  },
  plugins: [],
};
export default config;
/*
theme: {
    extend: {
      fontFamily: {
        cormorant: ["Cormorant Garamond", "serif"],
      },
      colors: {
        defaultBackground: "#fffbf3",
        secondBackground: "#fff3da",
        button: "#5b6b4d",
        buttonHover: "#49563e",
        footer: "#5b6b4d",
        selected: "#bdc8b3",
        subTitle: "#a08d77",
        success: "#68a357",
        error: "#d9534f",
      },
      textColor: {
        title: "#5c655a",
        subTitle: "#a08d77",
        text: "#75736b",
        background: "#fffbf3",
        secondBackground: "#fff3da",
        success: "#68a357",
        error: "#d9534f",
      },
      borderColor: {
        default: "#5b6b4d",
        success: "#68a357",
        error: "#d9534f",
      },
    },
  },

*/

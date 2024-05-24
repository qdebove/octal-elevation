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
        cormorant: ['"Cormorant Garamond"', "serif"],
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
  plugins: [],
};
export default config;

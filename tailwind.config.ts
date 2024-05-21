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
        cormorant: ['"Cormorant Garamond"', 'serif'],
      },
      colors: {
        defaultBackground: "#fffbf3",
      },
      textColor: {
        title: "#5c655a",
        text: "#928f85"
      },
    },
  },
  plugins: [],
};
export default config;

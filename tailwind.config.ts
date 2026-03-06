import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "gov-blue": "#11184B",
      },
      fontFamily: {
        sans: [
          "Uni Neue",
          "Calibri",
          "Segoe UI",
          "Candara",
          "Trebuchet MS",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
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

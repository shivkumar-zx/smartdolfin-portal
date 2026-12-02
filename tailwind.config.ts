import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0284c7',
          600: '#0369a1',
          700: '#075985',
          900: '#0F0F30',
        },
        sd: {
          navy: '#0F0F30',
          dark: '#0d1029',
          gold: '#EABF56',
          goldHover: '#eebd53',
          goldText: '#48370E',
          gray: '#666666',
          surface: '#F3F4F6',
        },
      },
      fontFamily: {
        heading: ['Eurostile-Med', 'Eurostile-Reg', 'system-ui', 'sans-serif'],
        sans: ['GeneralSans-Regular', 'GeneralSans-Medium', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

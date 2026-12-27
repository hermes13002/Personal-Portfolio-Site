/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        paper: '#F4F4F0',
        surface: '#FFFFFF',
        ink: '#0B0B0D',
        coal: '#111215',
        cardDark: '#1A1C22',
        acid: {
          DEFAULT: '#22C55E',
          bright: '#4ADE80',
          neon: '#00E676',
          deep: '#15803D',
          soft: '#DCFCE7',
        },
      },
      boxShadow: {
        'brutal-sm': '3px 3px 0px 0px #0B0B0D',
        brutal: '5px 5px 0px 0px #0B0B0D',
        'brutal-lg': '8px 8px 0px 0px #0B0B0D',
        'brutal-dark-sm': '3px 3px 0px 0px #22C55E',
        'brutal-dark': '5px 5px 0px 0px #22C55E',
        'brutal-dark-lg': '8px 8px 0px 0px #22C55E',
        'brutal-green': '5px 5px 0px 0px #22C55E',
      },
    },
  },
  plugins: [],
};

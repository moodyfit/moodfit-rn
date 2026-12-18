/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        'paper-2': '#F2F1EE',
        'paper-3': '#ECEAE4',
        ink: '#1A1A1A',
        'ink-soft': '#8A8A86',
        'ink-faint': '#B0AFA9',
        line: '#E7E5DF',
        accent: '#1A1A1A',
      },
    },
  },
  plugins: [],
};

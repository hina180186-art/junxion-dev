/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F3',
        cream: '#F2EDE2',
        hairline: '#E6E0D4',
        obsidian: '#0B0F0D',
        crimson: '#C81E1E',
        terracotta: {
          DEFAULT: '#B54D28',
          hover: '#9A3F1F',
        },
        emeraldGlow: '#123C2D',
        champagne: '#D4B996',
        ink: '#161513',
        mutedInk: '#66615A',
        darkMuted: '#A3ABA7',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        technical: '0.18em',
      },
    },
  },
  plugins: [],
};

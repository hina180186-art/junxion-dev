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
        sage: '#E6F0EC',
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
      borderRadius: {
        card: '20px',
        'card-lg': '24px',
        control: '12px',
      },
      boxShadow: {
        card: '0 14px 36px -14px rgba(22, 21, 19, 0.06)',
        'card-hover': '0 22px 50px -16px rgba(22, 21, 19, 0.12)',
        floating: '0 28px 70px -18px rgba(11, 15, 13, 0.22)',
        cta: '0 10px 28px -8px rgba(181, 77, 40, 0.45)',
      },
      letterSpacing: {
        editorial: '-0.035em',
        technical: '0.18em',
      },
    },
  },
  plugins: [],
};

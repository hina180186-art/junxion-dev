/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141512',
        warmCanvas: '#F4F1E9',
        electricLime: '#D7F36A',
        pureWhite: '#FFFFFF',
        softGraphite: '#272922',
        mutedStone: '#A9A99F',
        borderNeutral: '#DDDAD0',
      },
      fontFamily: {
        sans: ['"DM Sans"', '"DM Sans Fallback"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Space Grotesk Fallback"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Instrument Serif Fallback"', 'Georgia', 'serif'],
      },
      borderRadius: {
        card: '20px',
        'card-lg': '24px',
        control: '12px',
      },
      boxShadow: {
        card: '0 14px 36px -14px rgba(20, 21, 18, 0.06)',
        'card-hover': '0 22px 50px -16px rgba(20, 21, 18, 0.12)',
        floating: '0 28px 70px -18px rgba(20, 21, 18, 0.24)',
        limeGlow: '0 12px 32px -10px rgba(215, 243, 106, 0.45)',
      },
      letterSpacing: {
        editorial: '-0.035em',
        technical: '0.16em',
      },
    },
  },
  plugins: [],
};

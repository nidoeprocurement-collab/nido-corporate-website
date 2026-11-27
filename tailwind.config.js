/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#091222',
          900: '#101D36',
          800: '#17284A',
          700: '#21365F',
        },
        brand: {
          600: '#1C57B0',
          500: '#246BCE',
          400: '#4587DF',
          100: '#D6E6FA',
          50: '#EAF2FC',
        },
        surface: {
          bg: '#F3F6FA',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
        ink: {
          primary: '#17243A',
          secondary: '#667085',
        },
        success: {
          600: '#16A36A',
          50: '#ECFDF5',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Manrope"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(16, 29, 54, 0.06), 0 8px 24px rgba(16, 29, 54, 0.04)',
        elevated: '0 12px 32px rgba(16, 29, 54, 0.09)',
      },
    },
  },
  plugins: [],
};


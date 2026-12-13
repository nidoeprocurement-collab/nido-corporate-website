/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Royal NIDO design tokens
        nido: {
          blue: '#2B3FE8',
          violet: '#6D28D9',
          cyan: '#0EA5E9',
          ink: '#0D1530',
          muted: '#5B6680',
          lime: '#EAD28B',
          gold: '#EAD28B',
          line: '#E2E5F1',
          soft: '#F5F6FB',
          'tint-blue': '#EEF0FF',
          'tint-indigo': '#F2EEFF',
          'tint-mist': '#F8F9FD',
        },
        // Preserved semantic tokens mapped to the royal palette
        navy: {
          950: '#070C1D',
          900: '#0D1530',
          800: '#162147',
          700: '#213063',
        },
        brand: {
          600: '#1E2FC7',
          500: '#2B3FE8',
          400: '#5B6CF5',
          100: '#DCE1FF',
          50: '#EEF0FF',
        },
        surface: {
          bg: '#F5F6FB',
          card: '#FFFFFF',
          border: '#E2E5F1',
          tint: '#F8F9FD',
        },
        ink: {
          DEFAULT: '#0D1530',
          primary: '#0D1530',
          secondary: '#5B6680',
          muted: '#5B6680',
        },
        success: {
          600: '#16A36A',
          50: '#ECFDF5',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Arial', 'system-ui', 'sans-serif'],
        display: ['"Manrope"', 'Arial', 'system-ui', 'sans-serif'],
        serif: ['Georgia', '"Times New Roman"', 'serif'],
      },
      borderRadius: {
        card: '14px',
        panel: '16px',
        hero: '28px',
        pill: '30px',
      },
      maxWidth: {
        nido: '1400px',
      },
      boxShadow: {
        card: '0 2px 6px rgba(13, 21, 48, 0.04), 0 12px 28px rgba(43, 63, 232, 0.05)',
        elevated: '0 20px 54px rgba(13, 21, 48, 0.09)',
        workspace: '0 28px 56px rgba(43, 63, 232, 0.16)',
        floating: '0 12px 32px rgba(13, 21, 48, 0.09)',
        cta: '0 10px 26px rgba(43, 63, 232, 0.24)',
      },
    },
  },
  plugins: [],
};


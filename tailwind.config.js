/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Reference design tokens
        nido: {
          blue: '#2449ec',
          ink: '#142342',
          muted: '#627086',
          lime: '#d9fc75',
          line: '#e1e6f0',
          soft: '#f3f6fc',
          'tint-blue': '#eaf0ff',
          'tint-indigo': '#eef2ff',
          'tint-mist': '#f6f8fd',
        },
        // Preserved semantic tokens mapped to the reference palette
        navy: {
          950: '#091222',
          900: '#142342',
          800: '#1c2f57',
          700: '#273f6e',
        },
        brand: {
          600: '#1b3cd1',
          500: '#2449ec',
          400: '#4a6cf2',
          100: '#d8e4ff',
          50: '#eaf0ff',
        },
        surface: {
          bg: '#f3f6fc',
          card: '#ffffff',
          border: '#e1e6f0',
          tint: '#f6f8fd',
        },
        ink: {
          DEFAULT: '#142342',
          primary: '#142342',
          secondary: '#627086',
          muted: '#627086',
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
        card: '0 1px 3px rgba(20, 35, 66, 0.05), 0 8px 24px rgba(20, 35, 66, 0.04)',
        elevated: '0 18px 50px rgba(35, 55, 93, 0.08)',
        workspace: '0 25px 45px rgba(40, 76, 166, 0.13)',
        floating: '0 10px 30px rgba(40, 76, 166, 0.07)',
        cta: '0 8px 22px rgba(36, 73, 236, 0.15)',
      },
    },
  },
  plugins: [],
};


/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F9FAFB',
        card: '#FFFFFF',
        hairline: '#E5E7EB',
        ink: '#111827',
        muted: '#6B7280',
        accent: {
          DEFAULT: '#0D9488', // teal-600
          soft: '#0D948814',
        },
        danger: {
          DEFAULT: '#EF4444',
          soft: '#EF444414',
        },
        warn: '#F59E0B',
      },
      borderRadius: {
        card: '8px',
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(16, 24, 40, 0.04)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#25272B',
          secondary: '#30343A',
        },
        accent: {
          DEFAULT: '#DC2626',
          hover: '#EF4444',
        },
        ink: {
          DEFAULT: '#FFFFFF',
          muted: '#BFC3C9',
        },
        card: '#30343A',
        border: '#454A52',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(220, 38, 38, 0.55)',
        card: '0 10px 30px -15px rgba(0, 0, 0, 0.6)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(20px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-15px, 15px) scale(0.95)' },
        },
      },
      animation: {
        blob: 'blob 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
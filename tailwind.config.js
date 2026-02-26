/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sky: { DEFAULT: '#0A6EBD', mid: '#1481D6', lt: '#3A9FE8', pale: '#D6ECFB', faint: '#EBF5FD' },
        teal: { DEFAULT: '#0B9E94', lt: '#13C0B5' },
        coral: '#E85D3A',
        sun: { DEFAULT: '#F5A623', pale: '#FEF3DC' },
        red: { DEFAULT: '#D93025', pale: '#FDECEB' },
        ink: { DEFAULT: '#0D1F35', mid: '#1E3A5F', soft: '#4A6580' },
        mist: '#8EA8C0',
        off: '#F4F8FC',
        border: { DEFAULT: '#D8E8F4', lt: '#EBF3FA' },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
      },
      boxShadow: {
        card: '0 2px 10px rgba(13,31,53,0.05)',
        cta: '0 6px 24px rgba(10,110,189,0.35), 0 2px 8px rgba(10,110,189,0.2)',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease both',
        'slide-in': 'slideIn 0.28s cubic-bezier(0.25,0.46,0.45,0.94) both',
      },
      keyframes: {
        slideUp: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideIn: { from: { opacity: '0', transform: 'translateX(32px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
};

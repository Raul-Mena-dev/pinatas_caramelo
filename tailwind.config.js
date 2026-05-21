/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        candy: {
          pink: '#ef3d8f',
          yellow: '#ffd34e',
          sky: '#35b9f6',
          purple: '#8d5cf6',
          mint: '#5ee6b2',
          coral: '#ff7066',
          ink: '#2a2340',
        },
      },
      boxShadow: {
        soft: '0 18px 60px rgba(42, 35, 64, 0.14)',
        pop: '0 12px 28px rgba(239, 61, 143, 0.22)',
      },
      fontFamily: {
        display: ['Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

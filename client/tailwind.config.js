/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2F0E9',
        paperDark: '#E7E3D8',
        ink: '#15171A',
        inkSoft: '#2B2E33',
        slate: '#8B8680',
        blueprint: '#2F5EFF',
        signal: '#C7FF3E',
        rust: '#A5573A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        blueprint:
          'linear-gradient(rgba(47,94,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(47,94,255,0.06) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '24px 24px',
      },
    },
  },
  plugins: [],
};

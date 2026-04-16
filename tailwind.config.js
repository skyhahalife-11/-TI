/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        body: ['"Noto Sans SC"', 'sans-serif'],
      },
      colors: {
        pixel: {
          bg:     '#0a0a0f',
          panel:  '#12121a',
          border: '#2a2a3d',
          dim:    '#1a1a2e',
        },
      },
      boxShadow: {
        'pixel-sm': '2px 2px 0px rgba(0,0,0,0.8)',
        'pixel':    '4px 4px 0px rgba(0,0,0,0.8)',
        'pixel-lg': '6px 6px 0px rgba(0,0,0,0.9)',
      },
      animation: {
        'blink':    'blink 1s step-end infinite',
        'pixel-in': 'pixelIn 0.3s steps(4) forwards',
        'flicker':  'flicker 0.15s steps(2) 3',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        pixelIn: {
          '0%':   { transform: 'scale(1.08)', filter: 'brightness(2)' },
          '100%': { transform: 'scale(1)',    filter: 'brightness(1)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.6' },
        },
      },
    },
  },
  plugins: [],
}

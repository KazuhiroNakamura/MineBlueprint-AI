import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'minecraft': {
          'grass': '#5D9B47',
          'dirt': '#8B6C42',
          'stone': '#7F7F7F',
          'wood': '#9C6B30',
          'leaves': '#3D8B37',
          'water': '#3F76E4',
          'sand': '#DBD3A0',
          'dark': '#1A1A2E',
          'darker': '#0F0F1A',
        },
        'accent': {
          'emerald': '#50C878',
          'gold': '#FFD700',
          'ruby': '#E0115F',
        },
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'display': ['"Orbitron"', 'sans-serif'],
        'body': ['"Rajdhani"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grid-pattern': 'linear-gradient(rgba(80, 200, 120, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(80, 200, 120, 0.1) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '20px 20px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in': 'fade-in 0.6s ease-out',
        'rotate-slow': 'rotate-slow 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(80, 200, 120, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(80, 200, 120, 0.6)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'rotate-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;




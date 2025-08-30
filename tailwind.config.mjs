/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        dark: '#0a0a0a',
        darker: '#050505',
        accent: '#ffb3ba',
        'accent-hover': '#ff8fa3',
        border: '#1a1a1a',
        'text-primary': '#ffffff',
        'text-secondary': '#cccccc',
        'text-muted': '#888888',
        'text-dim': '#666666',
        'text-code': '#999999',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'blink': 'blink 1s infinite',
        'scan': 'scan 3s infinite',
        'shine': 'shine 2s infinite',
        'fill-bar': 'fillBar 1.5s ease forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        scan: {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
        shine: {
          '0%': { transform: 'translateX(-100px)' },
          '100%': { transform: 'translateX(100px)' },
        },
        fillBar: {
          '0%': { width: '0' },
          '100%': { width: 'var(--skill-level)' },
        },
      },
    },
  },
  plugins: [],
}
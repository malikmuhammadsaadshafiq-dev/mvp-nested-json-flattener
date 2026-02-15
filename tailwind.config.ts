import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        archivo: ['Archivo', 'sans-serif'],
        system: ['Inter', 'SF Pro', 'system-ui', 'sans-serif'],
      },
      colors: {
        'neo-bg': '#FFFEF0',
        'neo-accent': '#FF6B6B',
        'neo-dark': '#1a1a1a',
        'bg-base': 'var(--bg-base)',
        'bg-raised': 'var(--bg-raised)',
        'bg-overlay': 'var(--bg-overlay)',
        'bg-hover': 'var(--bg-hover)',
        'bg-active': 'var(--bg-active)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-tertiary': 'var(--text-tertiary)',
        'border-default': 'var(--border-default)',
        'border-strong': 'var(--border-strong)',
        'accent': 'var(--accent)',
        'accent-hover': 'var(--accent-hover)',
      },
      boxShadow: {
        'neo': '8px 8px 0 0 #000',
        'neo-sm': '4px 4px 0 0 #000',
        'neo-hover': '12px 12px 0 0 #000',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
    },
  },
  plugins: [],
}
export default config
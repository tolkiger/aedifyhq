import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0a',
        'dark-surface': '#111111',
        'dark-border': '#1f1f1f',
        'text-primary': '#ffffff',
        'text-secondary': '#a0a0a0',
        'accent-blue': '#3b82f6',
        'accent-blue-hover': '#2563eb',
        'accent-amber': '#f59e0b',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #0a0a0a 0%, #0f1a2e 100%)',
      },
    },
  },
  plugins: [],
}
export default config

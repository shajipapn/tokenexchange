import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#030712',
          900: '#0f172a',
        },
      },
      animation: {
        'slide-up': 'slideInUp 0.5s ease-out',
      },
    },
  },
  plugins: [],
}
export default config

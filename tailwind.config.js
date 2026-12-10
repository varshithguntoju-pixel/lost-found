/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#0B0E14',
          secondary: '#101521',
          card: '#151A24',
          hover: '#1E2433',
        },
        violet: {
          accent: '#8B5CF6',
          light: '#A78BFA',
          glow: 'rgba(139, 92, 246, 0.15)',
        },
        cyan: {
          accent: '#06B6D4',
          light: '#22D3EE',
          glow: 'rgba(6, 182, 212, 0.15)',
        },
        status: {
          success: '#10B981',
          pending: '#F59E0B',
          warning: '#F43F5E',
          info: '#3B82F6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'glow-violet': '0 0 25px -5px rgba(139, 92, 246, 0.3)',
        'glow-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.3)',
        'card': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#256af4",
        "primary-dark": "#1a53c4",
        "secondary": "#a855f7", 
        "background-light": "#f5f6f8",
        "background-dark": "#101622",
        "surface-dark": "#1b1f27",
        "surface-light": "#282e39",
        "text-muted": "#9ca6ba",
        "success": "#10b981",
        "danger": "#ef4444",
        "warning": "#f59e0b",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "body": ["Inter", "sans-serif"],
        "mono": ["JetBrains Mono", "monospace"], 
      },
      boxShadow: {
        'neon': '0 0 20px rgba(37, 106, 244, 0.4)',
        'neon-hover': '0 0 30px rgba(37, 106, 244, 0.6)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}

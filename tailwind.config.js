/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F5C4A', // Smartan Brand - Deep Teal
          hover: '#0A4539',
          light: '#1A7A62',
          50: '#E8F5F1',
          100: '#C5E8DE',
          200: '#9ED9C9',
          300: '#77CAB4',
          400: '#50BB9F',
          500: '#29AC8A',
          600: '#1F8A6E',
          700: '#166852',
          800: '#0F5C4A',
          900: '#0A4539',
        },
        secondary: {
          DEFAULT: '#A6A6A6', // Smartan Brand Bible - Gray
          dark: '#808080',
          light: '#D9D9D9',
        },
        accent: {
          teal: '#00BCD4',
          cyan: '#00E5FF',
          lime: '#76FF03',
          amber: '#FFC107',
        },
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        gray: {
          50: '#F9FAFB',
          100: '#F3F4F6',
          200: '#E5E7EB',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'Helvetica', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '8px',
        xl: '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.06)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.2), 0 20px 50px -10px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(15, 92, 74, 0.3)',
        'glow-strong': '0 0 30px rgba(15, 92, 74, 0.5)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0F5C4A 0%, #1A7A62 100%)',
        'gradient-accent': 'linear-gradient(135deg, #00BCD4 0%, #00E5FF 100%)',
        'gradient-success': 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1F2937 0%, #111827 100%)',
        'gradient-radial': 'radial-gradient(circle at top right, #0F5C4A 0%, #0A4539 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

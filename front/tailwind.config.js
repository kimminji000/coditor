/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Paperozi', 'sans-serif'],
      },
      colors: {
        // Primary: Blue - 메인 브랜드 컬러 (#57AAF2, #5096F2, #4E94BF)
        primary: {
          50: '#E8F5FE', // lightest tint
          100: '#D1EBFD',
          200: '#A3D7FB',
          300: '#75C3F9',
          400: '#57AAF2', // 메인 밝은 파랑
          500: '#5096F2', // 네비 파랑
          600: '#4E94BF', // 중간 파랑
          700: '#3A7099',
          800: '#2A5373',
          900: '#1A364D', // darkest shade
          950: '#0D1B26',
        },
        // Secondary: Sky Blue - 부드러운 보조 컬러 (#88D4F2)
        secondary: {
          50: '#F0FAFF',
          100: '#E0F5FF',
          200: '#C1EBFF',
          300: '#88D4F2', // 메인 하늘색
          400: '#5EC2EF',
          500: '#3DB1EB',
          600: '#2A9DD9',
          700: '#2082B8',
          800: '#1A6794',
          900: '#144D70',
        },
        // Accent: Green & Yellow - 강조 및 인터랙션 (#70BF4B, #F2DC6B)
        accent: {
          50: '#F4FCF0',
          100: '#E6F9DC',
          200: '#CDF3B9',
          300: '#A3E888',
          400: '#70BF4B', // 메인 연두
          500: '#5CAF3B',
          600: '#4A9530',
          700: '#3B7826',
          800: '#2D5C1E',
          900: '#1F4015',
        },
        // Yellow Accent - 강조용 노란색 (#F2DC6B)
        yellow: {
          50: '#FFFDF5',
          100: '#FFFAEB',
          200: '#FFF5D6',
          300: '#FFEFC2',
          400: '#F2DC6B', // 메인 노랑
          500: '#E6C955',
          600: '#D4B43F',
          700: '#B89B2E',
          800: '#947D24',
          900: '#6B5A1A',
        },
        // Purple Element - 요소 색상 (#886BF2)
        purple: {
          50: '#F5F3FF',
          100: '#EBE6FF',
          200: '#D7CDFF',
          300: '#C3B4FF',
          400: '#886BF2', // 메인 보라
          500: '#7455E0',
          600: '#6041CC',
          700: '#4D33A8',
          800: '#3A2684',
          900: '#271A60',
        },
        // Background Colors
        background: {
          light: '#FAFBFC', // 매우 밝은 회색 (거의 흰색)
          'light-card': '#FFFFFF',
          dark: '#222426', // 다크 그레이 (#222426)
          'dark-card': '#2A2C2E',
          'dark-elevated': '#34363A',
        },
        // Text Colors
        text: {
          'light-primary': '#1A1C1E', // 매우 어두운 회색 (거의 검정)
          'light-secondary': '#3A3C3E',
          'light-tertiary': '#5A5C5E',
          'dark-primary': '#F2F2F2', // 밝은 회색
          'dark-secondary': '#C8CACC',
          'dark-tertiary': '#9A9C9E',
        },
        // Border Colors
        border: {
          light: '#D4D6D8',
          'light-strong': '#B8BABC',
          dark: '#3A3C3E',
          'dark-strong': '#4A4C4E',
        },
      },
      // Subtle Shadow & Glassmorphism
      boxShadow: {
        'glass-light': '0 8px 32px 0 rgba(87, 170, 242, 0.12)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
        'elevated-light': '0 20px 40px -12px rgba(87, 170, 242, 0.18)',
        'elevated-dark': '0 20px 40px -12px rgba(0, 0, 0, 0.6)',
        'glow-accent': '0 0 24px rgba(112, 191, 75, 0.4)',
        'glow-primary': '0 0 24px rgba(87, 170, 242, 0.4)',
        'glow-yellow': '0 0 24px rgba(242, 220, 107, 0.5)',
      },
      // Background Gradients
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #5096F2 0%, #4E94BF 100%)',
        'gradient-secondary':
          'linear-gradient(135deg, #88D4F2 0%, #57AAF2 100%)',
        'gradient-accent': 'linear-gradient(135deg, #70BF4B 0%, #5CAF3B 100%)',
        'gradient-yellow': 'linear-gradient(135deg, #F2DC6B 0%, #E6C955 100%)',
        'gradient-hero-light':
          'linear-gradient(135deg, #F2F2F2 0%, #E0F5FF 50%, #F4FCF0 100%)',
        'gradient-hero-dark':
          'linear-gradient(135deg, #222426 0%, #2A5373 50%, #1F4015 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

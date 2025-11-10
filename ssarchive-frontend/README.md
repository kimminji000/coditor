# SSArchive Frontend

SSAFY 학생들을 위한 프로젝트 아카이빙 및 성장 관리 플랫폼 프론트엔드

## 🚀 Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS 3
- **State Management**: Zustand
- **Routing**: React Router DOM v6
- **Icons**: lucide-react
- **Animations**: framer-motion
- **Charts**: recharts
- **Markdown**: react-markdown
- **Code Highlighting**: react-syntax-highlighter
- **Date Handling**: date-fns
- **Notifications**: react-hot-toast

## 📁 Project Structure

```
src/
├── assets/              # Static resources (images, fonts, etc.)
├── api/                 # API client and endpoints
├── components/          # React components
│   ├── common/         # Reusable common components
│   ├── layout/         # Layout components (Header, Sidebar, etc.)
│   ├── onboarding/     # Onboarding flow components
│   ├── auth/           # Authentication related components
│   ├── dashboard/      # Dashboard page components
│   ├── project/        # Project management components
│   ├── chat/           # Chat interface components
│   ├── growth/         # Growth report components
│   ├── settings/       # Settings page components
│   └── charts/         # Chart components (wrappers for recharts)
├── hooks/              # Custom React hooks
├── stores/             # Zustand state stores
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── styles/             # Global styles and CSS
├── pages/              # Page components (top-level views)
├── routes/             # Route configuration
└── constants/          # Application constants
```

## 🛠️ Getting Started

### Prerequisites

- Node.js >= 18
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd ssarchive-frontend
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

4. Start development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎨 Design System

### Colors

The project uses a comprehensive color palette defined in TailwindCSS configuration:

- **Primary**: Blue shades for main brand colors
- **Secondary**: Purple shades for accents
- **Success**: Green shades for success states
- **Warning**: Yellow shades for warnings
- **Error**: Red shades for error states
- **Gray**: Grayscale for neutral elements

### Spacing

Custom spacing tokens for consistent layouts:
- Layout spacing: `layout-xs` to `layout-2xl`
- Component spacing: `comp-xs` to `comp-xl`

### Typography

- **Sans**: Pretendard (Korean), Inter (English)
- **Mono**: Fira Code (Code blocks)

### Dark Mode

The application supports dark mode using TailwindCSS's class-based dark mode.

## 🔧 Path Aliases

The following path aliases are configured for cleaner imports:

```typescript
@/              -> src/
@components/    -> src/components/
@hooks/         -> src/hooks/
@stores/        -> src/stores/
@types/         -> src/types/
@utils/         -> src/utils/
@styles/        -> src/styles/
@pages/         -> src/pages/
@routes/        -> src/routes/
@api/           -> src/api/
@constants/     -> src/constants/
@assets/        -> src/assets/
```

## 🧩 Key Features

- ✨ Modern React with TypeScript
- 🎨 Beautiful UI with TailwindCSS
- 🌙 Dark mode support
- 📱 Responsive design
- ♿ Accessible components
- 🚀 Fast development with Vite
- 📦 Optimized production builds
- 🎯 Type-safe development

## 📝 Code Style

This project uses:
- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety

Configuration files:
- `.eslintrc.cjs` - ESLint configuration
- `.prettierrc` - Prettier configuration
- `tsconfig.json` - TypeScript configuration

## 🤝 Contributing

1. Follow the existing code style
2. Write meaningful commit messages
3. Ensure all TypeScript types are properly defined
4. Test your changes before submitting

## 📄 License

[Add your license here]

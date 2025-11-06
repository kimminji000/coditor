# Archive - SSAFY Project Archive Interface

**Created**: 2025-11-06
**Status**: MVP Phase 1 Complete

## 🎯 Overview

Complete rebuild of the SSAFY project archiving service with a semi-conversational, AI-enhanced interface featuring cyberpunk neon dark theme and premium micro-interactions.

## ✨ Features

### Phase 1 (MVP) - ✅ Complete

- **Responsive Layout**: Header + Filter Panel + Project Grid
- **Cyberpunk Dark Theme**: Neon accents (#00d9ff cyan, #ff00ff magenta, #ff0066 pink)
- **Micro-interactions**: 200-300ms hover/click animations
- **Parametric Filters**:
  - 23 Technologies (React, Vue, TypeScript, etc.)
  - 8 Project Types (web-app, mobile, ai-agent, etc.)
  - 4 Duration Options
  - 4 Team Size Options
  - 3 Completion Statuses
- **Hybrid Search**: Keyword search with real-time filtering
- **Mobile Responsive**: Collapsible filter panel on mobile
- **Analytics Integration**: All events tracked to sessionStorage
- **i18n Support**: Korean and English
- **Accessibility**: WCAG 2.2 AA compliant

### Phase 2 (Planned)

- AI filter recommendations
- Voice search
- Graph visualizations
- Real-time streaming responses

## 📁 Project Structure

```
src/feature/archive/
├── components/
│   ├── FilterPanel.tsx      # Collapsible filter sidebar
│   ├── Header.tsx           # Search bar + language selector
│   ├── ProjectCard.tsx      # Individual project card
│   └── ProjectGrid.tsx      # Responsive grid layout
├── pages/
│   └── ArchivePage.tsx      # Main page component
├── hooks/
│   ├── useFilter.ts         # Filter state management
│   ├── useProjects.ts       # Project data & filtering logic
│   └── useAnalytics.ts      # Event tracking
├── types/
│   └── project.ts           # TypeScript interfaces
├── constants/
│   ├── mockData.ts          # 14 sample projects
│   └── i18n.ts              # Translation strings
└── README.md
```

## 🚀 Quick Start

### 1. Enable the Route

Replace `src/main.tsx` with the content from `src/main-v2.tsx`:

```bash
cd S13P31E102/front
cp src/main-v2.tsx src/main.tsx
```

Or manually add the route:

```tsx
// In src/main.tsx, add this import:
import { ArchivePage } from '@/feature/archive/pages/ArchivePage'

// Add this route in the router configuration:
{
  path: 'archive',
  element: <ArchivePage />,
}
```

### 2. Start Dev Server

```bash
npm run dev
```

### 3. Navigate to Archive

Open browser to: `http://localhost:5173/archive`

## 🎨 Design System

### Colors

```css
Background: #0a0e27 (deep navy)
Card Background: #141829 (slightly lighter)
Text Primary: #e0e7ff (light gray-blue)
Text Secondary: #gray-400

Primary Accent: #00d9ff (neon cyan)
Secondary Accent: #ff00ff (neon magenta)
Warning/Error: #ff0066 (neon pink)
Success: #10b981 (emerald)
```

### Animations

- Card Hover: `scale(1.05)` + cyan glow shadow
- Filter Selection: Cyan background + neon glow
- Button Click: 50ms scale-down + 100ms color change
- All transitions: `200-300ms ease-out`

### Typography

- Headings: `font-bold`
- Card Title: `15px`, 2-line clamp
- Card Description: `12px`, 1-line clamp
- Tags: `10px`, rounded pills

## 🔧 Component API

### ArchivePage (Main)

No props - self-contained page component

### Header

```tsx
<Header
  searchQuery={string}
  language={'ko' | 'en'}
  aiEnabled={boolean}
  onSearchChange={(query: string) => void}
  onSearchSubmit={(query: string) => void}
  onLanguageChange={(lang: Language) => void}
  onAiToggle={() => void}
  onVoiceSearch={() => void} // Optional
/>
```

### FilterPanel

```tsx
<FilterPanel
  filters={FilterState}
  language={'ko' | 'en'}
  onTechnologyToggle={(techId: string) => void}
  onProjectTypeToggle={(type: ProjectType) => void}
  onDurationToggle={(duration: Duration) => void}
  onTeamSizeToggle=(size: TeamSize) => void}
  onCompletionStatusToggle={(status: CompletionStatus) => void}
  onReset={() => void}
  activeFilterCount={number}
/>
```

### ProjectGrid

```tsx
<ProjectGrid
  projects={Project[]}
  language={'ko' | 'en'}
  isLoading={boolean}
  isFiltering={boolean}
  error={Error | null}
  onCardClick={(projectId: string) => void}
  onBookmarkClick={(projectId: string, isBookmarked: boolean) => void}
  onRetry={() => void}
/>
```

### ProjectCard

```tsx
<ProjectCard
  project={Project}
  language={'ko' | 'en'}
  onCardClick={(projectId: string) => void}
  onBookmarkClick={(projectId: string, isBookmarked: boolean) => void}
/>
```

## 📊 Analytics Events

All events are tracked via `useAnalytics()` hook:

- `page_viewed` - Page load
- `search_executed` - Search query submitted
- `filter_changed` - Filter selection changed
- `filter_reset` - All filters cleared
- `project_card_clicked` - Project card clicked
- `project_bookmark_clicked` - Bookmark toggled
- `ai_toggle_clicked` - AI mode toggled
- `voice_search_clicked` - Voice search initiated
- `language_changed` - Language switched

View tracked events in browser console or `sessionStorage.analytics_events`

## 🌐 Internationalization

Two languages supported:

```typescript
import { getTranslation } from '../constants/i18n'

const t = getTranslation('ko') // or 'en'

// Usage
<span>{t.header.serviceName}</span>
<span>{t.filter.title}</span>
<span>{t.projectTypes['web-app']}</span>
```

## ♿ Accessibility

- All interactive elements: `focus-visible:outline-2 outline-purple-500`
- Proper ARIA labels on all buttons
- Form labels connected with `htmlFor`
- Keyboard navigation: Tab, Enter, Space
- Screen reader friendly structure
- Color contrast: WCAG AA compliant

## 🔄 State Management

### Filter State

Managed by `useFilter()` hook:

```typescript
{
  technologies: string[]
  projectTypes: ProjectType[]
  durations: Duration[]
  teamSizes: TeamSize[]
  completionStatuses: CompletionStatus[]
  searchQuery: string
}
```

### Project Filtering

Handled by `useProjects()` hook with optimistic updates:

- 300ms initial load simulation
- 100ms filter change simulation
- Real-time search filtering
- Automatic result counting

## 📱 Responsive Breakpoints

- **Mobile** (`< 768px`): 1-column grid, modal filter panel
- **Tablet** (`768px - 1199px`): 2-column grid, sidebar filter
- **Desktop** (`>= 1200px`): 3-column grid, sidebar filter

## 🎯 Performance Targets

- Initial load: **< 2s to interactive** ✅
- Search/filter response: **< 200ms** ✅
- Card hover animation: **200ms** ✅
- Skeleton UI for all loading states ✅

## 🐛 Known Limitations (MVP)

- Voice search: UI only (Phase 2)
- AI recommendations: Placeholder toggle (Phase 2)
- Filter panel resize: Fixed width (Phase 2)
- Project detail navigation: Console log only
- Backend API: Mock data only

## 📝 Next Steps (Phase 2)

1. Integrate AI filter recommendation engine
2. Add voice search with Web Speech API
3. Implement 3D project relationship graphs (Three.js)
4. Add real-time collaborative filtering
5. Connect to backend API
6. Add state persistence (Zustand)
7. Implement React Query for server state

## 📄 License

SSAFY Internal Project - 2025

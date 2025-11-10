# SSArchive Design System

Complete design system documentation for the SSArchive project.

## 🎨 Color System

Located in: `src/constants/colors.ts`

### Color Palette

**Primary (Blue)**: Main brand color
- `primary-50` to `primary-950`
- Main: `primary-500` (#3b82f6)

**Secondary (Purple)**: Accent color
- `secondary-50` to `secondary-950`
- Main: `secondary-500` (#a855f7)

**Success (Green)**: Success states
- `success-50` to `success-950`
- Main: `success-500` (#22c55e)

**Warning (Yellow)**: Warning states
- `warning-50` to `warning-950`
- Main: `warning-500` (#f59e0b)

**Error (Red)**: Error states
- `error-50` to `error-950`
- Main: `error-500` (#ef4444)

**Gray**: Neutral colors
- `gray-50` to `gray-950`

### Semantic Colors

```typescript
import { semanticColors } from '@constants/colors'

// Text colors
semanticColors.text.primary
semanticColors.text.secondary
semanticColors.text.tertiary
semanticColors.text.disabled

// Background colors
semanticColors.background.primary
semanticColors.background.secondary

// Border colors
semanticColors.border.default
semanticColors.border.focus
semanticColors.border.error
```

## 📝 Typography

Located in: `src/constants/typography.ts`

### Font Sizes

- **Display**: 36px - 72px
- **Headings**: 16px - 32px (h1-h6)
- **Body**: 12px - 18px
- **Caption**: 12px
- **Code**: 14px

### Font Weights

- Thin: 100
- Light: 300
- Normal: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Black: 900

### Font Families

- **Sans**: Pretendard, Inter (Korean/English)
- **Mono**: Fira Code (Code blocks)

### Usage Example

```tsx
import { Typography } from '@components/common'

<Typography variant="h1">Main Heading</Typography>
<Typography variant="body" color="muted">
  Body text content
</Typography>
```

## 🧩 Components

### Button

Located in: `src/components/common/Button.tsx`

**Variants**:
- `primary` - Main action (blue background)
- `secondary` - Secondary action (purple background)
- `outline` - Outlined button
- `ghost` - Transparent background
- `danger` - Destructive actions (red background)

**Sizes**: `xs` | `sm` | `md` | `lg` | `xl`

**Features**:
- Loading state with spinner
- Left/right icon support
- Full width option
- Disabled state
- Keyboard accessible

```tsx
import { Button } from '@components/common'
import { Plus } from 'lucide-react'

<Button variant="primary" size="md" onClick={handleClick}>
  Save Changes
</Button>

<Button 
  variant="outline" 
  leftIcon={<Plus />}
  isLoading={loading}
>
  Add Project
</Button>
```

### Input

Located in: `src/components/common/Input.tsx`

**Features**:
- Label and helper text
- Error state
- Left/right icon support
- Full width option
- Accessible (ARIA labels)

```tsx
import { Input } from '@components/common'
import { Search } from 'lucide-react'

<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  helperText="We'll never share your email"
  error={errors.email}
/>

<Input
  label="Search"
  leftIcon={<Search />}
  placeholder="Search..."
/>
```

### Select

Located in: `src/components/common/Select.tsx`

**Features**:
- Dropdown with options
- Label and helper text
- Error state
- Placeholder option
- Accessible

```tsx
import { Select } from '@components/common'

<Select
  label="Category"
  placeholder="Choose a category"
  options={[
    { value: 'web', label: 'Web Development' },
    { value: 'mobile', label: 'Mobile Development' },
  ]}
  value={selected}
  onChange={(e) => setSelected(e.target.value)}
/>
```

### Checkbox

Located in: `src/components/common/Checkbox.tsx`

**Features**:
- Label and description
- Indeterminate state
- Error state
- Disabled state
- Custom styling

```tsx
import { Checkbox } from '@components/common'

<Checkbox
  label="Accept terms and conditions"
  description="By checking this, you agree to our terms"
  checked={accepted}
  onChange={(e) => setAccepted(e.target.checked)}
/>
```

### RadioGroup

Located in: `src/components/common/RadioGroup.tsx`

**Features**:
- Multiple options
- Label and description per option
- Horizontal/vertical orientation
- Error state
- Helper text

```tsx
import { RadioGroup } from '@components/common'

<RadioGroup
  label="Choose a plan"
  name="plan"
  options={[
    { value: 'free', label: 'Free', description: 'Basic features' },
    { value: 'pro', label: 'Pro', description: 'Advanced features' },
  ]}
  value={plan}
  onChange={(e) => setPlan(e.target.value)}
  orientation="vertical"
/>
```

### Switch

Located in: `src/components/common/Switch.tsx`

**Features**:
- Toggle on/off
- Label and description
- Sizes: `sm` | `md` | `lg`
- Disabled state
- Animated transition

```tsx
import { Switch } from '@components/common'

<Switch
  label="Enable notifications"
  description="Receive updates about your projects"
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
  size="md"
/>
```

### Spinner

Located in: `src/components/common/Spinner.tsx`

**Sizes**: `xs` | `sm` | `md` | `lg` | `xl`
**Colors**: `primary` | `secondary` | `white` | `gray`

```tsx
import { Spinner } from '@components/common'

<Spinner size="md" color="primary" />
```

## 🎭 Usage Guidelines

### Import Components

```tsx
// Import individual components
import { Button, Input, Typography } from '@components/common'

// Or import from specific files
import { Button } from '@components/common/Button'
```

### TailwindCSS Classes

All components use TailwindCSS utility classes with the custom theme:

```tsx
<div className="bg-primary-500 text-white p-layout-md rounded-lg">
  Content
</div>
```

### Dark Mode

Components automatically support dark mode using TailwindCSS dark mode classes:

```tsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100">
  Content adapts to dark mode
</div>
```

### Accessibility

All form components include:
- Proper ARIA labels
- Keyboard navigation
- Focus states
- Screen reader support
- Error announcements

## 📦 Utilities

### cn() - ClassName Utility

Located in: `src/utils/cn.ts`

Combines class names using clsx and tailwind-merge:

```tsx
import { cn } from '@utils/cn'

const className = cn(
  'base-class',
  isActive && 'active-class',
  isPrimary ? 'primary-variant' : 'secondary-variant'
)
```

## 🎨 Demo Page

View all components in action:

```bash
npm run dev
```

Then visit `http://localhost:5173` to see the Design System Demo page showcasing all components.

## 📚 Best Practices

1. **Consistency**: Always use design system components instead of custom implementations
2. **Accessibility**: Ensure all interactive elements are keyboard accessible
3. **Type Safety**: Use TypeScript types provided by components
4. **Dark Mode**: Test all UI in both light and dark modes
5. **Responsiveness**: Use Tailwind responsive classes (sm:, md:, lg:)
6. **Performance**: Import only needed components to minimize bundle size

## 🔧 Customization

To customize the design system:

1. **Colors**: Edit `tailwind.config.js` and `src/constants/colors.ts`
2. **Typography**: Edit `src/constants/typography.ts`
3. **Components**: Extend base components or create new variants
4. **Spacing**: Update spacing values in `tailwind.config.js`

---

For more information, see component source files with detailed JSDoc comments.

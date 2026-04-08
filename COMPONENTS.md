# 🧩 Component Documentation

## Overview

This guide documents each component with examples, props, and extension patterns.

---

## Hero Component

**File**: `src/components/Hero.tsx`

### Purpose
Display the hero section with SWOT definition and introduction.

### Props
None - Static content

### Features
- Gradient background (slate-900 to blue-900)
- Lightbulb icon
- SWOT acronym preview cards
- Responsive typography

### Code Example
```tsx
import Hero from './components/Hero'

export default function Page() {
  return <Hero />
}
```

### Customization
```tsx
// Edit directly in Hero.tsx
const heroTitle = "Your Custom Title"
const heroDescription = "Your custom description"
```

---

## SWOTMatrix Component ⭐ CORE

**File**: `src/components/SWOTMatrix.tsx`

### Purpose
Interactive 2x2 grid displaying Strengths, Weaknesses, Opportunities, Threats.

### Props
```tsx
interface SWOTMatrixProps {
  showInternal: boolean  // Toggle between grouped and compact layouts
}
```

### Features
- **Flip Animation**: Click cards to reveal pro-tips
- **Color Coding**: Each quadrant has distinct color
- **Responsive**: Adapts from 1-column (mobile) to 4-column (desktop)
- **Icon Support**: Uses Lucide React icons
- **Two Layouts**:
  - `showInternal=true`: Groups Internal (S/W) and External (O/T) visually
  - `showInternal=false`: Compact 4-column grid

### Code Example
```tsx
import { useState } from 'react'
import SWOTMatrix from './components/SWOTMatrix'

export default function App() {
  const [showInternal, setShowInternal] = useState(true)

  return (
    <div>
      <SWOTMatrix showInternal={showInternal} />
    </div>
  )
}
```

### Future Enhancement (Part 2 - User Input)

To make this component accept user data and allow editing:

```tsx
interface SWOTMatrixProps {
  showInternal: boolean
  data?: {
    strengths: string[]
    weaknesses: string[]
    opportunities: string[]
    threats: string[]
  }
  editable?: boolean
  onDataChange?: (data: SWOTData) => void
}

// Then in component:
const [localData, setLocalData] = useState(data || EMPTY_DATA)

const handleChange = (quadrant, index, value) => {
  const updated = { ...localData }
  updated[quadrant][index] = value
  setLocalData(updated)
  onDataChange?.(updated)
}
```

### Styling Keys
- `.swot-card`: Base card styling
- `.swot-strength`: Green styling
- `.swot-weakness`: Amber styling
- `.swot-opportunity`: Blue styling
- `.swot-threat`: Red styling

---

## InternalExternalToggle Component

**File**: `src/components/InternalExternalToggle.tsx`

### Purpose
Toggle between view modes for the SWOT matrix.

### Props
```tsx
interface InternalExternalToggleProps {
  showInternal: boolean
  onToggle: (value: boolean) => void
}
```

### Features
- Smooth toggle with shadow effects
- Active state styling
- Responsive button layout

### Code Example
```tsx
const [showInternal, setShowInternal] = useState(true)

return (
  <InternalExternalToggle 
    showInternal={showInternal} 
    onToggle={setShowInternal}
  />
)
```

### Customization
```tsx
// Change button labels
<button>Internal + External</button>  // Change text
<button>Compact View</button>         // Change text

// Adjust styling
// bg-gray-100 → bg-slate-100
// px-6 py-2 → px-8 py-3
```

---

## ExampleSelector Component ⭐ EXTENSIBLE

**File**: `src/components/ExampleSelector.tsx`

### Purpose
Display tabbed real-world SWOT examples.

### Props
None - Self-contained component with internal state

### Features
- Tabbed interface
- 3 pre-loaded examples:
  1. Student Internship
  2. Local Coffee Shop
  3. Tech Startup
- Color-coded quadrants
- Responsive layout

### Example Data Structure
```tsx
interface Example {
  id: string
  name: string
  description: string
  data: {
    strengths: string[]
    weaknesses: string[]
    opportunities: string[]
    threats: string[]
  }
}
```

### Adding New Examples

**Simple**: Add to `EXAMPLES` array in ExampleSelector.tsx

```tsx
const EXAMPLES: Example[] = [
  // ... existing examples ...
  {
    id: 'nonprofit',
    name: 'Non-Profit Organization',
    description: 'A community volunteer network',
    data: {
      strengths: [
        'Passionate volunteer base',
        'Strong community relationships',
        'Tax-exempt status'
      ],
      weaknesses: [
        'Limited funding',
        'Small staff',
        'Outdated technology'
      ],
      opportunities: [
        'Grant funding programs',
        'Corporate partnerships',
        'Virtual volunteering'
      ],
      threats: [
        'Volunteer burnout',
        'Economic recession reducing donations',
        'Competition from larger nonprofits'
      ]
    }
  }
]
```

**Advanced**: Load from API

```tsx
const [examples, setExamples] = useState<Example[]>([])
const [activeExample, setActiveExample] = useState('')

useEffect(() => {
  const fetchExamples = async () => {
    const response = await fetch('/api/examples')
    const data = await response.json()
    setExamples(data)
    if (data.length > 0) setActiveExample(data[0].id)
  }
  fetchExamples()
}, [])

const example = examples.find(ex => ex.id === activeExample)
```

### Tab Styling
Tabs use utility class `.example-tab`:
```css
.example-tab {
  @apply px-6 py-3 font-medium text-sm border-b-2 border-transparent transition-colors;
}

.example-tab.active {
  @apply border-b-2 border-blue-600 text-blue-600;
}
```

---

## MythReality Component

**File**: `src/components/MythReality.tsx`

### Purpose
Address common misconceptions about SWOT analysis.

### Props
None - Static content

### Features
- 6 myth/reality pairs with explanations
- Visual indicators (XCircle for myth, CheckCircle for reality)
- SWOT analysis checklist
- Responsive layout

### Myth/Reality Structure
```tsx
interface MythRealityItem {
  myth: string
  reality: string
  explanation: string
}
```

### Making It Dynamic

```tsx
const [myths, setMyths] = useState<MythRealityItem[]>([])

useEffect(() => {
  fetch('/api/myths')
    .then(r => r.json())
    .then(setMyths)
}, [])

// Then map over myths instead of MYTHS constant
{myths.map((myth, idx) => (
  <MythRealityRow key={idx} item={myth} />
))}
```

### Checklist

The component includes an interactive checklist. To make it functional:

```tsx
const [checklistItems, setChecklistItems] = useState({
  check1: true,
  check2: true,
  // ...
})

const handleCheck = (key) => {
  setChecklistItems(prev => ({
    ...prev,
    [key]: !prev[key]
  }))
}

// In JSX
<input 
  type="checkbox" 
  id="check1" 
  className="w-5 h-5 text-green-600" 
  checked={checklistItems.check1}
  onChange={() => handleCheck('check1')}
/>
```

---

## Utility Colors & Styling

### Tailwind Colors
Defined in `tailwind.config.ts`:

```ts
colors: {
  swot: {
    strength: '#10b981',       // Green - Use with bg-swot-strength
    weakness: '#f59e0b',       // Amber - Use with bg-swot-weakness
    opportunity: '#3b82f6',    // Blue - Use with bg-swot-opportunity
    threat: '#ef4444',         // Red - Use with bg-swot-threat
  }
}
```

**Usage:**
```tsx
<div className="bg-swot-strength text-swot-strength border-swot-opportunity">
  Colored content
</div>
```

### Responsive Classes
Tailwind provides responsive prefixes:

```tsx
// Mobile: 1 column, Tablet: 2 columns, Desktop: 4 columns
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
  {/* content */}
</div>
```

---

## Layout Patterns

### Container with Max Width
```tsx
<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
  {/* Centered content with responsive padding */}
</div>
```

### Card Grid
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Responsive cards */}
</div>
```

### Hero Section
```tsx
<div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20">
  {/* Gradient background */}
</div>
```

---

## Icon Usage (Lucide React)

Available icons used in the project:

- `<TrendingUp />` - Strengths
- `<TrendingDown />` - Weaknesses
- `<Target />` - Opportunities
- `<AlertTriangle />` - Threats
- `<Lightbulb />` - Hero section
- `<CheckCircle />` - Myth/Reality
- `<XCircle />` - Myth/Reality

**Import & Use:**
```tsx
import { CheckCircle, TrendingUp } from 'lucide-react'

<CheckCircle className="text-green-500" size={24} />
<TrendingUp size={48} />
```

---

## Common Customization Tasks

### Change Colors
Edit `tailwind.config.ts`:
```ts
theme: {
  extend: {
    colors: {
      swot: {
        strength: '#YOUR_COLOR',
        // ... others
      }
    }
  }
}
```

### Adjust Typography
Update Tailwind config:
```ts
theme: {
  extend: {
    fontSize: {
      'hero-title': ['3.5rem', { lineHeight: '1.1' }]
    }
  }
}
```

### Add Animations
```css
/* In index.css */
@layer components {
  .fade-in {
    @apply animate-fade-in;
  }
}
```

Then in config:
```ts
keyframes: {
  fadeIn: {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  }
}
```

---

## Performance Considerations

### Memoization
For Part 2 with many inputs:

```tsx
import { memo } from 'react'

export default memo(SWOTMatrix)
```

### Lazy Loading
```tsx
import { lazy, Suspense } from 'react'

const AnalysisPage = lazy(() => import('./pages/AnalysisPage'))

<Suspense fallback={<LoadingSpinner />}>
  <AnalysisPage />
</Suspense>
```

### Images & Assets
All components use Lucide icons (no image files needed).

---

## Accessibility

All components follow accessibility best practices:

- ✅ Semantic HTML (buttons not divs)
- ✅ Color contrast compliance
- ✅ Keyboard navigation support
- ✅ ARIA labels where needed
- ✅ Responsive touch targets (min 44x44px)

---

## Next Steps

1. **Review Components**: Familiarize yourself with the structure
2. **Modify Examples**: Add your own SWOT examples
3. **Customize Colors**: Adjust the color scheme to match your brand
4. **Plan Part 2**: Design the user input form
5. **Build Part 2**: Use this guide to extend components with data entry


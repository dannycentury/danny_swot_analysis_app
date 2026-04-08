# 🎓 SWOT Analysis App - Development Guide

## Quick Start

```bash
# Install dependencies (one-time)
npm install

# Start development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

## 🏗️ Architecture Overview

The app follows a modular, component-based architecture designed for easy extension:

```
App.tsx (Main orchestrator)
├── Hero (Educational intro)
├── SWOTMatrix (Interactive grid - REUSABLE)
├── InternalExternalToggle (View mode toggle)
├── ExampleSelector (Tabs with examples - REUSABLE)
└── MythReality (Misconceptions guide)
```

## 📚 How Each Component Works

### 1. **Hero.tsx**
The hero section with SWOT definition.

**Props**: None (static content)

**Customization**: Edit the hero text and color scheme directly in the component.

---

### 2. **SWOTMatrix.tsx** ⭐ (Most Important)

The interactive 2x2 grid. This component is **highly reusable** for Part 2.

**Current Props**:
```tsx
interface SWOTMatrixProps {
  showInternal: boolean  // Controls layout: grouped vs. compact
}
```

**Features**:
- Flip animation on cards (hover/click)
- Color-coded quadrants
- Pro-tips for each category
- Responsive grid layout

**Future Enhancement (Part 2)**:
```tsx
interface SWOTMatrixProps {
  showInternal: boolean
  data?: {
    strengths: string[]
    weaknesses: string[]
    opportunities: string[]
    threats: string[]
  }
  editable?: boolean  // Allow user input
  onDataChange?: (data: SwotData) => void
}
```

To use this approach, just add optional props and render data instead of fixed text.

---

### 3. **InternalExternalToggle.tsx**

A simple toggle button to switch between:
- **Internal + External**: Groups S/W and O/T visually
- **Compact View**: 4-column grid

**Props**:
```tsx
interface InternalExternalToggleProps {
  showInternal: boolean
  onToggle: (value: boolean) => void
}
```

**Customization**: Change button labels or styling in the component.

---

### 4. **ExampleSelector.tsx** ⭐ (Highly Extensible)

Tabbed interface showing three real-world examples.

**Current Structure**:
```tsx
const EXAMPLES: Example[] = [
  { id, name, description, data: { strengths, weaknesses, opportunities, threats } }
]
```

**To Add More Examples**:
```tsx
// In ExampleSelector.tsx, add new objects to EXAMPLES array:
{
  id: 'your-example',
  name: 'Your Example Name',
  description: 'Brief description',
  data: {
    strengths: ['...', '...'],
    weaknesses: ['...', '...'],
    opportunities: ['...', '...'],
    threats: ['...', '...']
  }
}
```

**To Load Examples from API/Database**:
```tsx
const [examples, setExamples] = useState<Example[]>([])

useEffect(() => {
  const loadExamples = async () => {
    const response = await fetch('/api/examples')
    setExamples(await response.json())
  }
  loadExamples()
}, [])
```

---

### 5. **MythReality.tsx**

Static content addressing 6 common misconceptions + SWOT checklist.

**To Modify**:
Edit the `MYTHS` array directly in the component.

**To Add Dynamic Content**:
```tsx
const [myths, setMyths] = useState<MythRealityItem[]>([])

// Fetch from API
useEffect(() => {
  fetch('/api/myths').then(r => r.json()).then(setMyths)
}, [])
```

---

## 🔗 Integrating Part 2 (User Input)

When building Part 2, here's the recommended approach:

### Option A: Add a New Page/Route
```tsx
// Add React Router setup
import { BrowserRouter, Routes, Route } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EducationPage />} />
        <Route path="/analyze" element={<AnalysisPage />} />
      </Routes>
    </BrowserRouter>
  )
}
```

### Option B: Conditional Rendering
```tsx
const [currentPage, setCurrentPage] = useState('education') // or 'analyze'

return currentPage === 'education' ? <EducationPage /> : <AnalysisPage />
```

### Option C: Modal/Sidebar (Recommended for seamless UX)
Add a modal that overlays on the educational content, allowing users to test their knowledge.

---

## 🎨 Styling & Customization

### Color System

All SWOT colors are defined in **tailwind.config.ts**:

```tsx
theme: {
  extend: {
    colors: {
      swot: {
        strength: '#10b981',     // Change here
        weakness: '#f59e0b',
        opportunity: '#3b82f6',
        threat: '#ef4444',
      }
    }
  }
}
```

Anywhere in your components, use:
```tsx
className="bg-swot-strength text-swot-opportunity"
```

### Custom CSS Classes

Global component classes are in **src/index.css**:

```css
.swot-card { /* Default card styling */ }
.swot-strength { /* Strength-specific */ }
.example-tab { /* Tab styling */ }
```

Modify these to change visual appearance globally.

---

## 📊 Extending with State Management

For Part 2 with user input, consider using Context or a state management library:

### Using React Context (Lightweight)
```tsx
// createContext for SWOT data
const SWOTContext = createContext()

export function SWOTProvider({ children }) {
  const [swotData, setSWOTData] = useState({
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: []
  })

  return (
    <SWOTContext.Provider value={{ swotData, setSWOTData }}>
      {children}
    </SWOTContext.Provider>
  )
}
```

Then in components:
```tsx
const { swotData, setSWOTData } = useContext(SWOTContext)
```

---

## 🔌 API Integration Points

### Future Endpoints (Part 2+)

```
GET  /api/examples          # Get preset examples
POST /api/analysis          # Save user's SWOT
GET  /api/analysis/:id      # Retrieve saved analysis
GET  /api/recommendations   # Get AI recommendations
```

---

## 🧪 Testing Components

### Test Interactive Flip Card
1. Hover over any quadrant card
2. Click to flip and reveal pro-tip
3. Verify all 4 cards have unique pro-tips

### Test Toggle
1. Click "Internal + External" button
2. Verify layout changes to show S/W grouped and O/T grouped
3. Click "Compact View"
4. Verify cards display in 4-column grid

### Test Example Tabs
1. Click different example tabs
2. Verify each tab loads correct data
3. Verify all data displays correctly

---

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

To preview production build locally:
```bash
npm run preview
```

Then visit http://localhost:4173

---

## 🚀 Performance Tips

1. **Lazy Load Components** (for Part 2+):
   ```tsx
   const AnalysisPage = lazy(() => import('./pages/AnalysisPage'))
   ```

2. **Memoize Components** (if re-renders are heavy):
   ```tsx
   export default memo(SWOTMatrix)
   ```

3. **Optimize Images**: Compress any images before adding

4. **Use Tailwind Purge**: Only used CSS classes are bundled (already configured)

---

## 🐛 Debugging

### Check Console Errors
Open DevTools (F12) → Console tab to see any JavaScript errors.

### React DevTools
Install the React DevTools browser extension to inspect component props and state.

### Tailwind Not Working?
- Ensure all class names are correct
- Avoid using computed class strings (Tailwind can't purge these)
- ✅ Good: `className={isActive ? 'bg-blue-600' : 'bg-gray-200'}`
- ❌ Bad: `className={`bg-${color}-600`}`

---

## 📝 Common Tasks

### Add a New SWOT Card Field
Edit **SWOTMatrix.tsx** and add a new `SWOTCard` component call.

### Change Card Size
Modify the `h-64` or `min-h-64` class in **SWOTMatrix.tsx**.

### Adjust Colors
Update values in **tailwind.config.ts** and apply to relevant classes.

### Add More Examples
Edit the `EXAMPLES` array in **ExampleSelector.tsx**.

### Change Typography
Modify Tailwind config `theme.fontFamily` or update inline `className` values.

---

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [Lucide Icons](https://lucide.dev)

---

## ✅ Readiness Checklist for Part 2

- [ ] Understand component structure and how they interact
- [ ] Know how to add/modify examples
- [ ] Familiar with Tailwind customization
- [ ] Tested the interactive flip cards
- [ ] Tested the Internal/External toggle
- [ ] Ready to add form inputs
- [ ] Plan data storage approach (Context, API, etc.)

**Next Steps**: Build the User Input Section (Part 2) using SWOTMatrix as a base for data entry.

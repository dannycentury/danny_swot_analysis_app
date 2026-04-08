# SWOT Analysis Interactive Web App

A modern, educational SWOT analysis learning and analysis platform with an interactive educational section and a powerful multi-step analysis tool.

## 🎯 Project Status

- ✅ **Part 1: Educational Overview** - COMPLETE
- ✅ **Part 2: Interactive Analysis Tool** - COMPLETE  
- 🔜 **Part 3: Report & Recommendations** - Coming Next

## 🎓 Features

### Part 1: Educational Overview ✅

- **Hero Section**: Clear definition and introduction to SWOT analysis
- **Interactive 2x2 Matrix**: 
  - Clickable cards for each quadrant (Strengths, Weaknesses, Opportunities, Threats)
  - Color-coded: Green (S), Amber (W), Blue (O), Red (T)
  - Flip animation reveals pro-tips and guiding questions
  - Internal/External toggle to group factors visually
  
- **Real-World Examples**: Tabbed interface with three detailed examples:
  - Student Internship
  - Local Coffee Shop
  - Tech Startup
  
- **Myth vs. Reality Section**: Common misconceptions addressed with explanations
- **SWOT Checklist**: Quick reference for conducting analyses correctly
- **Responsive Design**: Fully mobile-friendly

### Part 2: Interactive Analysis Tool ✅

- **Multi-Step Form** with progress tracking:
  - Step 1: Objective/Problem Statement
  - Step 2: Internal Factors (Strengths & Weaknesses)
  - Step 3: External Factors (Opportunities & Threats)
  - Step 4: Review & Edit before generating

- **Form Features**:
  - Dynamic input fields (add/remove items)
  - Form validation and error handling
  - Info tooltips for guidance
  - Real-time state management
  - Edit buttons to jump back and modify
  - Character counter and statistics

- **Progress Tracking**:
  - Visual progress bar
  - Step indicators
  - Completion status

- **Review Screen**:
  - Clean summary of all entries
  - Edit capability before submitting
  - Analysis statistics
  - Validation checks

- **Responsive Form Layout** - Works perfectly on all devices

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons
- **TypeScript** - Type safety

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.tsx                       # Hero section with intro
│   ├── SWOTMatrix.tsx                 # Interactive 2x2 matrix (Part 1)
│   ├── InternalExternalToggle.tsx     # View toggle
│   ├── ExampleSelector.tsx            # Tabbed examples
│   ├── MythReality.tsx                # Education section
│   ├── AnalysisForm.tsx               # Main form orchestrator (Part 2)
│   ├── StepProgressBar.tsx            # Progress indicator (Part 2)
│   ├── Step1ProblemStatement.tsx      # Objective input (Part 2)
│   ├── Step2InternalFactors.tsx       # S&W input (Part 2)
│   ├── Step3ExternalFactors.tsx       # O&T input (Part 2)
│   └── Step4ReviewScreen.tsx          # Review & submit (Part 2)
├── types/
│   └── swot.ts                        # TypeScript interfaces
├── App.tsx                            # Main app with view management
├── main.tsx                           # React entry point
└── index.css                          # Global styles with Tailwind
```

## 🎨 Design System

### Color Palette
- **Strengths**: `#10b981` (Green) - Internal, positive
- **Weaknesses**: `#f59e0b` (Amber/Orange) - Internal, area for improvement
- **Opportunities**: `#3b82f6` (Blue) - External, positive
- **Threats**: `#ef4444` (Red) - External, negative

### Typography
- Headlines: Bold, clear hierarchy
- Body text: Accessible sans-serif
- Pro-tips: Conversational tone

## 🧩 Component Architecture

All components are modular and designed for seamless integration:

- **Part 1 Components**: Educational content with interactive features
- **Part 2 Components**: Form system with state management
- **All Components**: Consistent styling and responsive design

## 📊 Build Performance

| Metric | Size | Status |
|--------|------|--------|
| CSS (gzipped) | 4.38 KB | ✅ Excellent |
| JS (gzipped) | 55.51 KB | ✅ Great |
| **Total** | **~60 KB** | ✅ Optimal |

## 🚀 Future Parts

### Part 3: Report & Recommendations (Coming)
- Generate strategic insights from SWOT analysis
- Prioritize factors by impact
- Provide actionable recommendations
- Export results to PDF/JSON
- Compare multiple analyses
- AI-powered suggestions

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components use Tailwind's responsive utilities for seamless adaptation.

## 🔧 Development

### Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide
- **[USER_JOURNEY.md](USER_JOURNEY.md)** - Complete user experience walkthrough
- **[DEVELOPMENT.md](DEVELOPMENT.md)** - Architecture and development guide
- **[COMPONENTS.md](COMPONENTS.md)** - Component documentation (Part 1)
- **[PART2_ANALYSIS_TOOL.md](PART2_ANALYSIS_TOOL.md)** - Part 2 detailed documentation
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project summary

### Key Features

1. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
2. **Type Safety**: Full TypeScript support throughout
3. **State Management**: React hooks for form and app state
4. **Accessibility**: WCAG compliant with semantic HTML
5. **Performance**: Optimized build size under 60KB gzipped

### Styling Conventions

- Custom Tailwind components in `index.css`
- Color variables in `tailwind.config.ts`
- Responsive-first approach using Tailwind breakpoints

## 📄 License

Create a LICENSE file as needed.
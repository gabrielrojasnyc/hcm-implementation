# HCM Implementation Platform - Build Guide

A comprehensive guide documenting how this Human Capital Management (HCM) Implementation Platform was built using Claude Code with AI-assisted development.

## Overview

This project demonstrates building a full-featured enterprise HCM configuration platform in a single development session using Claude Code (Claude Opus 4.5) with various MCP servers and plugins.

**Final Result:** A complete HCM implementation platform with 15+ configuration modules, AI-powered generation features, and a modern dark-themed UI.

---

## Tech Stack

### Core Framework
- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS 4**

### UI Components
- **shadcn/ui** - Headless component library
- **Radix UI** - Accessible primitives
- **Lucide React** - Icon library
- **Framer Motion** - Animations

### State Management
- **Zustand** - Lightweight state management with slices pattern

### Development Tools
- **Claude Code** (CLI) - AI-assisted development
- **Playwright MCP** - Browser automation for testing
- **Context7 MCP** - Documentation lookup

---

## MCP Servers Used

### 1. Playwright MCP
Used for browser automation and visual testing:
- `mcp__playwright__browser_navigate` - Navigate to URLs
- `mcp__playwright__browser_snapshot` - Capture page accessibility tree
- `mcp__playwright__browser_click` - Click elements
- `mcp__playwright__browser_take_screenshot` - Capture screenshots

### 2. Context7 MCP
Used for looking up library documentation:
- `mcp__context7__resolve-library-id` - Find library IDs
- `mcp__context7__get-library-docs` - Fetch documentation

---

## Plugins Used

### Frontend Design Plugin
- **Plugin:** `frontend-design:frontend-design`
- **Purpose:** Generate production-grade frontend interfaces with high design quality
- **Usage:** Invoked for creating distinctive, polished UI components

---

## Project Structure

```
hcm-platform/
├── app/
│   ├── (platform)/
│   │   ├── page.tsx                    # Dashboard
│   │   ├── discovery/
│   │   ├── hr-structures/
│   │   │   ├── legal-entity/
│   │   │   ├── cost-center/
│   │   │   ├── office-locations/
│   │   │   ├── enterprise-structure/
│   │   │   └── enterprise-units/
│   │   ├── job-architecture/
│   │   │   ├── job-template/
│   │   │   ├── job-family/
│   │   │   ├── job-levels-bands/
│   │   │   ├── job-mapping/
│   │   │   ├── job-grade/
│   │   │   ├── step-progression/
│   │   │   └── comp-eligibility/
│   │   ├── position-management/
│   │   │   └── decisions/
│   │   ├── wag-was/
│   │   │   ├── associate-classifications/
│   │   │   └── work-relationships/
│   │   ├── workflows/
│   │   └── compliance/
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── shell/
│   │   ├── app-shell.tsx
│   │   ├── app-sidebar.tsx
│   │   ├── header.tsx
│   │   ├── agent-sidebar.tsx
│   │   └── command-palette.tsx
│   ├── shared/
│   │   └── configuration-table.tsx     # Reusable table component
│   ├── hr-foundation/
│   │   ├── job-architecture/
│   │   └── org-structure/
│   └── ui/                             # shadcn components
├── stores/
│   ├── index.ts
│   ├── types.ts
│   └── slices/
│       ├── hr-foundation-slice.ts
│       ├── hr-structures-slice.ts
│       ├── job-catalog-slice.ts
│       ├── wag-was-slice.ts
│       └── ui-slice.ts
├── lib/
│   ├── seed-data.ts                    # Demo data
│   ├── mock-ai.ts                      # AI generation simulation
│   └── utils.ts
├── config/
│   └── navigation.ts                   # Navigation structure
└── hooks/
    └── use-seed-data.ts
```

---

## Build Steps

### Step 1: Project Initialization

```bash
npx create-next-app@latest hcm-platform --typescript --tailwind --eslint --app --use-npm --yes
cd hcm-platform
```

### Step 2: Install shadcn/ui

```bash
npx shadcn@latest init
```

Configuration chosen:
- Style: Default
- Base color: Slate
- CSS variables: Yes

### Step 3: Add UI Components

```bash
npx shadcn@latest add button card input badge dialog scroll-area tabs separator dropdown-menu avatar command sidebar breadcrumb collapsible slider table checkbox switch textarea accordion tooltip label select
```

### Step 4: Install Additional Dependencies

```bash
npm install zustand nanoid framer-motion
```

### Step 5: Create Store Architecture

Created Zustand store with slices pattern:
- **UI Slice** - Sidebar state, command palette, agent sidebar
- **HR Foundation Slice** - Job families, profiles, org units
- **HR Structures Slice** - Legal entities, cost centers, locations
- **Job Catalog Slice** - Job templates, grades, progressions
- **WAG-WAS Slice** - Associate classifications, work relationships

### Step 6: Build App Shell

Created the main layout components:
1. **AppShell** - Main layout wrapper with sidebar provider
2. **AppSidebar** - Collapsible navigation with nested items
3. **Header** - Breadcrumbs, search, agent toggle
4. **AgentSidebar** - AI assistant panel
5. **CommandPalette** - Keyboard-accessible command menu (Cmd+K)

### Step 7: Create Navigation Structure

Defined navigation in `config/navigation.ts`:
- Dashboard
- Discovery
- HR Structures (5 sub-items)
- Job Architecture (7 sub-items)
- Position Management (1 sub-item)
- WAG - WAS (2 sub-items)
- Workflows
- Compliance

### Step 8: Build Configuration Table Component

Created reusable `ConfigurationTable` component with:
- Search functionality
- Bulk selection with checkboxes
- Add/Edit/Delete actions
- Import/Export buttons
- Column customization
- Empty state handling

### Step 9: Create Module Pages

Built 15+ configuration pages:

**HR Structures:**
- Legal Entity
- Cost Center
- Office Locations
- Enterprise Structure
- Enterprise Units

**Job Architecture:**
- Job Template
- Job Family
- Job Levels & Bands
- Job Mapping Template
- Job Grade
- Step Progression
- Comp Eligibility Groups

**Position Management:**
- Position Decisions (toggle-based settings)

**WAG - WAS:**
- Associate Classifications
- Work Relationship Types

### Step 10: Add Seed Data

Created comprehensive demo data in `lib/seed-data.ts`:
- **Company:** TechCorp Global (487 employees)
- **Legal Entities:** US, UK, Germany
- **Cost Centers:** Engineering, Sales, Marketing, G&A, R&D
- **Office Locations:** San Francisco, New York, London, Berlin, Austin
- **Job Families:** 7 families (Engineering, Product, Design, Sales, Marketing, HR, Finance)
- **Job Profiles:** 15 roles across all families
- **Job Grades:** G1-G5 with salary ranges
- **Job Level Bands:** 8 levels from Entry to C-Suite
- **Associate Classifications:** Full-Time, Part-Time, Contractor, Intern

### Step 11: Initialize Store with Seed Data

Modified store slices to initialize with seed data directly:

```typescript
// Example from hr-foundation-slice.ts
import { seedJobFamilies, seedJobProfiles } from '@/lib/seed-data';

export const createHRFoundationSlice = (set) => ({
  jobFamilies: seedJobFamilies,
  jobProfiles: seedJobProfiles,
  // ... actions
});
```

### Step 12: Testing with Playwright MCP

Used Playwright MCP for visual testing:
1. Navigate to pages
2. Capture accessibility snapshots
3. Click through navigation
4. Verify data rendering
5. Take screenshots for documentation

---

## Key Features Implemented

### 1. Three-Panel Layout Pattern
- Left: Navigation/Filter tree
- Center: Data grid/list
- Right: Details/AI Generator

### 2. AI-Powered Generation
- Job Profile Generator
- Org Structure Generator
- Mock AI with realistic delays

### 3. Collapsible Navigation
- Nested menu items
- Phase status badges
- Active state highlighting

### 4. Configuration Tables
- Search and filter
- Bulk operations
- Inline actions
- Responsive design

### 5. Dialog-Based Editing
- Add/Edit forms
- Form validation
- Select dropdowns
- Switch toggles

### 6. Implementation Agent
- Chat interface
- Suggestion buttons
- Context-aware prompts

---

## Design Refinements (Session 2)

A follow-up session focused on elevating the UI quality and fixing design issues.

### Sidebar Navigation Redesign

**Problems Identified:**
- Repetitive "not-started" badges creating visual noise
- Uniform icon wrappers without hierarchy
- Missing hover/active states
- Inconsistent styling

**Solutions Implemented:**

1. **Premium Logo Treatment**
   - Gradient background with glow effect
   - Zap icon for brand identity
   - Subtle shadow and border refinements

2. **Icon Hierarchy**
   - Parent nav items: Icon wrappers with background (`sidebar-icon-wrapper`)
   - Child nav items: Bare icons with reduced opacity (`opacity-60`)
   - Creates visual distinction between navigation levels

3. **Status Indicators**
   - Removed repetitive "not-started" badges
   - Added subtle status dots (green for completed, blue pulse for in-progress)
   - Cleaner, less cluttered interface

4. **Active States**
   - Blue accent bar on left edge for active items
   - Background highlight with primary color tint
   - Smooth hover transitions

### Icon System Overhaul

**Problem:** The Sparkles icon was overused throughout the app - a clichéd "AI slop" pattern that signals generic AI interfaces.

**Solution:** Replaced all Sparkles icons with Compass icon across 12 files:
- Agent sidebar header
- Header agent toggle button
- Dashboard AI Assist card
- Job cards AI Generated badge
- Agent message avatars
- Agent thinking indicator
- Command palette
- Job/Org generators
- Grid toolbar AI buttons
- Job Architecture page badges
- Org Structure page badges

**Why Compass?**
- Distinctive and professional
- Conveys guidance/navigation metaphor
- Avoids generic AI aesthetic
- Better brand differentiation

### Semantic Phase Colors

Added distinctive colors to implementation phase cards:

| Phase | Color | Classes |
|-------|-------|---------|
| Discovery | Amber | `bg-amber-500/10`, `text-amber-500` |
| HR Foundation | Blue | `bg-blue-500/10`, `text-blue-500` |
| Workflows | Purple | `bg-purple-500/10`, `text-purple-500` |
| Compliance | Emerald | `bg-emerald-500/10`, `text-emerald-500` |

### Command Palette Consistency

Changed selected item highlight from green to blue (`bg-primary/15`, `text-primary`) for consistency with the app's primary color scheme.

### Hydration Mismatch Fix

**Problem:** Radix UI components (Collapsible, Dialog) generate random IDs that differ between server and client renders, causing React hydration warnings.

**Solution:** Implemented mounted state pattern to defer Radix component rendering until after hydration:

```typescript
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);

// Render static version during SSR
if (!mounted) {
  return <StaticFallback />;
}

// Render interactive Radix components after mount
return <CollapsibleComponent />;
```

Applied to:
- `app-sidebar.tsx` - Collapsible navigation items
- `command-palette.tsx` - CommandDialog component

### CSS Architecture

Added ~300 lines of refined CSS in `globals.css`:

```css
/* Sidebar refinements */
.sidebar-refined { ... }
.sidebar-logo-icon { ... }
.sidebar-logo-glow { ... }
.sidebar-icon-wrapper { ... }
.sidebar-menu-button-active { ... }
.status-dot { ... }
.status-dot-completed { ... }
.status-dot-progress { ... }
```

### Files Modified

| File | Changes |
|------|---------|
| `components/shell/app-sidebar.tsx` | Premium styling, hydration fix |
| `components/shell/header.tsx` | Sparkles → Compass |
| `components/shell/command-palette.tsx` | Sparkles → Compass, hydration fix |
| `components/shell/agent-sidebar.tsx` | Sparkles → Compass |
| `components/agent/agent-message.tsx` | Sparkles → Compass |
| `components/agent/agent-thinking-indicator.tsx` | Sparkles → Compass |
| `components/ui/command.tsx` | Blue selection highlight |
| `components/grid/grid-toolbar.tsx` | Sparkles → Compass |
| `components/hr-foundation/job-architecture/job-card.tsx` | Sparkles → Compass |
| `components/hr-foundation/job-architecture/job-generator.tsx` | Sparkles → Compass |
| `components/hr-foundation/org-structure/org-generator.tsx` | Sparkles → Compass |
| `app/(platform)/page.tsx` | Semantic phase colors, Sparkles → Compass |
| `app/(platform)/hr-foundation/job-architecture/page.tsx` | Sparkles → Compass |
| `app/(platform)/hr-foundation/org-structure/page.tsx` | Sparkles → Compass |
| `app/globals.css` | Refined sidebar CSS |

---

## Commands Reference

### Development
```bash
npm run dev     # Start development server
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

### Adding Components
```bash
npx shadcn@latest add [component-name]
```

---

## Design Decisions

### Why Zustand over Redux?
- Simpler API with less boilerplate
- Built-in TypeScript support
- Slices pattern for modularity
- No providers needed

### Why shadcn/ui?
- Copy-paste components (full ownership)
- Radix UI primitives (accessibility)
- Tailwind CSS styling
- Easy customization

### Why App Router?
- Server Components by default
- Nested layouts
- Route groups for organization
- Modern React patterns

---

## Session Statistics

- **Development Time:** Single session
- **Pages Created:** 15+
- **Components:** 30+
- **Lines of Code:** ~5000+
- **AI Model:** Claude Opus 4.5

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Zustand](https://zustand-demo.pmnd.rs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Claude Code](https://claude.ai/claude-code)

---

## Screenshots

### Dashboard
The main dashboard showing implementation progress and quick actions.

### Job Grades Configuration
Table view with salary ranges (Min/Mid/Max) for each grade level.

### Position Management Decisions
Toggle-based configuration for position management features.

### Navigation Structure
Full sidebar showing all HCM modules organized by category.

---

*Built with Claude Code - AI-assisted development at its finest.*

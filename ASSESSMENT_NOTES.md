# FreelancerHub Assessment Notes

## Codebase Overview

### Architecture
This is a **micro-frontends** application with two separate React apps:
- **Navigation** (`src/navigation/`) - Sidebar with user avatar and availability dropdown
- **Dashboard** (`src/dashboard/`) - Main content area with stats, work status card, and recent jobs

Each micro-frontend has its own:
- Redux store (`store/index.ts`)
- User slice (`store/userSlice.ts`)
- Entry point (`navigation-entry.tsx`, `dashboard-entry.tsx`)

### Key Files
- `index.html` - Mounts both apps to separate root divs
- `src/shared/types/index.ts` - Shared TypeScript types (`WorkStatus`, `UserProfile`)
- `src/shared/models/mockData.ts` - Mock user data
- `src/dashboard/components/WorkStatusCard.tsx` - Dashboard availability component (Task 2)
- `src/navigation/components/UserAvatar.tsx` - Navigation availability dropdown (Task 3)

### Current State
- Both stores initialise with the same mock user data
- Changes in one store do NOT reflect in the other (no synchronisation)
- Navigation uses custom events for route changes between micro-frontends

---

## Task 1: Redux Store Synchronisation

### Problem
Two separate Redux stores exist - one for dashboard, one for navigation. When availability is updated in one, the other doesn't reflect the change.

### Solution Approach
Use **browser CustomEvents** to broadcast state changes between micro-frontends. This is:
- Performant (native browser API)
- Scalable (can add more event types easily)
- Decoupled (stores don't need direct references to each other)

### Implementation
1. Create a shared event system utility
2. Add middleware to both stores to broadcast changes
3. Add listeners to both stores to receive changes from the other

### Commits
- [ ] `feat: add cross-store synchronisation for work status`

---

## Task 2: Improve Dashboard Availability Component

### Problem
The `WorkStatusCard` component uses an unstyled `<select>` dropdown - looks dated.

### Solution Approach
Redesign with:
- Visual status indicators (colour-coded badges/icons)
- Radio button or card-based selection
- Better visual feedback on current status
- Modern, accessible UI

### Commits
- [ ] `feat: redesign dashboard availability component with modern UI`

---

## Task 3: Fix Navigation Availability Dropdown

### Problem
The dropdown in `UserAvatar.tsx` doesn't show correctly when clicked.

### Investigation
- Component uses `useState` for `dropdownOpen`
- Dropdown is positioned with `absolute` and `z-10`
- Potential issues: z-index, overflow hidden on parent, positioning

### Commits
- [ ] `fix: navigation availability dropdown not displaying correctly`

---

## Progress Log

### Session 1 - Initial Setup
- [x] Explored codebase structure
- [x] Identified the three tasks
- [x] Created this notes document
- [ ] Started dev server to see current state

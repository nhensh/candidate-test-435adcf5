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
- `src/shared/storeSync.ts` - Cross-store synchronisation utility
- `src/dashboard/components/WorkStatusCard.tsx` - Dashboard availability component
- `src/navigation/components/UserAvatar.tsx` - Navigation availability dropdown

---

## Task 1: Redux Store Synchronisation ✅

### Problem

Two separate Redux stores exist - one for dashboard, one for navigation. When availability is updated in one, the other doesn't reflect the change.

### Solution Implemented

Used **browser CustomEvents** to broadcast state changes between micro-frontends:

1. **Created `src/shared/storeSync.ts`** - Shared event system utility
   - `STORE_SYNC_EVENT` constant for event name
   - `WorkStatusSyncEvent` interface for type safety
   - `dispatchWorkStatusSync()` - broadcasts changes
   - `listenForWorkStatusSync()` - subscribes to changes

2. **Added middleware to both stores** (`createStoreSyncMiddleware`)
   - Intercepts `updateWorkStatus` actions
   - Broadcasts the change with source identifier

3. **Added sync listeners** (`setupStoreSync`)
   - Listens for sync events from other stores
   - Dispatches `syncWorkStatus` action (separate from `updateWorkStatus` to avoid loops)
   - Filters by source to prevent self-updates

### Why This Approach?

- **Performant** - Native browser API, no polling
- **Scalable** - Easy to add more event types
- **Decoupled** - Stores don't need direct references
- **Repeatable** - Pattern can be applied to any shared state

---

## Task 2: Dashboard Availability Component ✅

### Problem

The `WorkStatusCard` component used an unstyled `<select>` dropdown - looked dated.

### Solution Implemented

Redesigned with modern card-based selection:

- **Visual status indicators** - Emoji icons (🔍, 👀, 🚫) and colour-coded badges
- **Card-based selection** - Each status is a clickable card with:
  - Icon, label, and description
  - Visual feedback (blue border/background when selected)
  - Checkmark indicator for current selection
- **Header badge** - Shows current status at a glance
- **Info section** - Explains that status syncs across components

### UI Features

- Rounded corners, shadows, and borders for depth
- Hover states for interactivity
- Smooth transitions for state changes
- Accessible button elements

---

## Task 3: Navigation Dropdown Fix ✅

### Problem

The dropdown in `UserAvatar.tsx` didn't show correctly when clicked.

### Root Cause

The dropdown had `z-index: 10` which was too low - it was being clipped by the navigation container's overflow or other elements.

### Solution Implemented

1. **Increased z-index** from `z-10` to `z-50`
2. **Added click-outside handler** using `useRef` and `useEffect`
3. **Improved dropdown styling**:
   - Larger shadow (`shadow-xl`)
   - Better padding and spacing
   - Card-based status options matching dashboard design
4. **Added chevron indicator** that rotates when open
5. **Added ring around avatar** for better visual hierarchy

---

## Commits

1. `feat: setup-project-dependencies` - Initial project setup
2. `feat: implement-redux-synchronisation` - Task 1 complete
3. `feat: improve-dashboard-availability-ui` - Task 2 complete
4. `fix: navigation-dropdown-display-issue` - Task 3 complete
5. `test: final-testing-and-validation` - Final testing
6. `chore: fix-lint-errors` - Fixed TypeScript lint errors (pending)

---

## Progress Log

### Session 1

- [x] Explored codebase structure
- [x] Identified the three tasks
- [x] Created this notes document
- [x] Started dev server
- [x] Fixed lint errors (removed `any` types, unused variables)
- [x] Verified all three tasks are implemented
- [ ] Commit lint fixes
- [ ] Final verification in browser

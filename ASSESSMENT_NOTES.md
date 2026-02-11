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

## Acceptance Criteria

### Task 1: Redux Store Synchronisation

#### Functional Criteria

- **AC1.1**: When a user changes their availability status in the dashboard component, the navigation component displays the updated status immediately (within 100ms)
- **AC1.2**: When a user changes their availability status in the navigation dropdown, the dashboard component displays the updated status immediately (within 100ms)
- **AC1.3**: The synchronisation must not cause infinite loops or duplicate updates
- **AC1.4**: The synchronisation must work for all three status options: "Actively Looking", "Passively Open", "Not Available"

#### Performance Criteria

- **AC1.5**: No polling mechanisms - updates must be event-driven
- **AC1.6**: The pattern must be reusable for other state slices without significant refactoring

#### Accessibility Criteria

- **AC1.7**: Status changes must be announced to screen readers via ARIA live regions

---

### Task 2: Dashboard Availability Component

#### Functional Criteria

- **AC2.1**: User can select any of the three availability statuses by clicking the corresponding option
- **AC2.2**: The currently selected status is visually distinct from unselected options
- **AC2.3**: The component displays the current status in a header badge
- **AC2.4**: Each status option shows an icon, label, and description

#### Accessibility Criteria

- **AC2.5**: All status options are focusable via keyboard (Tab key)
- **AC2.6**: Status options can be activated via Enter or Space key
- **AC2.7**: Each option has appropriate ARIA attributes (role="radio" or similar)
- **AC2.8**: The component has an accessible name/label for screen readers
- **AC2.9**: Focus states are clearly visible (not just colour-based)
- **AC2.10**: Colour contrast meets WCAG AA standards (4.5:1 for text)

#### Visual/UX Criteria

- **AC2.11**: Hover states provide visual feedback
- **AC2.12**: Selected state includes a checkmark indicator
- **AC2.13**: Transitions are smooth (200ms or less)

---

### Task 3: Navigation Dropdown Fix

#### Functional Criteria

- **AC3.1**: Clicking the user avatar opens the dropdown menu
- **AC3.2**: The dropdown displays above the avatar (opens upward) without causing page scroll
- **AC3.3**: Clicking outside the dropdown closes it
- **AC3.4**: Selecting a status option closes the dropdown and updates the status
- **AC3.5**: The dropdown is fully visible within the viewport

#### Accessibility Criteria

- **AC3.6**: The dropdown trigger is focusable via keyboard
- **AC3.7**: The dropdown can be opened with Enter or Space key
- **AC3.8**: The dropdown can be closed with Escape key
- **AC3.9**: Focus is trapped within the dropdown when open
- **AC3.10**: Arrow keys navigate between options when dropdown is open
- **AC3.11**: The dropdown has appropriate ARIA attributes (aria-expanded, aria-haspopup)
- **AC3.12**: Screen readers announce when the dropdown opens/closes

#### Visual/UX Criteria

- **AC3.13**: Chevron indicator shows dropdown state (rotates when open)
- **AC3.14**: Current status is shown below the user's name
- **AC3.15**: Selected option is visually highlighted in the dropdown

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

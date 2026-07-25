# Implementation Plan: WMSU Algoviz

## 1. Executive Summary & Architecture Overview

**WMSU Algoviz** is a lightweight, 100% offline frontend visualization tool built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. It aims to help 1st and 2nd-year computer science students visually interact with C++ programming concepts, data structures, and algorithms.

### Key Technical Architecture Choices:
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript.
- **Styling**: Modern CSS with Tailwind CSS v4 & custom CSS design tokens (themes/variants, glassmorphism, smooth animations).
- **Data Layer**: Static local JSON files placed under `public/data/topics/*.json`.
- **State Management & Persistence**: React Context / Custom Hooks with `localStorage` persistence for settings, and a dedicated playback state machine for visualization frame stepping.
- **Offline First**: Zero external API dependencies; all assets and topics loaded directly from local JSON bundle.

---

## 2. Core Entities & TypeScript Schemas

### `types/settings.ts`
```typescript
export interface UserSettings {
  id: string;
  activeVariant: 'default' | 'dark' | 'cyberpunk' | 'dracula' | 'emerald';
  playbackSpeed: number; // e.g., 0.5, 1.0, 1.5, 2.0
}
```

### `types/visualization.ts`
```typescript
export type DataStructureType = 'array' | 'variables' | 'linked_list' | 'stack' | 'queue';

export interface MemoryVariable {
  name: string;
  value: string | number | boolean;
  type?: string;
  highlighted?: boolean;
}

export interface ArrayElement {
  index: number;
  value: number | string;
  state?: 'default' | 'comparing' | 'swapping' | 'sorted' | 'active';
}

export interface MemoryState {
  variables?: MemoryVariable[];
  array?: ArrayElement[];
  pointers?: Record<string, number>; // e.g., { i: 0, j: 1 }
}

export interface VisualFrame {
  id: string;
  activeLine: number; // 1-based line index in codeSnippet
  description: string; // Plain English explanation
  memoryState: MemoryState;
}

export interface AlgorithmTopic {
  id: string;
  title: string;
  category: 'foundations' | 'data_structures' | 'algorithms';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  summary: string;
  codeSnippet: string; // C++ source code string
  frames: VisualFrame[];
}
```

---

## 3. Phased Implementation Strategy

### Phase 1: Project Setup & Core Theme/Settings Infrastructure
- **Goal**: Set up local storage persistence for settings, theme variants, and core UI layout.
- **Tasks**:
  1. Define global CSS theme tokens in `app/globals.css` (Supporting dark mode, high-contrast, cyberpunk, etc.).
  2. Implement `SettingsContext` and `useSettings` hook with `localStorage` sync.
  3. Build navigation shell (`Sidebar` & `BottomNav` components) with responsive toggle.
  4. Create `SettingsScreen` UI (`app/settings/page.tsx`) with theme variants selector and speed control slider.

### Phase 2: Algorithm Topic Data Schema & Local Assets
- **Goal**: Provide rich, structured JSON topic datasets for Foundations, Data Structures, and Algorithms.
- **Tasks**:
  1. Create topic data loading utility (`lib/topics.ts`) to fetch local JSON assets.
  2. Populate `public/data/topics/` with initial C++ topics:
     - `variables_and_types.json` (Foundations: Swapping variables, basic math)
     - `bubble_sort.json` (Algorithms: Bubble sort array steps)
     - `selection_sort.json` (Algorithms: Selection sort array steps)
     - `array_traversal.json` (Data Structures: Traversing array elements)
  3. Create `TopicListScreen` (`app/topics/page.tsx`) with category tabs (Foundations, Data Structures, Algorithms), search filter, and difficulty badges.

### Phase 3: Visualization Engine & Dual-Panel View
- **Goal**: Render the code snippet side-by-side with memory/data structure visualizers, controlled by a frame playback engine.
- **Tasks**:
  1. Implement `usePlayback` hook / playback state machine:
     - Actions: `play()`, `pause()`, `stepForward()`, `stepBackward()`, `jumpToFrame(index)`, `setSpeed(multiplier)`.
     - Timer logic: Auto-step forward based on `playbackSpeed`.
  2. Implement `CodeViewer` Component:
     - Displays formatted C++ code.
     - Highlights line matching `currentFrame.activeLine` with active state styling and smooth scroll into view.
  3. Implement `MemoryVisualizer` Component:
     - Visualizes `variables` table with active line/highlight animations.
     - Visualizes `array` elements with color-coded states (`comparing`, `swapping`, `sorted`, `active`).
     - Renders index pointers (e.g. `i`, `j`, `min_idx`) under array blocks.
  4. Implement `PlaybackControls` Component:
     - Play / Pause button, Step Back, Step Forward, Restart, Speed Selector, and Frame Slider progress bar.
  5. Implement `StepExplanationCard` Component:
     - Displays `currentFrame.description` with step progress counter (`Step X of Y`).
  6. Assemble `VisualizationScreen` (`app/visualization/[id]/page.tsx`).

### Phase 4: Pre-Flow Splash Screen & UI Polish
- **Goal**: Add WMSU logo splash intro and modern UI polish (glassmorphism, micro-animations, responsive layout).
- **Tasks**:
  1. Build animated `SplashScreen` component (3-second animated branding with skip option).
  2. Refine responsive layout for mobile screens (tab navigation, stacked panel view) vs desktop screens (side-by-side split view).
  3. Add keyboard shortcuts (Space = Play/Pause, Left Arrow = Step Back, Right Arrow = Step Forward).

### Phase 5: Verification & Quality Assurance
- **Goal**: Ensure fast load times, 100% offline reliability, zero runtime exceptions, and strict type safety.
- **Tasks**:
  1. Run `npm run build` to verify clean build without TypeScript or linting errors.
  2. Verify offline persistence in `localStorage` across page reloads.
  3. Verify code line highlighting accuracy across all initial algorithm topics.

---

## 4. Verification Checklist

- [ ] Settings persist across browser sessions via `localStorage`.
- [ ] Theme switching dynamically updates UI styling variants.
- [ ] All topic JSON files load without network dependencies.
- [ ] Code line highlighting matches active visual step.
- [ ] Play, pause, forward, and backward controls respond smoothly without frame drift.
- [ ] `npm run build` succeeds cleanly.


# WMSU Algoviz — Comprehensive Technical Documentation & User Manual

## 1. Executive Summary & Product Architecture

**WMSU Algoviz** is a 100% offline frontend code execution and memory state visualizer built for **1st and 2nd-year Computer Science students** at Western Mindanao State University (WMSU).

### Key Technology Stack:
- **Framework**: Next.js 16 (App Router with Turbopack) + React 19 + TypeScript.
- **Styling**: Tailwind CSS v4 + 3-Layer IDE CSS Design Token Architecture.
- **Data & Persistence**: 100% Offline via local JSON assets (`public/data/topics/*.json`) and client-side `localStorage` preference synchronization.
- **Visualizer Engine**: Playback state machine with line-by-line debugger stepping, RAM address offsets (`0x7FFE00`), and variable watch registers.

---

## 2. Comprehensive Feature Breakdown

### 🛠️ Feature 1: C++ Debugger Studio Workbench
- **Line-Numbered Source Code Editor (`components/visualization/CodeViewer.tsx`)**:
  - Displays formatted C++ code with active line execution markers (`▶`) and scope indent guides.
- **Variables Watch Window (`components/visualization/MemoryVisualizer.tsx`)**:
  - Live inspection table tracking variable names (`a`, `b`, `temp`, `arr[i]`), C++ types (`int`), active values, and stack RAM addresses (`0x7ffd80`).
- **RAM Array Memory Inspector**:
  - Visualizes contiguous 4-byte memory slots with hexadecimal addresses, pointer tags (`i`, `j`, `minIdx`), and color-coded state indicators (`comparing`, `swapping`, `sorted`, `active`).
- **Dedicated Debug Console Output (`components/visualization/DebugConsoleLog.tsx`)**:
  - Full-width, un-truncated execution log window displaying plain-English explanations of every C++ statement.
- **Playback Control Toolbar (`components/visualization/PlaybackControls.tsx`)**:
  - Interactive frame progress slider, step counter (`Step X of Y`), speed indicator, and control buttons (`Reset [R]`, `Step Back [F7]`, `Play/Pause [Space]`, `Step Forward [F8]`).

### 📂 Feature 2: C++ Workspace Explorer & Studio Dashboard (`/`)
- **Project Explorer Directory Tree**: Organizes topics into logical C++ folders (`01_foundations/`, `02_data_structures/`, `03_algorithms/`).
- **Real-Time Topic Filtering**: Instant search bar filtering by filename or description.
- **Interactive Keyboard Shortcuts Toolbar**: Displays active IDE shortcut keys (`[Space]`, `[F8]`, `[F7]`, `[R]`, `[?]`).

### 🎨 Feature 3: IDE Preferences & Theme Engine (`/settings`)
- **6 IDE Color Schemes**: WMSU CS Studio (`wmsu`), JetBrains Darcula (`jetbrains`), Neovim TokyoNight (`tokyonight`), Cyberpunk Synth (`cyberpunk`), Dracula Suite (`dracula`), Solarized Cyber (`emerald`).
- **Stepping Speed Multiplier**: Adjusts playback interval speed (0.5x Slow Motion, 1.0x Normal, 1.5x Fast, 2.0x Turbo). Preferences persist in `localStorage`.

### 🚀 Feature 4: First-Visit Compiler Boot & Shortcuts Help Modal
- **Compiler Boot Intro (`components/ui/IdeBootSplash.tsx`)**:
  - First-visit GCC 13.2 initialization animation with a `Skip (Space)` button. Remembers session state in `sessionStorage`.
- **Keyboard Shortcuts Cheat Sheet (`components/ui/IdeShortcutModal.tsx`)**:
  - Accessible shortcut overlay triggered by pressing `?` or clicking `Help (?)` in the menubar.

---

## 3. Design Architecture, Principles & Color Palettes

### A. Design Principles & Architecture
- **IDE & Debugger Workbench Metaphor**: Styled after C++ development environments (CLion, VS Code, Neovim) used in CS laboratory coursework.
- **Strict Semantic Color System**: Color is bound strictly to execution states:
  - **Amber (`#F59E0B`)**: Memory read & array comparison states.
  - **Crimson (`#EF4444`)**: Memory write & swap operations.
  - **Sage Green (`#10B981`)**: Locked / sorted memory slots.
  - **Electric Cyan (`#38BDF8`)**: Active line breakpoint & pointer focus.
- **Monospace Grid Alignment**: Monospace-first font pairing (`Fira Code` for code & memory addresses + `Plus Jakarta Sans` for UI labels).

### B. Color Schemes & Exact Palettes

1. **WMSU CS Studio (`wmsu`) - Official Theme**
   - Background: `#0B1120`
   - Surface Panel: `#1E293B`
   - Primary Accent: `#059669` (Forest Emerald)
   - Secondary Accent: `#10B981` (Mint)
   - Editor Gutter: `#0D1526`
   - Active Line Marker: `#10B981` (22% opacity)

2. **JetBrains Darcula (`jetbrains` / `default`) - CLion Style**
   - Background: `#1E1F22`
   - Surface Panel: `#2B2D30`
   - Primary Accent: `#3574F0` (JetBrains Blue)
   - Secondary Accent: `#56A8F5` (Light Blue)
   - Editor Gutter: `#2B2D30`
   - Active Line Marker: `#3574F0` (25% opacity)

3. **Neovim TokyoNight (`tokyonight` / `dark`) - Vim Studio Style**
   - Background: `#1A1B26`
   - Surface Panel: `#24283B`
   - Primary Accent: `#7AA2F7` (Tokyo Blue)
   - Secondary Accent: `#BB9AF7` (Tokyo Purple)
   - Editor Gutter: `#16161E`
   - Active Line Marker: `#7AA2F7` (20% opacity)

4. **Cyberpunk Synth (`cyberpunk`) - Neon Terminal Style**
   - Background: `#0D051B`
   - Surface Panel: `#1F0D3D`
   - Primary Accent: `#FF007F` (Hot Pink)
   - Secondary Accent: `#00F0FF` (Electric Cyan)
   - Editor Gutter: `#15092A`
   - Active Line Marker: `#FF007F` (30% opacity)

5. **Dracula Suite (`dracula`) - Classic Vampire Style**
   - Background: `#1E1F29`
   - Surface Panel: `#282A36`
   - Primary Accent: `#FF79C6` (Pink)
   - Secondary Accent: `#BD93F9` (Purple)
   - Editor Gutter: `#21222C`
   - Active Line Marker: `#BD93F9` (25% opacity)

6. **Solarized Cyber (`emerald`) - Slate Teal Style**
   - Background: `#041E26`
   - Surface Panel: `#0A2D37`
   - Primary Accent: `#2DD4BF` (Teal)
   - Secondary Accent: `#84CC16` (Lime)
   - Editor Gutter: `#072630`
   - Active Line Marker: `#2DD4BF` (25% opacity)

---

## 4. PRD & SRS Traceability Matrix

| PRD / SRS Requirement | PRD Reference | Implementation | Compliance |
| :--- | :--- | :--- | :---: |
| Target Audience (1st & 2nd-year CS students) | §1 Vision | C++ IDE Workbench with RAM addresses & variable watch tables | ✅ 100% |
| 100% Offline First (Local Storage only) | §1 & §3 | `localStorage` hydration & local static JSON topic datasets | ✅ 100% |
| Multiple Centralized Design Themes | §2 & §3 | 6 IDE color schemes (`wmsu`, `jetbrains`, `tokyonight`, etc.) | ✅ 100% |
| Play, Pause, Forward, Backward Controls | §2 Epics | PlaybackControls + keyboard shortcuts (`Space`, `F8`, `F7`, `R`) | ✅ 100% |
| Active Line Code Highlighting | §3 Engine | CodeViewer with debugger line gutter marker (`▶`) | ✅ 100% |
| Curriculum Module Grouping | §2 Epics | `01_foundations`, `02_data_structures`, `03_algorithms` folders | ✅ 100% |
| Pre-Flow Splash Screen | §4 Navigation | `IdeBootSplash` GCC initialization intro with Skip button | ✅ 100% |

---

## 5. Un-Skipped Topic Dataset Trace Specifications

All 4 algorithm topics in `public/data/topics/` provide line-by-line, un-skipped step-by-step traces:

1. **`variables_and_types.json`** *(7 Frames)*:
   - Function entry $\rightarrow$ Allocate `a=15` [0x7ffd80] $\rightarrow$ Allocate `b=42` [0x7ffd84] $\rightarrow$ Copy `a` to `temp=15` [0x7ffd88] $\rightarrow$ Overwrite `a=42` $\rightarrow$ Overwrite `b=15` $\rightarrow$ Function exit.
2. **`array_traversal.json`** *(12 Frames)*:
   - Traces loop initialization `i=0`, condition evaluation `0 < 5`, RAM offset `+4B`, output execution `cout << arr[0]`, through `i=4` and loop exit at `i=5`.
3. **`bubble_sort.json`** *(14 Frames)*:
   - Full 4-pass Bubble Sort execution from `[25, 12, 48, 33, 8]` to fully sorted `[8, 12, 25, 33, 48]`.
4. **`selection_sort.json`** *(14 Frames)*:
   - Full 4-pass Selection Sort execution tracing inner loop comparisons (`j` & `minIdx`), minimum element tracking, and RAM swaps (`i <-> minIdx`) to sorted `[11, 12, 22, 25, 64]`.

---

## 6. How To Run, Test, and Build

### A. Run Development Server
```bash
npm run dev
```
Navigate to `http://localhost:3000`.

### B. Build Static Offline Production Bundle
```bash
npm run build
npm run start
```

### C. Available Application Routes:
- `http://localhost:3000/` *(IDE Studio Dashboard)*
- `http://localhost:3000/settings` *(IDE Preferences & Themes)*
- `http://localhost:3000/visualization/variables_and_types` *(Variables & Swapping Visualizer)*
- `http://localhost:3000/visualization/array_traversal` *(RAM Array Offset Traversal)*
- `http://localhost:3000/visualization/bubble_sort` *(Bubble Sort 14-Step Execution)*
- `http://localhost:3000/visualization/selection_sort` *(Selection Sort Min Pointer Visualizer)*

### D. Keyboard Shortcuts Cheat Sheet:
- `<Space>`: Play / Pause simulation playback
- `<F8>` or `<→>`: Step Forward
- `<F7>` or `<←>`: Step Backward
- `<R>`: Reset execution to Frame 1
- `<?>`: Toggle Shortcuts Help Modal

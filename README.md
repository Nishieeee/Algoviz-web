# WMSU Algoviz — C++ Code & Memory Visualizer Studio

**WMSU Algoviz** is a 100% offline frontend code execution and memory state visualizer built for **1st and 2nd-year Computer Science students** at Western Mindanao State University (WMSU).

Instead of generic template designs, the application features an authentic **C++ IDE & Debugger Workbench Architecture** (inspired by CLion, VS Code, and Neovim).

---

## 🛠️ Tech Stack & Key Features

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript.
- **Styling**: Tailwind CSS v4 + 3-Layer IDE CSS Design Token Architecture.
- **Data & Persistence**: 100% Offline via local static JSON datasets (`public/data/topics/*.json`) and client-side `localStorage` preference synchronization.
- **Visualizer Engine**: Playback state machine with line-by-line debugger stepping, RAM address offsets (`0x7FFE00`), and variable watch registers.

---

## 🎨 Design Architecture & Color Palettes

### Design Principles:
- **IDE & Debugger Workbench Metaphor**: Styled after C++ development environments (CLion, VS Code, Neovim) used in CS laboratory coursework.
- **Strict Semantic Color System**: Amber (`#F59E0B`) for reading/comparing, Crimson (`#EF4444`) for writing/swapping, Sage Green (`#10B981`) for sorted/locked memory, Electric Cyan (`#38BDF8`) for active line focus.

### Exact Theme Color Palettes:
1. **WMSU CS Studio (`wmsu`)**: BG `#0B1120`, Surface `#1E293B`, Primary `#059669`, Accent `#10B981`
2. **JetBrains Darcula (`jetbrains`)**: BG `#1E1F22`, Surface `#2B2D30`, Primary `#3574F0`, Accent `#56A8F5`
3. **Neovim TokyoNight (`tokyonight`)**: BG `#1A1B26`, Surface `#24283B`, Primary `#7AA2F7`, Accent `#BB9AF7`
4. **Cyberpunk Synth (`cyberpunk`)**: BG `#0D051B`, Surface `#1F0D3D`, Primary `#FF007F`, Accent `#00F0FF`
5. **Dracula Suite (`dracula`)**: BG `#1E1F29`, Surface `#282A36`, Primary `#FF79C6`, Accent `#BD93F9`
6. **Solarized Cyber (`emerald`)**: BG `#041E26`, Surface `#0A2D37`, Primary `#2DD4BF`, Accent `#84CC16`

---

## 🚀 How To Run

### 1. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Build & Test Offline Production Release
```bash
npm run build
npm run start
```

---

## ⌨️ Debugger Keyboard Shortcuts

| Key | Action | Description |
| :--- | :--- | :--- |
| `<Space>` | **Play / Pause** | Toggle simulation playback execution |
| `<F8>` or `<→>` | **Step Forward** | Advances execution to the next frame |
| `<F7>` or `<←>` | **Step Back** | Rewinds execution to the previous frame |
| `<R>` | **Reset** | Resets simulation back to Frame 1 |
| `<?>` | **Shortcuts Help** | Toggle IDE shortcuts cheat sheet modal |

---

## 📖 Full Documentation
For complete technical specifications, PRD/SRS compliance matrix, and detailed algorithm topic step traces, see:
- [docs/DOCUMENTATION.md](file:///home/klein/Projects/nekolaiv/web-frontend/algoviz/docs/DOCUMENTATION.md)

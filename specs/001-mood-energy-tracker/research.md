# Research & Design Decisions: Mood & Energy Tracker

This document details the core architectural decisions and technology rationales for the Mood & Energy Tracker App.

## 1. Storage Backend

### Decision
Use browser `localStorage` to persist all log entries.

### Rationale
- **Simplicity**: `localStorage` provides a straightforward, synchronous key-value API (`getItem` / `setItem`) that integrates seamlessly with vanilla JS state management.
- **Scale Suitability**: Each log entry (timestamp, mood, energy, optional note, and tags) weighs approximately 150–200 bytes. Even with 10 years of daily logs (3,650 entries), the total storage footprint is less than 1MB. This is well below the standard browser `localStorage` limit of 5MB.
- **Offline Capability**: Works 100% offline out-of-the-box.

### Alternatives Considered
- **IndexedDB**:
  - *Why rejected*: Overkill for a flat array of log entries. It introduces asynchronous complexity (Promises/events) that is unnecessary for small-scale logs.
- **File System API / SQLite WASM**:
  - *Why rejected*: Introduces large binary overhead and complex setup for simple offline storage.

---

## 2. Interactive Charts & Data Visualization

### Decision
Use HTML5 Canvas API (custom drawing methods) to render the weekly/monthly trend charts.

### Rationale
- **Performance**: Canvas drawing operations run directly on the GPU, enabling 60fps animations and smooth hover transitions.
- **Aesthetic Control**: Using Canvas gives us pixel-perfect control over gradients, grid lines, hover tooltips, and rendering styles without relying on heavy external charting libraries.
- **Zero Dependencies**: Matches the technology constraints of the Constitution.

### Alternatives Considered
- **Chart.js or D3.js**:
  - *Why rejected*: Chart.js adds ~150KB of external JS dependency and requires compilation or external scripts. We want the app to be completely self-contained and load instantly.
- **Pure SVG Elements**:
  - *Why rejected*: SVG scales nicely but can become complex when handling high-frequency hover markers, custom grid alignments, and custom animations. Canvas drawing functions are simpler to package in a single JS render function.

---

## 3. Styling & Color System

### Decision
Use CSS Custom Properties (Variables) with HSL (Hue, Saturation, Lightness) values.

### Rationale
- **Dynamic Theming**: HSL makes color changes easy. By modifying a single HSL variable, we can instantly derive hover states, active states, border shadows, and gradients (e.g. decreasing lightness by 10% for active states).
- **Dark Mode**: By swapping HSL lightness variables, we can cleanly support premium dark/light toggles if requested.

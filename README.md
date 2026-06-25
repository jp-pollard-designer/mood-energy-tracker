# Mood & Energy Tracker

A premium, privacy-focused, offline-first client-side web application designed to track and visualize daily mood and energy levels. 

This project was built from scratch utilizing **Spec-Driven Development** principles and structured templates.

## 🌟 Key Features

*   **Mindfulness Logger**: Easily record daily mood and energy ratings on a custom color-coded scale (1 to 10), alongside text notes and custom activity tags.
*   **Aesthetic Timeline**: Review your tracking history in a beautifully designed dark-mode-first cards feed, with sorting (newest first) and delete capabilities.
*   **Analytics Charts**: Visualize weekly or monthly ratings trends and mood-energy correlations using interactive custom line and scatter graphics drawn directly on the GPU using the HTML5 Canvas API.
*   **Privacy & Data Portability**: 100% serverless and private. Download full backups of your tracking logs as standard JSON files, and easily drag-and-drop them to restore your history.

## 🚀 Running Locally

Since this app uses a pure **Vanilla web stack** (no frameworks, build tools, or heavy bundles), you can run it instantly:

1.  Clone the repository:
    ```bash
    git clone https://github.com/jp-pollard-designer/mood-energy-tracker.git
    cd mood-energy-tracker
    ```
2.  Start a local development server (necessary to allow ES6 modules to load correctly):
    *   **Python 3**:
        ```bash
        python3 -m http.server 8000
        ```
    *   **Node.js / NPX**:
        ```bash
        npx serve .
        ```
3.  Open your browser and navigate to `http://localhost:8000` (or the port specified by your local server).

## 🛠️ Built With

*   **Structure**: Semantic HTML5.
*   **Presentation**: Custom Vanilla CSS (using HSL variable theme tokens, flexbox/grid layout systems, and smooth keyframe animations).
*   **Logic**: Modular Vanilla JavaScript (separated into storage handlers, canvas drawing utilities, and application navigation routing).
*   **Storage**: Browser `localStorage` (all data stays on your machine).

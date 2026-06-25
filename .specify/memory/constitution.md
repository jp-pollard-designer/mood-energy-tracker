# Mood & Energy Tracker Project Constitution

## Core Principles

### I. Client-First & Offline-First
All user data—including logged mood states, energy ratings, timestamps, and notes—must be stored locally using browser APIs (like `localStorage` or `IndexedDB`). The application must be fully functional offline, requiring zero server connections for core features.

### II. Rich Aesthetics & Custom Styling
The interface must deliver a premium, modern experience.
- Utilize a dark-mode-first aesthetic with custom, harmonious HSL/HEX color palettes.
- Apply modern typography (e.g., Google Fonts like Inter or Outfit) rather than browser defaults.
- Implement smooth transitions, hover states, and micro-animations to make the interface feel responsive and alive.
- Avoid plain or basic layout styles; styling should look polished and custom-designed.

### III. Technology Constraints (Vanilla Stack)
To optimize performance and ease of maintenance, the core architecture will rely on:
- **Structure**: Semantic HTML5 elements.
- **Presentation**: Vanilla CSS for styling (no Tailwind CSS, Bootstrap, or other styling utilities unless explicitly requested by the user).
- **Behavior**: Vanilla JavaScript (ES6+) for UI interaction, client-side routing, state management, and data rendering.
- No heavy frameworks or large external dependencies unless the app grows in complexity and the user specifically requests a web app framework (e.g., Next.js or Vite).

### IV. Observability & Data Portability
- The system must provide robust data export and import capabilities using standard JSON formats, enabling users to back up or move their logs.
- Errors must be handled gracefully with clear, user-facing notifications, and diagnostic logs should be sent to the console.

### V. Test-First & Spec-Driven Development
- Every new feature must be described in a specification before code is written.
- User journeys/stories must be mapped to prioritized, independently testable criteria (P1, P2, etc.).

## Additional Constraints

### Security & Privacy
Since mood and energy logs represent highly private personal data, the app must not transmit any tracking information or logs to external telemetry services. All processing must remain localized to the user's browser context.

## Governance

- This Constitution defines the governing rules of the Mood & Energy Tracker workspace.
- Any addition or modification to the core tech stack requires updating this document.

**Version**: 1.0.0 | **Ratified**: 2026-06-25 | **Last Amended**: 2026-06-25

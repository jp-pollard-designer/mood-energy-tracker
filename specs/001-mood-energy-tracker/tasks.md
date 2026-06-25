# Tasks: Mood & Energy Tracker Core Features

**Input**: Design documents from `/specs/001-mood-energy-tracker/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are manual as specified in quickstart.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Static Web App**: Files reside directly under the workspace root:
  - `index.html`
  - `index.css`
  - `js/storage.js`
  - `js/chart.js`
  - `js/app.js`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project file structure (`index.html`, `index.css`, `js/storage.js`, `js/chart.js`, `js/app.js`)
- [x] T002 Link stylesheet and JavaScript modules in `index.html`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Setup CSS styling tokens and base layout views

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 Define HSL variables, dark-mode styling variables, font loading ( Outfit/Inter), and global layout reset in `index.css`
- [x] T004 Create the base application container structure, header, navigation tabs, and content area views in `index.html`
- [x] T005 Implement view switching tab mechanism (switching active view states via CSS classes) in `js/app.js`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Log Mood & Energy (Priority: P1) 🎯 MVP

**Goal**: Allow users to log valid mood, energy, notes, and activity tags.

**Independent Test**: Verify logged values are correctly stored in `localStorage` key `mood_energy_logs` after form submission.

### Implementation for User Story 1

- [x] T006 [P] [US1] Create the input form UI (range slider inputs for mood & energy, text area for diary notes, tag selector inputs) in `index.html`
- [x] T007 [P] [US1] Style range sliders, notes textarea, inputs, and the primary "Save Log" button in `index.css`
- [x] T008 [P] [US1] Implement `saveLogEntry` method to push LogEntry objects to local storage in `js/storage.js`
- [x] T009 [US1] Bind form submission events, capture input values, construct log objects with ISO timestamps, call the storage script, and display toast notifications in `js/app.js`

**Checkpoint**: At this point, User Story 1 is fully functional as a basic MV log recorder.

---

## Phase 4: User Story 2 - View Daily Log History (Priority: P1)

**Goal**: Display previously logged states in reverse chronological list view and support individual log deletion.

**Independent Test**: Log multiple entries and verify list updates dynamically in descending date order, and entries can be deleted.

### Implementation for User Story 2

- [x] T010 [P] [US2] Create container elements for the historical entries list in `index.html`
- [x] T011 [P] [US2] Style historical entries as premium dark-mode cards with tags as colored pill chips in `index.css`
- [x] T012 [P] [US2] Implement `getLogEntries` and `deleteLogEntry` methods in `js/storage.js`
- [x] T013 [US2] Implement log list rendering function and delete confirmation modal handlers in `js/app.js`

**Checkpoint**: Log entries can now be viewed, reviewed, and deleted in real time.

---

## Phase 5: User Story 3 - Visualizing Mood-Energy Correlation (Priority: P2)

**Goal**: Display weekly/monthly line charts of ratings, and a scatter correlation plot using HTML5 Canvas.

**Independent Test**: Load the charts tab and verify the Canvas draws visual trend lines and correlation coordinates.

### Implementation for User Story 3

- [x] T014 [P] [US3] Create canvas element blocks and filter selection buttons (Last 7 Days vs. Last 30 Days) in `index.html`
- [x] T015 [P] [US3] Style the Canvas layout boxes and active filter states in `index.css`
- [x] T016 [P] [US3] Implement pixel-perfect Canvas drawing algorithms (`drawTrendLineChart` and `drawScatterCorrelation`) in `js/chart.js`
- [x] T017 [US3] Integrate chart drawing triggers on active tab changes, window resizing, and data modifications in `js/app.js`

**Checkpoint**: Users can now visualize correlation insights dynamically.

---

## Phase 6: User Story 4 - Backup & Restore (Priority: P2)

**Goal**: Export logs to a JSON file and import a JSON file to restore history.

**Independent Test**: Export logs, wipe local storage, upload the exported backup, and verify all logs are restored.

### Implementation for User Story 4

- [x] T018 [P] [US4] Add "Export Data" button and file uploader drag-and-drop dropzone UI in `index.html`
- [x] T019 [P] [US4] Style buttons and the dropzone container in `index.css`
- [x] T020 [P] [US4] Implement export downloader and JSON import validator logic matching contract constraints in `js/storage.js`
- [x] T021 [US4] Attach click handlers for data export and file selection drag-drop actions to complete backup operations in `js/app.js`

**Checkpoint**: User data portability is fully operational.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Add aesthetic enhancements, empty-state screens, and final quickstart validations

- [x] T022 [P] Implement empty-state fallback elements in `index.html` and `js/app.js`
- [x] T023 Add keyframe entry animations and smooth layout transitions in `index.css`
- [x] T024 Run all verification scenarios from `quickstart.md` and document completion

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1 completion. Blocks all user stories.
- **User Stories (Phases 3-6)**: All depend on Phase 2.
  - US1 (Phase 3) must be implemented first (foundation for storage).
  - US2 (Phase 4), US3 (Phase 5), and US4 (Phase 6) can be implemented in parallel after US1.
- **Polish (Phase 7)**: Depends on all user stories being complete.

### Parallel Opportunities

- All setup and foundational tasks can be worked on concurrently where files do not conflict.
- Once Phase 3 (US1) is complete, different developers or tasks can focus separately on the list history view (`US2`), charts (`US3`), or backup options (`US4`) since they modify isolated code areas.

---

## Parallel Example: User Story 1

```bash
# Style elements and write data persistence layer in parallel:
Task: "Style range sliders, notes textarea, inputs, and the primary "Save Log" button in index.css"
Task: "Implement saveLogEntry method to push LogEntry objects to local storage in js/storage.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup and Foundational layouts.
2. Complete US1 (form logging and storage).
3. Validate basic log entry creation in the browser inspect storage.

### Incremental Delivery
1. Roll out Log Entry (US1) -> Log History (US2) -> Visualization (US3) -> Portability (US4).
2. Each step is fully usable on its own.

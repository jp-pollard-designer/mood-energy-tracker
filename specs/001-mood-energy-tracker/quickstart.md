# Quickstart & Verification Guide

This guide defines manual and visual validation scenarios to verify the correctness of the Mood & Energy Tracker features.

## Prerequisites
- Any modern web browser (e.g., Chrome, Safari, Firefox).
- Local storage must be enabled.

## Run Verification Scenarios

### Scenario 1: Logging a State (P1)
1. Open the application (`index.html`) in your browser.
2. Verify that the dashboard is displayed in dark-mode style with Outfit/Inter typography.
3. In the entry form:
   - Select a mood rating of **8** (out of 10).
   - Select an energy rating of **6** (out of 10).
   - Type `"Tired but happy"` in the notes field.
   - Select or type the tags `"work"` and `"exercise"`.
4. Click **Save Log**.
5. **Expected Outcome**:
   - The form resets.
   - A success toast or notification pops up.
   - The log entry is persisted in local storage.

### Scenario 2: Reviewing Log History & Deletion (P1)
1. Log at least two different entries using Scenario 1.
2. Navigate to the **History** section.
3. **Expected Outcome**:
   - Entries appear sorted in reverse chronological order (newest first).
   - Timestamps show correct local time formats.
   - Notes and tag chips render with custom visual styles.
4. Click the **Delete** button next to one of the entries.
5. **Expected Outcome**:
   - A confirmation dialog appears.
   - Upon confirmation, the entry disappears from the list.
   - Open browser developer tools (`localStorage.getItem('mood_energy_logs')`) to confirm the entry is removed from local storage.

### Scenario 3: Chart Visualization (P2)
1. Create 3 or more log entries over different days (you can edit local storage timestamps manually in the console if testing quickly).
2. Navigate to the **Trends** tab.
3. **Expected Outcome**:
   - Weekly line chart renders on the Canvas with gridlines.
   - Mood is shown in one color (e.g., HSL teal) and Energy in another (e.g., HSL orange).
   - Hovering over a data point shows a custom tooltip displaying the date, values, and notes.

### Scenario 4: Backup Export/Import (P2)
1. With data present, click **Export Logs**.
2. **Expected Outcome**:
   - A file download triggers (e.g., `mood_energy_backup.json`).
   - Open the file and verify it conforms to the JSON schema in `/contracts/import-export-schema.json`.
3. In browser developer tools, clear all data via `localStorage.clear()` and reload the page.
4. Verify the dashboard displays the appropriate **Empty State** message.
5. Click **Import Logs** and upload the previously downloaded file.
6. **Expected Outcome**:
   - The app updates instantly.
   - The history list and charts populate with all restored data.

# Design Document

## Overview

The Life Dashboard is a single-page client-side web app. It is structured as one HTML file with one linked CSS file and one linked JavaScript file. There is no build step, no framework, and no server. The page renders entirely from static files opened directly in a browser or served via GitHub Pages.

The UI is divided into four widget cards arranged in a responsive grid: Greeting (full width), Focus Timer + Quick Links (side by side), and To-Do List (full width). A fixed theme toggle button sits in the top-right corner.

## Architecture

The application follows a simple **data → render** pattern with no virtual DOM or reactivity framework:

```
LocalStorage  ──read──▶  JS variables  ──write──▶  DOM (innerHTML / classList)
      ▲                                                        │
      └──────────────────── save on mutation ─────────────────┘
```

All state lives in plain JavaScript variables (`tasks[]`, `links[]`, theme string, timer integers). Every mutation (add, edit, delete, toggle) immediately saves to LocalStorage and calls the relevant `render*()` function to redraw that section of the DOM.

**File structure:**
```
index.html          — page structure and all element IDs
css/style.css       — all styling, CSS variables, responsive rules
js/app.js           — all logic, event listeners, LocalStorage I/O
```

**Module sections inside `app.js`:**
1. LocalStorage helpers (`storage.get`, `storage.set`)
2. Toast utility (`showToast`)
3. Theme (light/dark toggle)
4. Greeting & clock (`setInterval` every 1 s)
5. Focus Timer (countdown, start/pause/reset, custom duration)
6. To-Do List (CRUD, duplicate check, sort)
7. Quick Links (add, remove, favicon fetch)

## Components and Interfaces

### Greeting Card
- **Inputs:** system clock via `new Date()`; `userName` from LocalStorage
- **Outputs:** `#timeDisplay`, `#dateDisplay`, `#greetingText` updated every second
- **Interactions:** "✏️ Set Name" button opens `#nameModal`; modal saves name to LocalStorage

### Focus Timer
- **State:** `totalSeconds`, `remainingSeconds`, `isRunning`, `timerInterval`
- **Inputs:** Start / Pause / Reset buttons; custom minutes input + Set button
- **Outputs:** `#timerDisplay` (MM:SS), `#timerModeLabel` (status text), `.running` CSS class
- **Logic:** `setInterval` decrements `remainingSeconds` each second; clears on zero; stale interval nulled on every clear

### To-Do List
- **State:** `tasks[]` — each task: `{ id: number, text: string, done: boolean }`
- **Inputs:** `#taskInput` + `#addTaskBtn`; checkbox; Edit / Save / Delete buttons; `#sortSelect`
- **Outputs:** `#taskList` re-rendered on every mutation; `#taskCounter`; `#emptyState`
- **Duplicate check:** `tasks.some(t => t.text.toLowerCase() === input.toLowerCase())`
- **Sort:** non-destructive — spreads `tasks[]` into a new array before sorting

### Quick Links
- **State:** `links[]` — each link: `{ id: number, name: string, url: string }`
- **Inputs:** `#linkName`, `#linkUrl`, `#addLinkBtn`; ✕ remove button on each chip
- **Outputs:** `#linksGrid` re-rendered on every mutation
- **Favicon:** `https://www.google.com/s2/favicons?sz=32&domain=<host>` — hidden on error via `onerror`

### Theme Toggle
- **State:** `data-theme` attribute on `<html>` element; persisted as `"theme"` in LocalStorage
- **Inputs:** `#themeToggle` button
- **Outputs:** `data-theme="light"` or `"dark"` on `<html>`; all colors update via CSS variables

### Name Modal
- **Inputs:** `#nameBtn` (open), `#saveNameBtn` / Enter key (save), `#cancelNameBtn` / overlay click (close)
- **Outputs:** `userName` in LocalStorage; greeting text updates immediately

### Toast
- **Interface:** `showToast(msg: string): void`
- **Behavior:** Appends a `.toast` div once; reuses it on subsequent calls; adds `.show` class for CSS animation; auto-removes after 2800 ms via `setTimeout`

## Data Models

### Task
```js
{
  id:   number,   // Date.now() at creation — unique identifier
  text: string,   // task description
  done: boolean   // completion state
}
```
**LocalStorage key:** `"tasks"` — stored as JSON array

### Quick Link
```js
{
  id:   number,   // Date.now() at creation
  name: string,   // display label
  url:  string    // full URL including https://
}
```
**LocalStorage key:** `"quickLinks"` — stored as JSON array; 3 defaults seeded on first load

### Theme
**LocalStorage key:** `"theme"` — string value `"light"` or `"dark"`

### Timer Duration
**LocalStorage key:** `"timerDuration"` — integer (minutes); default `25`

### User Name
**LocalStorage key:** `"userName"` — string; empty string means no name set

## Error Handling

- **LocalStorage unavailable:** All `localStorage` calls are wrapped in `try/catch` inside the `storage` helper. On failure, the app continues using in-memory defaults — data will not persist but the UI remains functional.
- **Invalid URL in Quick Links:** `new URL(fullUrl)` is wrapped in `try/catch`; invalid URLs show a toast warning and block the add action.
- **Invalid timer input:** Non-numeric or out-of-range (< 1 or > 120) values are rejected with a toast; the timer state is unchanged.
- **Empty task input:** Trimmed value checked before add/edit; empty input shows a toast and aborts.
- **Duplicate task:** Case-insensitive comparison before add and before committing an edit; shows a toast and selects the input for correction.
- **Favicon load failure:** `onerror="this.style.display='none'"` on the `<img>` hides broken images silently.

## Correctness Properties

### Property 1: Timer Non-Negative
`remainingSeconds` is decremented before the zero check inside the interval callback, so the display never shows negative time.
**Validates: Requirements 2.1, 2.2**

### Property 2: Stale Interval Prevention
`timerInterval` is always set to `null` after every `clearInterval` call to prevent double-clear bugs on re-use.
**Validates: Requirements 2.2, 2.5**

### Property 3: Duration Update Order
`totalSeconds` and `remainingSeconds` are both updated before any interval or state is cleared when the custom duration is set.
**Validates: Requirements 2.5**

### Property 4: Non-Destructive Sort
`getSortedTasks()` spreads `tasks[]` into a new array before sorting, preserving the original insertion order for the Default option.
**Validates: Requirements 3.9**

### Property 5: ID Type Consistency
Task IDs from LocalStorage are coerced via `Number()` in all comparisons to avoid strict inequality mismatches between stored strings and runtime numbers.
**Validates: Requirements 3.2, 3.4, 3.5**

### Property 6: Edit Mode Single-Entry
Before injecting an edit input, the code checks for an existing `.task-edit-input` on the task item and returns early if one is found, preventing duplicate inputs.
**Validates: Requirements 3.2**

## Testing Strategy

This project has no automated test setup (per project constraints). Manual testing checklist:

- [ ] Clock updates every second; date is correct
- [ ] Greeting changes based on time of day
- [ ] Name modal saves, clears, and persists across reload
- [ ] Timer counts down correctly and stops at 00:00
- [ ] Pause and Resume work; Reset returns to full duration
- [ ] Custom duration persists across reload
- [ ] Tasks add, edit (inline), toggle done, delete correctly
- [ ] Duplicate task warning shown on add and edit
- [ ] Sort dropdown reorders without losing tasks
- [ ] Tasks persist across page reload
- [ ] Quick links open in new tab; favicon loads
- [ ] Remove link works; persists across reload
- [ ] Light/Dark mode toggle works; persists across reload
- [ ] Responsive layout on mobile (< 760 px)

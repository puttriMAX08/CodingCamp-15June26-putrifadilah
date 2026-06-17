# Requirements Document

## Introduction

A To-Do List Life Dashboard built as a standalone web page using only HTML, CSS, and Vanilla JavaScript. It helps users organize their day by showing the current time, a personalized greeting, a focus timer, a to-do list, and quick links to favorite websites. All data is stored client-side using the browser LocalStorage API. No backend or build tools are required.

## Requirements

### FR-1: Greeting Section

1. The dashboard SHALL display the current time in `HH:MM:SS` format, updating every second.
2. The dashboard SHALL display the current full date (e.g. `Wednesday, June 17, 2026`).
3. The dashboard SHALL show a time-based greeting message:
   - 05:00–11:59 → ☀️ Good Morning
   - 12:00–16:59 → 🌤️ Good Afternoon
   - 17:00–20:59 → 🌆 Good Evening
   - 21:00–04:59 → 🌙 Good Night
4. **(Challenge)** The dashboard SHALL allow the user to set a custom name that appears in the greeting (e.g. `Good Morning, Putri!`), persisted in LocalStorage.

### FR-2: Focus Timer

1. The dashboard SHALL display a countdown timer defaulting to 25 minutes.
2. The dashboard SHALL provide **Start**, **Pause**, and **Reset** buttons.
3. The timer SHALL visually indicate it is running via a pulse animation and color change.
4. The dashboard SHALL show a toast notification when the session completes.
5. **(Challenge)** The dashboard SHALL allow the user to set a custom timer duration (1–120 minutes), persisted in LocalStorage.

### FR-3: To-Do List

1. The user SHALL be able to **add** a new task via text input and button, or by pressing Enter.
2. The user SHALL be able to **edit** a task inline.
3. The user SHALL be able to **mark** a task as done via a checkbox; done tasks show strikethrough styling.
4. The user SHALL be able to **delete** a task.
5. All tasks SHALL be **saved to LocalStorage** and restored on page reload.
6. The dashboard SHALL display a task counter showing `done/total` tasks.
7. The dashboard SHALL show an empty state message when no tasks exist.
8. **(Challenge)** The dashboard SHALL **prevent duplicate tasks** using a case-insensitive comparison on both add and edit.
9. **(Challenge)** The dashboard SHALL allow **sorting tasks** with options: Default, A→Z, Z→A, Done Last, Done First.

### FR-4: Quick Links

1. The user SHALL be able to **add** a quick link with a name and URL.
2. Links SHALL open in a new browser tab.
3. The user SHALL be able to **remove** any link.
4. Links SHALL be **saved to LocalStorage** with 3 defaults preloaded (Google, YouTube, GitHub).
5. Each link chip SHALL display the site favicon when available.
6. URLs entered without `http/https` SHALL be auto-prefixed with `https://`.

### FR-5: Light / Dark Mode (Challenge)

1. The dashboard SHALL provide a toggle button to switch between light and dark themes.
2. The theme preference SHALL be saved in LocalStorage and applied on every reload.
3. All components SHALL adapt to the active theme using CSS custom properties.

### Non-Functional Requirements

1. **TC-1** — HTML, CSS, and Vanilla JavaScript only. No frameworks or external libraries beyond Google Fonts.
2. **TC-2** — All data stored client-side via the browser LocalStorage API.
3. **TC-3** — Must work in Chrome, Firefox, Edge, and Safari (modern versions).
4. **TC-4** — Only 1 CSS file (`css/style.css`) and 1 JS file (`js/app.js`) are allowed.
5. **NFR-1** — Clean, minimal interface; easy to use with no setup required.
6. **NFR-2** — Fast load time with responsive, lag-free UI interactions.
7. **NFR-3** — Clear visual hierarchy, readable typography, accessible color contrast.
8. **NFR-4** — Fully responsive layout for both desktop and mobile viewports.

## Glossary

- **LocalStorage** — A browser Web API that allows key-value data to be stored persistently on the client side with no expiry.
- **Pomodoro** — A time management technique using focused work intervals, typically 25 minutes.
- **Toast** — A brief non-blocking notification message that appears and auto-dismisses.
- **Quick Link** — A saved shortcut button that opens a website URL in a new tab.
- **Challenge** — An optional feature from the project brief chosen to enhance interactivity.

# Implementation Plan: Life Dashboard

## Overview

39 tasks across 9 phases covering project setup, layout, all four feature widgets, dark mode, polish, and deployment. All implementation tasks (1–37) are complete. Deployment tasks (38–39) remain pending.

## Tasks

### Phase 1 — Project Setup

- [x] 1. Create folder structure (`index.html`, `css/style.css`, `js/app.js`, `.kiro/`)
- [x] 2. Set up HTML boilerplate — link fonts, CSS, JS; set `lang`, `charset`, `viewport`

### Phase 2 — Layout & Styling

- [x] 3. Define CSS custom properties for light and dark themes
- [x] 4. Build responsive dashboard grid (greeting full-width, middle 2-col, todo full-width)
- [x] 5. Style base card component (background, border, radius, shadow, hover lift)
- [x] 6. Style all button variants (primary, secondary, ghost, accent, danger, edit, save)
- [x] 7. Style text inputs (focus ring, placeholder, dark mode)

### Phase 3 — Greeting Feature

- [x] 8. Implement live clock with `setInterval` every 1000 ms, format `HH:MM:SS`
- [x] 9. Implement full date display (Day, Month DD, YYYY)
- [x] 10. Implement time-based greeting logic with emoji (Morning / Afternoon / Evening / Night)
- [x] 11. (Challenge) Custom name modal — save/load from LocalStorage, update greeting instantly

### Phase 4 — Focus Timer

- [x] 12. Implement countdown logic with `setInterval`, stop at zero
- [x] 13. Implement Start, Pause, Reset buttons with state guards
- [x] 14. Add running state visuals — pulse animation, teal to coral color, mode label updates
- [x] 15. Show toast notification on session complete
- [x] 16. (Challenge) Custom duration input (1–120 min), save to LocalStorage

### Phase 5 — To-Do List

- [x] 17. Implement add task (button click + Enter key, trim + empty guard)
- [x] 18. (Challenge) Prevent duplicate tasks — case-insensitive check on add
- [x] 19. Implement mark done — checkbox toggles done state, applies strikethrough styling
- [x] 20. Implement inline edit — swap text for input, Save or Enter commits, Escape cancels
- [x] 21. Apply duplicate check on edit as well
- [x] 22. Implement delete task
- [x] 23. Persist tasks to LocalStorage — save on every mutation, load on init
- [x] 24. Task counter badge showing done/total
- [x] 25. Empty state shown when task list is empty
- [x] 26. (Challenge) Sort dropdown — Default, A to Z, Z to A, Done Last, Done First (non-destructive)

### Phase 6 — Quick Links

- [x] 27. Implement add link (name + URL inputs, auto-prefix https, URL validation)
- [x] 28. Render link chips (pill style, favicon, name, remove button, opens in new tab)
- [x] 29. Implement remove link
- [x] 30. Persist links to LocalStorage — 3 defaults seeded on first load

### Phase 7 — Light / Dark Mode

- [x] 31. (Challenge) Theme toggle button — fixed top-right, toggles data-theme on html element
- [x] 32. Apply all theme colors via CSS custom properties — all components adapt automatically
- [x] 33. Persist theme to LocalStorage — apply on page load before first render

### Phase 8 — Polish & UX

- [x] 34. Toast notification system — showToast function, spring slide-up, auto-dismiss 2.8 s
- [x] 35. Task slide-in animation (slideIn keyframes)
- [x] 36. Name modal — backdrop blur overlay, open/close animation, close on overlay click
- [x] 37. Responsive layout — breakpoint 760px (middle row stacks) and 480px (inputs stack)

### Phase 9 — Deployment

- [ ] 38. Push all files to GitHub via GitHub Desktop with a clear commit message
- [ ] 39. Enable GitHub Pages (Settings → Pages → main branch / root) and verify live URL

## Task Dependency Graph

```json
{
  "waves": [
    { "wave": 1, "tasks": [1, 2] },
    { "wave": 2, "tasks": [3, 4, 5, 6, 7] },
    { "wave": 3, "tasks": [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33] },
    { "wave": 4, "tasks": [34, 35, 36, 37] },
    { "wave": 5, "tasks": [38, 39] }
  ]
}
```

## Notes

- All implementation tasks (1–37) are complete and verified in the browser.
- Tasks 38 and 39 are the only remaining tasks — requires GitHub Desktop and a GitHub account.
- The project uses no build tools; simply open `index.html` in any modern browser to run locally.
- LocalStorage data persists between sessions. To reset, clear site data in browser DevTools → Application → Local Storage.

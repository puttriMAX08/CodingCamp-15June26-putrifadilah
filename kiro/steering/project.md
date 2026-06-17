# Life Dashboard — Project Overview

## What This Project Is
A To-Do List Life Dashboard built as a standalone web page. It helps users organize their day by showing the current time, a personalized greeting, a focus timer, a to-do list, and quick links to favorite websites.

## Tech Stack
- **HTML** — structure only (`index.html`)
- **CSS** — styling only (`css/style.css`) — one file, no frameworks
- **Vanilla JavaScript** — all logic (`js/app.js`) — one file, no frameworks
- **No backend** — everything runs client-side
- **LocalStorage** — all data persistence

## Folder Structure
```
index.html
css/
  style.css        ← only 1 CSS file allowed
js/
  app.js           ← only 1 JS file allowed
.kiro/
  steering/        ← Kiro project instructions
```

## Design System
- **Font**: Inter (body) + Space Grotesk (headings, numbers)
- **Primary color**: Teal `#0d9488`
- **Accent color**: Coral/Orange `#f97316`
- **Background**: Soft gray `#f0f4f8` (light) / Deep navy `#0f172a` (dark)
- **Radii**: Cards `16px`, inputs/buttons `6–10px`
- **Shadows**: Three levels — sm, md, lg

## Implemented Features
1. **Greeting** — live clock (updates every second), full date, time-based greeting emoji
2. **Focus Timer** — countdown with Start / Pause / Reset; visual pulse when running
3. **To-Do List** — Add, inline Edit, Mark done, Delete; saved to LocalStorage
4. **Quick Links** — Named link chips with auto-fetched favicons; saved to LocalStorage

## Challenges Completed (all 5)
- ✅ Light / Dark mode — toggle button, persisted in LocalStorage
- ✅ Custom name in greeting — modal, persisted in LocalStorage
- ✅ Change Pomodoro time — number input + Set button, persisted
- ✅ Prevent duplicate tasks — case-insensitive check on add and edit
- ✅ Sort tasks — dropdown: Default, A→Z, Z→A, Done Last, Done First

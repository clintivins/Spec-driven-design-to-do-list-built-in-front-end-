# Implementation Plan: Todo Demo

Scope: Implement a minimal local todo list meeting the spec requirements, using no backend services.

Architecture:
- Frontend: Static HTML/CSS/JS served locally
- Data: Browser localStorage for persistence

Components:
- App shell (HTML layout)
- Todo list state manager (JS)
- UI actions: add, toggle, delete
- Counters (total, completed)

Milestones:
1) Scaffolding: index.html, style.css, app.js
2) State & storage: CRUD in memory + sync to localStorage
3) UI wiring: form submit, list rendering, toggle/delete handlers
4) Polish: input validation, long text ellipsis, keyboard focus
5) Smoke test

Acceptance:
- Adding valid task creates a new item shown immediately
- Toggling reflects visually and updates storage
- Deleting removes item and updates counts
- Reload keeps state

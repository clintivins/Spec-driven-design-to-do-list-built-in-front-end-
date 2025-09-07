# Technical Design

This document describes the implementation details for the Todo demo.

## Stack
- Front-end only: static HTML, CSS, and JavaScript
- No build tools; no external packages
- Data persistence: browser `localStorage`

## App Structure
```
app/
  index.html        # App shell
  static/
    style.css       # Styles
    app.js          # App logic
specs/
  001-todo-demo/
    spec.md         # Feature spec (WHAT/WHY)
    plan.md         # Implementation plan (HOW, high-level)
```

## Data Model
Task
- id: string (random 8-char base36)
- text: string (<= 200 chars)
- done: boolean

Storage key: `todo-demo:v1`

## Behavior
- Add: prepend a new task with non-empty trimmed text
- Toggle: flip `done` boolean via checkbox
- Delete: remove task from list by id
- Render: rebuild list after each mutation; update totals
- Persist: write `state` to `localStorage` after each mutation; load on startup

## Accessibility
- List updates with `aria-live="polite"`
- Keyboard-friendly form; focus returns to input after adding

## Constraints & Decisions
- No backend to keep the demo simple and portable
- Single file JS to reduce complexity
- CSS truncates long task text with ellipsis; content remains accessible via full `title` behavior if added later

## Future Enhancements
- Editing a task in place
- Filters (All / Active / Completed)
- Import/export JSON
- Simple tests using Playwright or Cypress

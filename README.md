# Spec-Driven Design: To‑Do List (Front-end)

A small, front-end only To‑Do app demonstrating Spec‑Driven Development using GitHub's Spec Kit.

## What this is
- Feature spec: `specs/001-todo-demo/spec.md`
- Implementation plan: `specs/001-todo-demo/plan.md`
- Technical details: `TECHNICAL.md`
- App implementation (static): `app/`

## How to run
Option A (open directly):
- Open `app/index.html` in your browser.

Option B (serve locally):
- Any static server will work. For example with Python:
	- Windows PowerShell: `py -m http.server 8765 -d app`
	- Or: `python -m http.server 8765 -d app`
	- Then open http://localhost:8765

## Features
- Add tasks with non-empty text
- Toggle task completion
- Delete tasks
- Persist tasks in `localStorage`
- Show total and completed counts

## Notes
- No backend or build tooling required
- Pure HTML/CSS/JS; works offline after first load

## Spec-Driven Development
This repo follows a simple Spec‑Driven flow:
1) Define the user-facing spec (WHAT & WHY)
2) Draft a lightweight plan (HOW at a high level)
3) Implement minimal code to satisfy the spec
4) Iterate based on acceptance scenarios and edge cases


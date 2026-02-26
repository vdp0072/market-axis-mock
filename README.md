Discovery Engineering Prototype (Ultra‑Lean)

This repository contains a single‑app Next.js TypeScript prototype for the Discovery Engineering Platform (SEO + GEO + UDI). It follows the ultra‑lean plan: no backend, no DB — all logic runs locally.

Quick start (recommended):

1. Create Python venv (optional, requested):
   - Windows PowerShell: `python -m venv .venv` and `./.venv/Scripts/Activate.ps1`
   - macOS / Linux: `python3 -m venv .venv` and `source .venv/bin/activate`

2. Install node deps:
   - cd frontend
   - `npm install`

3. Run dev server:
   - `npm run dev`

Phase 0 completed by scaffolding the `frontend/` Next.js app, Tailwind config, components and basic scoring library.

Next: run `npm install` inside `frontend/` and `npm run dev` to start the app.

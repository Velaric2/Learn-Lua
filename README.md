# Lua Quest

Lua Quest is an interactive front-end prototype for learning Lua from beginner to advanced levels in a fun, gamified way.

## Features
- Step-by-step learning path from basic to advanced topics.
- Each lesson includes:
  - core concepts,
  - a unique mini-challenge,
  - XP rewards.
- Rank progression based on XP.
- Achievement system for milestones.
- Local progress persistence using `localStorage`.
- Clean, distraction-free UI.

## Run locally
Because this is a static app, you can open `index.html` directly, or run a simple local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.


## Troubleshooting
- If your host shows a **Not Found** page for deep links or refreshes, this repo includes `404.html` to redirect back to `index.html`.
- You can always open `http://localhost:8000/index.html` directly.

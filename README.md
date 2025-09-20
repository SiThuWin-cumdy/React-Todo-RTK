# Todo — Vite + React + Tailwind CSS v4 + Redux Toolkit

A minimal, production-quality starter for a todo app using:
- Vite
- React 18
- Tailwind CSS **v4** (config‑less) with `@tailwindcss/vite`
- Redux Toolkit + React Redux
- LocalStorage persistence

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown by Vite.

## Notes

- Tailwind v4 runs config‑less by default. Utilities are available after importing `@import "tailwindcss";` in `src/index.css` and enabling the plugin in `vite.config.js`.
- Dark mode is toggled by adding `class="dark"` to `<html>`; the sample app includes a tiny toggle button.
- State persists to `localStorage` under the key `todo-app-state-v1`.
- Edit any todo by double‑clicking its title.
- This template keeps things lean; add ESLint, testing, or routing as you need.

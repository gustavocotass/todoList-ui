# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

`todoList-ui` is a minimal React app that drives the `todoList-api` backend (sibling repo at `../todoList-api`). Deliberately kept as simple as possible: one page, one component, no router, no state-management library, no CSS framework, no lint/test tooling configured.

## Commands

- Install deps: `npm install`
- Dev server: `npm run dev` (Vite, defaults to `http://localhost:5173`)
- Build: `npm run build`
- Preview production build: `npm run preview`

There is no lint or test script configured — none of `eslint`, `prettier`, `jest`, or `vitest` are present in `package.json`.

## Running against the API

The dev server proxies `/todos` requests to `http://localhost:8080` (see `vite.config.js`) so the browser never makes a cross-origin request — this is why the API has no CORS handling. **The `todoList-api` server must be running on port 8080 for the UI to do anything** (list/create/update/delete all call through this proxy). Start it from the `todoList-api` repo per its own CLAUDE.md before running this app's dev server.

## Architecture

- `src/App.jsx` — the entire app: a single component holding all state (`todos`, form inputs, `error`) and all API calls (list/create/patch-status/delete) via a small local `api()` fetch wrapper at the top of the file. No routing, no child components — everything lives here by design.
- `src/main.jsx` — standard Vite/React entrypoint, mounts `<App />`.
- `vite.config.js` — dev server + the `/todos` proxy target; this is the one piece of config that couples this app to the backend's port (8080).
- Status values (`todo`, `in-progress`, `paused`, `done`) are hardcoded in `App.jsx` as `STATUSES` — must stay in sync with the `Status` enum in `todoList-api`'s `internal/todo/model.go` if the backend's set ever changes.

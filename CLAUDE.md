# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Goal

A trip-planning app for Thailand: a map + activity list managed by an AI chatbot (not CRUD). The AI agent drives changes to the map/plan through conversation.

## Commands

All commands use pnpm. Run from the repo root or filter by package.

```bash
# Run everything (dev mode)
pnpm dev

# Individual packages
pnpm --filter frontend start         # React dev server on :3000
pnpm --filter @my-ai-app/backend dev # Express server on :8080

# Build
pnpm build
pnpm --filter @my-ai-app/backend build

# Tests (frontend only, via react-scripts)
pnpm test
pnpm --filter frontend test -- --testPathPattern=<filename>
```

Backend requires a `packages/backend/.env` file with `OPENAI_API_KEY`.

## TypeScript

The repo uses TypeScript project references. `tsconfig.base.json` defines shared compiler options (strict mode, `NodeNext` modules, `ES2022` target). Each package extends it and sets `composite: true` plus its own `outDir`/`rootDir`.

- Backend and frontend `tsconfig.json` files have `{ "path": "../shared" }` commented out — uncomment when `packages/shared` is ready to be used.
- Frontend overrides `lib` to include `DOM` and adds `jsx: react-jsx`.
- Backend compiles to `dist/` via `pnpm --filter @my-ai-app/backend build`; frontend is handled by `react-scripts` (no manual tsc needed).
- Root `tsconfig.json` has no `compilerOptions` — it only declares the project references for IDE support across the monorepo.

## Architecture

### Data Flow
User message → `useChat` (frontend) → `POST /api/chat` (backend) → `ToolLoopAgent` (Vercel AI SDK v6) → streamed response back via `pipeAgentUIStreamToResponse`.

### AI Stack
- **Vercel AI SDK v6** (`ai` package) on both frontend and backend
- Backend: `ToolLoopAgent` + `pipeAgentUIStreamToResponse` from `ai`
- Frontend: `useChat` from `@ai-sdk/react` with `DefaultChatTransport`
- Model: `openai('gpt-4')` via `@ai-sdk/openai`
- Agent defined in `packages/backend/src/agent/agent.ts` — tools are added here

### Frontend Layout
Split view: left 2/3 is the Leaflet map (`Map.tsx`), right 1/3 is the chat panel. Both live under `packages/frontend/src/pages/App/`.

### Key Design Constraint
The agent (not the user) should drive map/plan updates. New tools added to the agent will be the primary mechanism for the AI to modify what's shown on the map.

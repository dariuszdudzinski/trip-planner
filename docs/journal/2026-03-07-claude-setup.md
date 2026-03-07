# 2026-03-07: Claude Code init & project structure locked in

> Set up Claude Code with project-specific instructions, locking in the architecture and development workflow for the AI trip planner.

## Session goal

Initialise Claude Code for the repo — give it a clear picture of the project goal, architecture, and conventions so it can be a useful collaborator from the very start of each session, not something I have to re-brief every time.

## What we built / changed

- `CLAUDE.md` — project instructions for Claude: goal, commands, architecture, key design constraints (`f3f94ba`)
- `.claude/settings.local.json` — local Claude Code settings

## Key decisions

| Decision | Rationale |
|----------|-----------|
| Document the "agent drives map" constraint explicitly | This is the most non-obvious design decision; without it, an AI assistant would naturally suggest CRUD buttons |
| Capture architecture in CLAUDE.md, not just README | Claude Code reads CLAUDE.md at the start of every session — it's the right place for things that affect how Claude should help |
| Vercel AI SDK v6 called out explicitly | v5→v6 has breaking changes; being explicit prevents Claude from suggesting outdated patterns |

## Learnings / surprises

- `CLAUDE.md` is more like a system prompt for your AI pair programmer than a README — it should focus on *how to help*, not just *what the project is*.
- Claude Code's slash commands (`.claude/commands/`) let you define project-specific workflows — a mechanism worth using more.

## LinkedIn takeaway

> My goal this session was less about shipping code and more about setting up a good working relationship with my AI pair programmer. I wanted Claude to understand the project well enough that I didn't have to re-explain it at the start of every conversation.
>
> The thing I learned: `CLAUDE.md` isn't a README. A README is for humans reading GitHub. `CLAUDE.md` is a system prompt — it shapes how the AI helps you. The most important thing I put in it wasn't the tech stack, it was this: *the agent drives map changes, not the user*. No CRUD buttons. Without that written down explicitly, Claude would naturally suggest building a form to add locations. With it, it stays in the right mental model.
>
> What surprised me about working with Claude: it pushed back on some of my initial phrasings and suggested clearer ways to express the constraints. It wasn't just transcribing my instructions — it was helping me think through what actually mattered to document.
>
> Did I hit the goal? Mostly. Claude now starts each session with the right context. The next test is whether that holds when we get into harder problems — but so far, the investment in setup feels worth it.

## Next up

- [ ] Add the first real agent tool: `add_marker` to place a location on the map
- [ ] Define shared types for map markers / itinerary items in `packages/shared`
- [ ] Set up this devlog workflow

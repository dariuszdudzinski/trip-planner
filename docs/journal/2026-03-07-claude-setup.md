# 2026-03-07: Claude Code init & project structure locked in

> Set up Claude Code with project-specific instructions, locking in the architecture and development workflow for the AI trip planner.

## Session goal

Initialise Claude Code for the repo — give it a clear picture of the project goal, architecture, and conventions so it can be a useful collaborator going forward.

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
- Claude Code's slash commands (`.claude/commands/`) let you define project-specific workflows — useful for things like drafting journal entries at the end of a session.

## LinkedIn takeaway

> One thing I'm trying on this project: treating the AI assistant's context as a first-class engineering artifact. Instead of re-explaining the project at the start of every session, I wrote a `CLAUDE.md` file that captures the architecture, design constraints, and conventions. The key constraint worth documenting: the AI agent drives map changes via tools — there's no CRUD UI. Without that written down, any AI assistant would naturally suggest adding buttons. Explicit constraints in the repo = consistent help across sessions.

## Next up

- [ ] Add the first real agent tool: `add_marker` to place a location on the map
- [ ] Define shared types for map markers / itinerary items in `packages/shared`
- [ ] Set up this devlog workflow (done in this session via `/journal`)

## Transcript

Raw conversation: [transcripts/2026-03-07-claude-setup.md](./transcripts/2026-03-07-claude-setup.md) _(local only, gitignored)_

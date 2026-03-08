# 2026-03-07: Setting up a devlog to document the build journey

> Designed and created a structured learning journal — with backfilled entries, a reusable template, and a custom `/journal` slash command — so every future session gets documented with one command.

## Session goal

Set up a way to document the build as a learning journey, suitable both as a personal reference and as LinkedIn-friendly content. Capture past sessions retroactively, then make it easy to add entries going forward.

## What we built / changed

- `docs/journal/README.md` — index of all entries with a table linking date, title, commits, and file (`81ec4be`)
- `docs/journal/_template.md` — reusable template: headline, goal, changes, decisions, learnings, LinkedIn takeaway (`81ec4be`)
- `docs/journal/2026-02-10-kickoff.md` — backfilled entry covering init → skeleton UI → TypeScript monorepo → AI backend → Bootstrap → Leaflet map (`81ec4be`)
- `docs/journal/2026-03-07-claude-setup.md` — backfilled entry covering Claude Code init and CLAUDE.md (`81ec4be`)
- `.claude/commands/journal.md` — `/journal <topic>` slash command: reads git log, reviews session context, drafts the entry, updates the index (`81ec4be`)

## Key decisions

| Decision | Rationale |
|----------|-----------|
| Live under `docs/journal/` in the repo | Keeps docs close to code; travels with the repo; easy to link from PRs |
| Decisions captured per-entry, not in a separate folder | Reduces overhead; important decisions can be promoted to ADRs later if needed |
| `/journal <topic>` slash command over CLAUDE.md auto-trigger | User controls when a session is "done" — avoids noise from partial sessions |
| Backfill past sessions from git log | The commits tell the story; no need to rely on memory |
| Curated summary only (no raw transcripts) | Repo size concern, plus transcripts capture dead ends and abandoned directions that aren't worth preserving |

## Learnings / surprises

- Backfilling journal entries from git log works well — commit messages + dates are enough to reconstruct the story.
- Transcripts dropped — repo size concern, plus they'd capture a lot of dead ends and abandoned directions that aren't worth preserving.
- LinkedIn posts work better short and personal — long "AI-generated" paragraphs get skipped.
- Creating custom Claude Code skills is straightforward — Claude can generate them, though expect a couple of rounds of refinement to get the tone and flow right.
- Going through learnings one by one in conversation is less draining than reviewing a wall of text. It also helps with actually internalising what happened — discussing each point individually gives space to add your own perspective.

## LinkedIn takeaway

> My family stays active and travels a lot — even today we jumped on a bike ride to enjoy the nice weather on Women's Day.
>
> I've had this vision for a while: a chatbot working directly with a map, that I could use to plan, iterate and manage our trips big and small. I could never find a tool that worked the way I wanted, so I thought — perfect playground to advance my AI-enhanced programming skills.
>
> The best question you can ask yourself when working with AI: "Can I do this better with AI?" Since I want this to be a learning exercise, building a journal and documenting decisions felt like a reasonable first step.
>
> Here's what it actually looked like:
> - Opened Claude Code and asked it to build me a journal skill
> - We iterated on the template, structure, tone, and even the LinkedIn draft format
> - Now I type `/journal` at the end of a session, answer a few questions, and the entry is ready
>
> That's it.
>
> Not sure where this journey will take me, but I'll share what I learn here.
>
> ---
> _[Full journal entry](https://github.com/dariuszdudzinski/trip-planner/blob/master/docs/journal/2026-03-07-journal-setup.md)_
>
> #BuildInPublic #ClaudeAI #SideProject #AIEngineering #SoftwareDevelopment

## Next up

- [ ] Add the first real agent tool: `add_marker` to place locations on the map
- [ ] Define shared types for map markers in `packages/shared`
- [ ] Test the `/journal` command at the end of the next session (needs a CLI restart first)

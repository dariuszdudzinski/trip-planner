Draft a devlog journal entry for this session.

## Steps

1. Run `git log --oneline -20` to see recent commits and changed files.
2. Review the conversation context from this session to identify what was built, decided, and learned.
3. If `$ARGUMENTS` is empty, ask the user for a topic slug before proceeding.
4. Check `docs/journal/README.md` to see existing entries (avoid duplicating).

5. **Refine learnings with the user** — before drafting the entry, go through learnings one by one interactively:
   - Present learning 1 of N with its text.
   - Ask the user to accept, reword, or drop it. Wait for their response.
   - If they want to reword, propose a new phrasing and confirm before moving on.
   - Repeat for each learning in sequence.
   - Once all are reviewed, ask: "Anything else you'd add as a learning from this session?" and incorporate any additions.
   - Show the confirmed final list before proceeding to draft.

6. Draft `docs/journal/YYYY-MM-DD-<topic>.md` following the template in `docs/journal/_template.md`:
   - **Headline** — one sentence summary
   - **Session goal** — what we set out to do
   - **What we built / changed** — bullet list with commit shas
   - **Key decisions** — table with decision + rationale
   - **Learnings / surprises** — the refined list from step 5
   - **LinkedIn takeaway** — short and personal (3–4 sentences): what the project is, what this session involved, one honest thing learned, optional punchy closer
   - **Next up** — checkbox list of what comes next

7. Update the table in `docs/journal/README.md` with the new entry.
8. Show the user the drafted LinkedIn takeaway and ask if they want to tweak tone, add something personal, or shorten it further.

## Notes

- Use the actual dates from git log, not assumed dates.
- Commit shas should be the short 7-character form.
- LinkedIn tone: concise, first person, human. Avoid long AI-sounding paragraphs.
- If the user shared personal context during the session (motivation, family, backstory), use it in the LinkedIn draft — it's what makes it worth reading.
- The LinkedIn draft is a starting point. Tell the user to tweak it before posting.

Draft a devlog journal entry for this session.

## Steps

1. Run `git log --oneline -20` and `git diff HEAD~5..HEAD --stat` to see recent commits and changed files.
2. Review the conversation context from this session to identify what was built, decided, and learned.
3. Determine today's date and the topic slug from the argument provided: `$ARGUMENTS`
4. Check `docs/journal/README.md` to see existing entries (avoid duplicating).
5. Draft `docs/journal/YYYY-MM-DD-<topic>.md` following the template in `docs/journal/_template.md`:
   - **Headline** — one sentence, LinkedIn-ready
   - **Session goal** — what we set out to do
   - **What we built / changed** — bullet list with commit shas
   - **Key decisions** — table with decision + rationale
   - **Learnings / surprises** — honest reflections
   - **LinkedIn takeaway** — draft paragraph in first person, accessible to non-engineers
   - **Next up** — checkbox list of what comes next
   - **Transcript** — link to `transcripts/YYYY-MM-DD-<topic>.md`
6. Update the table in `docs/journal/README.md` with the new entry.
7. Show the user the drafted LinkedIn takeaway paragraph and ask if they want to adjust the tone or emphasis.

## Notes

- Use the actual dates from git log, not assumed dates.
- Commit shas should be the short 7-character form.
- The LinkedIn paragraph should be written for a technical-but-accessible audience — explain the *why*, not just the *what*.
- If `$ARGUMENTS` is empty, ask the user for a topic slug before proceeding.

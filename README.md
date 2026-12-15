# SDE_Learning_Tracker

A personal, offline learning website for targeting mid-level Software Development Engineer / Software Engineer (SDE II) roles in the United States. It tracks DSA, LLD, HLD, CS fundamentals, books, mock interviews, STAR stories and job applications.

## Open it
Double-click `index.html`. It opens in Edge or Chrome. No install or server is needed.

> Progress is saved in your browser (localStorage) for the place you opened the site from. Always open it the same way, in the same browser, and use **Settings → Export JSON** weekly. Save the backup in this folder so OneDrive syncs it.

## Pages
| Page | What it does |
|---|---|
| Dashboard | Current plan week, hours vs. goal, streak, due revisions, this week's tasks, today's focus, readiness checklist |
| Roadmap | The 24-week plan from the PDF, stretched to your pace (24/28/32/40 calendar weeks), with task checkboxes and notes |
| DSA | 156 curated problems across 10 patterns with per-pattern targets; the 88 problems from the LeetCode Blind 75 + Patterns tracker are tagged and filterable. Log attempts (outcome, language, mistake, insight); retries are scheduled automatically |
| Revision | Due problem retries, due topic revisions, and spaced-repetition flashcards (44 built-in + your own) |
| LLD / HLD / CS & Tech / Books | Topic trackers with status, confidence (1–5), notes and revision dates. Case studies are scored against a rubric |
| Study log | Sessions (from the top-bar timer or added manually), weekly hours chart, time by category |
| Mocks / STAR stories / Jobs | Mock history and scores, story bank with theme coverage, and an application tracker with a requirement→evidence match score and per-application checklist |
| Guide | Condensed PDF guidance, company library, resume/ATS workflow, copyable prompts, resources |

## Hosting (optional)
It's a static site, so GitHub Pages can serve it. Each browser/URL keeps its own progress, so use Export/Import to move data between them.

## Files
- `js/seed.js`: curriculum content (problems, roadmap, topics, flashcards, links). Edit this to add items.
- `js/store.js`: storage and spaced-repetition rules
- `js/app.js`: UI
- `tools/leetcode_tracker.html`: standalone LeetCode Blind 75 + Patterns tracker (opened from the DSA page; keeps its own progress and CSV export)
- `docs/`: the source PDF guide (with the DSA tracker addendum)

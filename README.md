# SDE_Learning_Tracker

A learning website for targeting mid-level **Software Development Engineer / Software Engineer (SDE II)** roles in the United States. It follows the *US Software Engineering Interview & Job-Switch Guide* section by section, links to the same resources, and tracks your learning and performance.

**Live site (after setup):** https://sakshee-dev.github.io/SDE_Learning_Tracker/

## Sign-in
- **Sign in with Google:** each user has private progress, synced across devices (Firebase Auth + Firestore).
- **Continue without login:** guest mode; progress is saved in that browser only.

Google sign-in needs a one-time Firebase setup. See **[SETUP.md](SETUP.md)**.

## Structure: the guide in PDF order
| # | Section | What you can track |
|---|---|---|
| 0 | How to use this guide | Target profile, priority order, learning loop, contents with per-section progress |
| 1 | Languages & resources | Python + C++ strategy, Spring Boot decision checklist, Concept & Coding, books, practice links |
| 2 | 24-week roadmap | Weekly tasks, notes, calendar dates at your chosen pace (24/28/32/40 weeks) |
| 3 | DSA curriculum | 156 problems across 10 patterns; the Blind 75+ list is tagged; attempt log; automatic spaced retries; [standalone LeetCode tracker](tools/leetcode_tracker.html) |
| 4 | Low-Level Design | OOP/SOLID/patterns topics, case studies scored on a rubric |
| 5 | HLD & distributed systems | Stage table, case studies scored on a rubric, 45-minute structure |
| 6 | Book-reading plan | DDIA 2nd ed. + *Software Architecture: The Hard Parts*, chapter by chapter with a note template |
| 7 | CS fundamentals & backend | OS, concurrency, networking, databases, APIs, testing, production, tech stack |
| 8 | Practical project | Layer table, build-milestone checklist |
| 9 | Company interview library | Official links (Amazon, Google, Meta, Microsoft, NVIDIA, Apple, Netflix, Uber, LinkedIn) and a 4-step prep checklist per company |
| 10 | Behavioral, mocks, resume & ATS, applications, job-search automation | STAR story bank, mock log, ATS tools and prompts, application tracker with 0–2 requirement matching and per-application + ATS checklists |
| 11 | Weekly routine & readiness | Session template, weekly cadence, final readiness checklist |
| A | Backend, Cloud & AI agents | Kafka, microservices/cloud, AI-agent architecture topics, capstone milestones, 8-week sequence |

Also included: a **dashboard** (week of plan, hours vs. goal, streak, focus areas, guide progress), **revision** (spaced repetition for problems, topics and flashcards), a **study log** with a timer and charts, and JSON export/import.

## Files
- `index.html`, `css/styles.css`
- `js/seed.js`: problems, roadmap, topics, flashcards
- `js/content.js`: guide content and links (in the same order as the PDF)
- `js/store.js`: local storage, per-user namespaces, spaced-repetition rules
- `js/auth.js`: Google sign-in and Firestore sync
- `js/firebase-config.js`: your Firebase web config (see SETUP.md)
- `js/app.js`: UI
- `firestore.rules`: database rules so each user can access only their own data
- `docs/`: the source PDF guide
- `tools/leetcode_tracker.html`: standalone Blind 75 + Patterns tracker

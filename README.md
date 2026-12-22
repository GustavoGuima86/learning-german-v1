# learn-german-v1 — Berliner Sprachtest (B1), 20-hour course

Static, offline-capable study app. **No build step, no server, no sync.** All progress is stored in your browser (`localStorage`) on this laptop.

## Run

Double-click `index.html`, or serve the folder:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

Use the **same browser and the same address every time** (file:// and localhost have separate storage). Download a backup now and then (Export → Backup).

## Course (20 h)

| Hours | Track |
|---|---|
| 1 | Exam map + baseline writing task (official Modelltest 2025) |
| 2–9 | ✍️ Writing: verb position → connectors → 6-block formal message → complaint → inquiry/application → informal → timed + self-correction → polite requests |
| 10–15 | 🎤 Speaking: Teil 5 intro → photo ×2 → pros/cons ×2 → full simulation |
| 16–18 | 📖 Reading: ads → richtig/falsch traps → headlines |
| 19–20 | 📝 Mock exams (official Modelltest, practice mock 2) + final rewrite of the baseline |

Each hour: 5-min mistakes review → learn → say aloud (🔊 de-DE) → auto-graded practice → timed writing/speaking task with instant checker.

## Features

- **Mistakes deck** (spaced repetition 1/3/7/14/30 days). Wrong answers and checker flags are added automatically; seeded with your old error log.
- **Writing/speaking checker**: greeting/closing, English words, verb-final after weil/dass/obwohl/damit/wenn, deshalb order, noun capitals, umlauts.
- **8 mock exams** (official Modelltest + 7 practice sets on work, health, housing, leisure, services, transport) with 65-min timer and Lesen auto-scoring + pass/fail rule (≥18/30, ≥7.5 written, ≥7.5 oral).
- **Export to an AI coach** (Export page): a Markdown report with grading instructions, quiz mistakes, all your texts, mock scores and the open deck. The AI answers with a `NEW CARDS` block (`wrong => correct`) you paste back to add cards.
- **Backup/restore** as JSON (merge by newest record).

## Layout

- `index.html`, `assets/` — app shell, router (`app.js`), storage (`store.js`), export (`export.js`), checker (`checker.js`), styles
- `data/` — all lesson content (`hours-*.js`), mocks (`mocks.js`, `mocks-more.js`), tips, seed cards. Edit these to change the course.

Speech dictation (🎤) needs Chrome/Edge. Everything else works in any modern browser.

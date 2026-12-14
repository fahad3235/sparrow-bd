# Sparrow BD — চড়ুই

Offline bilingual (EN/বাংলা) guide to the sparrows of Bangladesh.
Run #636 of the MUSE Project Factory Ω (2026-12-14, 17:00 Asia/Dhaka slot).

**Live:** https://fahad3235.github.io/sparrow-bd/ · **Repo:** https://github.com/fahad3235/sparrow-bd

## Problem
The house sparrow (চড়ুই) was once in every ventilator in Bangladesh.
Sealed modern buildings removed its nesting holes and city numbers are
falling — yet there is little Bangla-first material that separates the
country's 3 sparrow species or tells a household what actually helps.

## Features
- **Guide** — 6 source-labelled fact cards (3 species, World Sparrow Day
  20 March since 2010, 32 mm nest-box hole, sizes, Least Concern status,
  the ventilator story).
- **Species** — House, Eurasian Tree and Russet Sparrow with EN/বাংলা/
  scientific search, common/rare filter, field marks and where to look.
  Russet is labelled rare/accidental in Bangladesh.
- **Identify** — 3-check key (cheek spot → crown → bib), labelled a
  shortlist, not a certain ID.
- **Nest Box** — 0–100 spot planner (height 2–4 m, hole 32–35 mm, shade,
  cat safety, food/water/shrubs) with specific fixes; labelled not a
  guarantee.
- **My Counts** — private localStorage count log with validation (future
  and impossible dates rejected, count 1–500), dashboard, JSON export,
  strict import, typed-DELETE erase. Ships empty.
- **Quiz** — 10 bilingual questions from the verified facts, persisted best.
- EN/বাংলা toggle persisted, Bengali digits, 390px mobile, zero network
  requests, no prices, no exact nest locations.

## Stack
Vanilla HTML/CSS/JS. No build step, no dependencies, no backend.

## Prerequisites
Any modern browser. Node.js only for running the tests.

## Install / run
```bash
git clone https://github.com/fahad3235/sparrow-bd.git
cd sparrow-bd
# open index.html, or:
python3 -m http.server 8000
```

## Environment
None. No secrets, no API keys, no `.env`.

## Testing
```bash
node tests/run-tests.js   # unit tests for the pure logic
node tests/smoke.mjs      # headless-Chrome smoke @1280 + @390 (needs Playwright chromium_headless_shell cache)
```
See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment
GitHub Pages from `main` / root. Any static host works.

## Sources
New Age, “Where did sparrows go?” (more than 50 sparrow species worldwide,
3 in Bangladesh; sealed buildings remove nesting gaps) · Avibase Rajshahi
checklist (House, Russet = rare/accidental, Eurasian Tree) · Jagannath
University Journal of Life and Earth Sciences 2023 (Dhanmondi Lake and
Arial Beel avifauna; House Sparrow “Pati Chorui”, LC) · Financial Express
(ventilator nesting; World Sparrow Day since 2010, Nature Forever Society)
· Nature Forever Society guidance via Times of India (3.2 cm entrance hole,
fixed at least 2 m up in shade). Identification marks cross-checked against
standard field-guide descriptions (grey crown/black bib; chestnut crown/
black cheek spot; cinnamon russet). Facts verified by web search
2026-12-14.

## Limitations
Educational guide, not a population census and not a certain-ID tool;
female/young sparrows can be genuinely hard. Nest-box score is guidance,
not a guarantee. Counts stay on the user's device.

## Status
PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md).

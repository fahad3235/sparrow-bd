# Test results — sparrow-bd (run #636, 2026-12-14 17:00 slot)

- Unit: `node tests/run-tests.js` → **41/41 passed**
  (species/facts/quiz shape, identify key incl. cheek-spot priority,
  nest scoring incl. perfect 100 and penalties, count validation incl.
  future/impossible dates, summary maths, search/filter).
- Smoke: `node tests/smoke.mjs` → **34/34 passed** (17 checks × 1280 + 390,
  headless Chrome, file://): title, 6 tabs, 6 fact cards, 32 mm fact, no
  horizontal overflow, 3 species, search "tree" = 1, identify → Tree
  Sparrow, nest score 100/100, empty place rejected, count added
  (Mirpur balcony ×7), 30 quiz options, quiz score 1/10, BN toggle,
  Bengali digits, 0 page errors, 0 network requests.
- Repairs: 0.

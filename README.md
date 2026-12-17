# Train Builder

Take apart Japanese sentences with Cure Dolly's train model: carriages, white cars, white engines (sticky notes and hooks),
engines, は flags, invisible ∅が carriages and time cars. One page: build any sentence you type or paste (saved on the device),
then practise with answer-checked sentences from `sets.json`. `index.html` is the whole app (no build step, no dependencies).

## Transform tab

`#transform` drills conjugations one card at a time (type the answer). The word list is the whole Kaishi 1.5k deck in `words.json`
(verbs, nouns, い/な-adjectives); set how many Kaishi cards you know in Settings. Transformations follow Cure Dolly Lessons 1–7 and 7.5
(sticky stems: い-stem ます/たい, あ-stem ない/せる/れる, え-stem potential, お-stem volitional).

## Run it locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` straight from disk won't work, because the page fetches `sets.json`.)

## Deploy and install

Every push to `main` deploys through `.github/workflows/pages.yml`. In the repo: Settings → Pages → Source: **GitHub Actions** (one time).

The workflow runs `scripts/stamp.mjs`, which stamps a build id into the page and `version.json` and fills `sw.js`
with a content hash (same setup as JP Tools). Before committing a change, run `node scripts/bump.mjs` (it writes a new `version.json`). Installed copies check `version.json` every minute and on focus,
and show an **"App updated"** banner with a Reload button when a newer deploy is live. Works offline after the first visit.

To install: open the site in Safari → Share → **Add to Home Screen** (Chrome/Android: Install app).

## sets.json format

```jsonc
{
  "sets": [{
    "id": "te-form",              // letters, digits, hyphens
    "title": "て-form",
    "sub": "Tae Kim 4.4",         // optional
    "icon": "て",                 // optional, shown on the deck list
    "marks": {"を": 1, "に": 2},  // optional: characters to colour (1–6)
    "key": ["を hand"],           // optional legend
    "mode": "train",              // optional: use the train builder for this set
    "sections": [{
      "title": "Reading",
      "how": "What to do",        // optional
      "lesson": {"picture": "…", "idea": "…"},  // optional
      "cards": [{
        "q": "私は肉{を}食べた。", // {x} = blank shown on reveal (normal mode)
        "w": "肉 meat",            // optional gloss
        "a": "I ate meat.",
        "n": ["note"],             // optional notes
        // train mode only:
        "t": [{"x": "私は", "r": "carriage", "f": 1}, {"x": "肉を", "r": "white"}, {"x": "食べた", "r": "engine"}],
        "z": "who the invisible carriage is"   // optional
      }]
    }]
  }]
}
```

Train roles (`r`): `carriage`, `white` (white car), `wengine` (white engine), `engine`, `skip` (adverbs, not checked).
`"f": 1` adds a は flag; a flag with `"r": null` is a flag on its own (e.g. 今日は).

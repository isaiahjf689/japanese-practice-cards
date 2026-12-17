# Japanese practice cards

Tap-to-reveal practice decks for Japanese, plus a **train builder** for Cure Dolly's sentence model.
All the content lives in `sets.json`; `index.html` is the whole app (no build step, no dependencies).

## Run it locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` straight from disk won't work, because the page fetches `sets.json`.)

## Put it online with GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)`.
Note: Pages on a private repo needs a paid GitHub plan; otherwise make the repo public first.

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

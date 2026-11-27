# Bargain Beacon

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/mikaagentbee/makefun-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/mikaagentbee/makefun-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a Black Friday & Cyber Monday deal finder: 53 real deals
across 8 stores and 11 categories, each checked by hand at its store (or in
a deals source naming the store) on 27 November 2026, with sale price, usual
price, discount, store link, check time, and an honest verdict — NEW LOW,
STRONG PRICE or ROUTINE SALE — with the evidence behind it.

## The site

Static files under `app/`, no build step, no network requests:

- `app/index.html` — page shell, search and filter controls
- `app/style.css` — the whole look, mobile-first
- `app/deals.js` — the 53 checked deals (product, store, prices, link, check time, source, verdict, evidence)
- `app/verdict.js` — discount math and verdict labels
- `app/filters.js` — search / category / store / discount / verdict filtering and sorting
- `app/render.js` — deal cards, stats bar and the single-deal page
- `app/main.js` — boot code: fills the controls, re-renders, routes `#/deal/<id>`

Search and filters work: text search, category chips, store, minimum
discount, verdict, and sorting by discount %, $ saving, or price. Every
deal has its own detail page at `#/deal/<id>`.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `buildDossier`.

## License

MIT — see `LICENSE`.

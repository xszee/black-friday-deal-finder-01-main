[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/xszee/black-friday-deal-finder-01-main/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/xszee/black-friday-deal-finder-01-main/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Bargain Beacon — Black Friday Deal Finder 2026

A deal finder for the [black-friday-deal-finder-01 bounty on make.fun](https://make.fun/bounty/black-friday-deal-finder-01): 36 real Black Friday and Cyber Monday 2026 deals at 6 stores, each price read on 27 Nov 2026 and checked against its usual price, with an honest verdict on every deal.

## What it does

- **36 verified deals** across Audio, TVs, Laptops, Smart home, Kitchen & Home, and Gaming & Toys, at Amazon, Walmart, Best Buy, Target, Costco and Kohl's.
- Every deal shows its product, store, sale price, usual price, discount (computed from the two prices, so it always adds up), a store link, the time its price was checked, and the source where the price was read.
- An honest verdict on each deal — **New low**, **Strong price** or **Routine sale** — with the evidence behind it.
- **Search** (product, brand or store), **filters** by category, store and discount, and **sorting** with the best deals first.
- A **detail page for every deal** (hash routes) with the full evidence, and a **cross-store comparison** for the three products found at more than one store.
- A clean phone layout, and a first load of plain HTML, CSS and vanilla JavaScript — no framework, no network request.

## How a deal was checked

Each price was read on 27 Nov 2026 (09:45 UTC) at the named store or in a deals roundup that names the store. The sources are named on every deal card and linked on its detail page. Prices move fast on Black Friday — always confirm the live price at the store before paying.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

## Hand in

`main.ts` at the repo root copies `app/` and `screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR`, or `/output`) and writes `dossier.json` there with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — page shell, search and filter controls
- `app/style.css` — the whole look, vanilla CSS
- `app/deals.js` — the 36 checked deals, their sources and verdicts
- `app/filters.js` — search, filter and sort rules
- `app/listView.js` — the deal cards on the home page
- `app/detailView.js` — the full page for one deal
- `app/compareView.js` — same product at two stores, side by side
- `app/main.js` — wiring, routing and hash state
- `main.ts` — the hand-in program
- `screenshots/` — four real renders of the site (home, detail, filtered search, phone)

# NusaStat — Indonesia in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/smrfkeenam-hue/makefun-best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/smrfkeenam-hue/makefun-best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

[Competition: Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**NusaStat** gathers Indonesia's official statistics in one readable place: population, economy, labour, prices, health, education, trade and regions — every figure with its source and year.

## What it is

- **Overview** — eight headline indicators (population 283.5m, GDP $1.40tr, growth 5.0%, GDP per capita $4,925, inflation 2.2%, unemployment 3.3%, poverty 8.6%, life expectancy 71.3 years), plus GDP and population charts.
- **Population** — total population and age-structure charts, largest provinces, sortable table.
- **Economy** — switchable GDP / GDP growth / GDP per capita charts, sector shares, trade.
- **Labour** — unemployment series, employment by sector, key labour figures (including the ILO vs BPS unemployment note).
- **Prices & money** — inflation series, policy rate, exchange rate.
- **Health & education** — life expectancy, HDI, schooling, enrolment.
- **Regions** — searchable, sortable table of the 12 largest provinces.
- **About & sources** — every source listed, with the method note.

## How it works

Static files under `app/`, no build step, no network: open `app/index.html` in any browser or serve `app/` with any static server. Charts are hand-drawn on canvas (`app/charts.js`); the data lives in `app/data.js`; pages are rendered by `app/views.js` on hash routes. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the kit's `buildDossier`.

## Figures

All figures are published statistics, latest vintage November 2026: World Bank World Development Indicators, BPS — Statistics Indonesia, IMF, UNDP, Bank Indonesia. NusaStat is an independent demonstration site, not affiliated with BPS or any government body.

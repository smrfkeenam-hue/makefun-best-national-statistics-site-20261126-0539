# NusaStat — build notes

Country: Indonesia. Figures verified against live sources on 26 Nov 2026:
World Bank WDI (population 283.5m, GDP $1.40tr, growth 5.0%, GDP per capita
$4,925, inflation 2.2%, unemployment 3.3% ILO), BPS (poverty 8.6%, HDI 75.02,
provincial populations, exports $264.7bn / imports $233.7bn), UNDP (HDI 0.728),
Bank Indonesia (inflation target 1.5–3.5%, policy rate 6.0%).

Structure: app/index.html (shell + nav) · app/style.css · app/data.js (all
figures, sourced) · app/charts.js (canvas bar/line/donut, no library) ·
app/views.js (8 hash-routed pages, tabs, sortable tables, province search) ·
app/main.js (boot). main.ts copies app/ + screenshots/ and writes
dossier.json via vendor/makefun-frontend.ts (kit copy, unchanged; never
rmSync the output dir). Screenshots are real renders of this site taken
with headless Chromium (desktop overview, desktop economy, desktop regions,
phone overview).

// NusaStat views — one render function per page, plus the hash router.
// Every page is plain HTML built from NUSA data; every control on a page
// (tabs, table sort, search) works in the browser with no network.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function sourceLine(text) {
  return '<p class="src">Source: ' + esc(text) + '</p>';
}

function indicatorCard(it) {
  return '<article class="card"><p class="card-label">' + esc(it.label) + '</p>' +
    '<p class="card-value">' + esc(it.value) + '</p>' +
    '<p class="card-sub">' + esc(it.sub) + '</p>' +
    '<p class="card-src">' + esc(it.source) + ' · ' + it.year + '</p></article>';
}

function statTable(rows) {
  let html = '<table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>';
  rows.forEach(function (r) {
    html += '<tr><td>' + esc(r[0]) + '</td><td><strong>' + esc(r[1]) + '</strong></td><td>' + r[2] + '</td><td>' + esc(r[3]) + '</td></tr>';
  });
  return html + '</tbody></table>';
}

function provinceRows(list) {
  return list.map(function (p) {
    return '<tr><td>' + esc(p.name) + '</td><td>' + esc(p.capital) + '</td>' +
      '<td data-sort="' + p.popM + '">' + p.popM.toFixed(1) + '</td>' +
      '<td data-sort="' + p.density + '">' + p.density.toLocaleString("en-US") + '</td></tr>';
  }).join("");
}

function sortableTable(id, headers, bodyHtml) {
  let h = '<table class="data-table sortable" id="' + id + '"><thead><tr>';
  headers.forEach(function (t, i) {
    h += '<th data-col="' + i + '">' + esc(t) + ' <span class="sort-arrow">↕</span></th>';
  });
  return h + '</tr></thead><tbody>' + bodyHtml + '</tbody></table>';
}

// --- pages ---------------------------------------------------------------

function viewOverview() {
  const cards = NUSA.headline.map(indicatorCard).join("");
  return '<section class="hero"><h1>Indonesia in numbers</h1>' +
    '<p class="lede">The archipelago&rsquo;s official statistics in one place — population, economy, ' +
    'work, prices and people, each figure with its source and year. ' +
    'Updated ' + esc(NUSA.updated) + '.</p></section>' +
    '<section class="card-grid">' + cards + '</section>' +
    '<section class="panel"><h2>GDP, 2020–2024</h2>' +
    '<p class="panel-sub">Nominal GDP in US$ billions. Indonesia grew about 5% a year after the 2020 contraction.</p>' +
    '<canvas id="chart-gdp" data-chart="gdp"></canvas>' + sourceLine("World Bank, World Development Indicators") + '</section>' +
    '<section class="panel"><h2>Population, 2020–2024</h2>' +
    '<p class="panel-sub">Total population in millions. Growth has slowed to 0.8% a year.</p>' +
    '<canvas id="chart-pop" data-chart="pop"></canvas>' + sourceLine("World Bank, World Development Indicators") + '</section>' +
    '<section class="panel"><h2>At a glance</h2>' + statTable([
      ["Capital", "Jakarta", "—", "—"],
      ["Land area", "1,904,569 km²", "2024", "World Bank WDI"],
      ["Currency", "Rupiah (IDR) — 15,855 per US$ (2024 average)", "2024", "World Bank WDI"],
      ["Provinces", "38 provinces", "2024", "BPS"],
      ["Largest province", "West Java — 50.3 million people", "2024", "BPS"],
      ["Urban population", "58.8% of the total", "2024", "World Bank WDI"],
      ["Internet users", "72.8% of the population", "2024", "World Bank WDI"],
      ["Human Development Index", "75.02 (BPS scale); 0.728 (UNDP scale)", "2024 / 2023", "BPS / UNDP"],
    ]) + '</section>';
}

function viewPopulation() {
  const p = NUSA.population;
  return '<section class="hero"><h1>Population</h1>' +
    '<p class="lede">283.5 million people (2024) — the world&rsquo;s fourth-largest population, ' +
    'spread across more than 17,000 islands and 38 provinces.</p></section>' +
    '<section class="panel"><div class="tabs" data-tabs="pop">' +
    '<button class="tab active" data-tab="total">Total population</button>' +
    '<button class="tab" data-tab="age">Age structure</button></div>' +
    '<div class="tab-body" id="pop-total"><canvas id="chart-pop2" data-chart="pop"></canvas>' +
    sourceLine("World Bank, World Development Indicators") + '</div>' +
    '<div class="tab-body hidden" id="pop-age"><canvas id="chart-age" data-chart="age"></canvas>' +
    '<p class="panel-sub">Nearly a quarter of Indonesians are under 15; 7.3% are 65 or older. ' +
    'Median age is 30.1 years; fertility is 2.1 births per woman (2023).</p>' +
    sourceLine("World Bank WDI (2024); fertility 2023") + '</div></section>' +
    '<section class="panel"><h2>Key figures</h2>' + statTable([
      ["Total population", "283.5 million", "2024", "World Bank WDI"],
      ["Annual growth", "0.8%", "2024", "World Bank WDI"],
      ["Population density", "149 people per km²", "2023", "World Bank WDI"],
      ["Urban share", "58.8%", "2024", "World Bank WDI"],
      ["Aged 0–14", "24.6%", "2024", "World Bank WDI"],
      ["Aged 65+", "7.3%", "2024", "World Bank WDI"],
      ["Fertility rate", "2.1 births per woman", "2023", "World Bank WDI"],
      ["Female share", "49.8%", "2024", "World Bank WDI"],
    ]) + '</section>' +
    '<section class="panel"><h2>Largest provinces</h2>' +
    '<p class="panel-sub">Click a column heading to sort. Java holds more than half the population.</p>' +
    sortableTable("tbl-provinces", ["Province", "Capital", "Population (millions)", "Density (per km²)"],
      provinceRows(NUSA.provinces.slice(0, 8))) +
    sourceLine("BPS — Statistics Indonesia, mid-2024 estimates") +
    '<p><a class="button" href="#/regions">See all 12 largest provinces →</a></p></section>';
}

function viewEconomy() {
  return '<section class="hero"><h1>Economy</h1>' +
    '<p class="lede">A $1.40 trillion economy (2024) growing at 5.0% a year — the largest in ' +
    'Southeast Asia and 16th in the world.</p></section>' +
    '<section class="panel"><div class="tabs" data-tabs="econ">' +
    '<button class="tab active" data-tab="gdp">GDP (US$ bn)</button>' +
    '<button class="tab" data-tab="growth">GDP growth (%)</button>' +
    '<button class="tab" data-tab="capita">GDP per capita (US$)</button></div>' +
    '<div class="tab-body" id="econ-gdp"><canvas id="chart-gdp2" data-chart="gdp"></canvas>' + sourceLine("World Bank WDI") + '</div>' +
    '<div class="tab-body hidden" id="econ-growth"><canvas id="chart-growth" data-chart="growth"></canvas>' + sourceLine("World Bank WDI") + '</div>' +
    '<div class="tab-body hidden" id="econ-capita"><canvas id="chart-capita" data-chart="capita"></canvas>' + sourceLine("World Bank WDI") + '</div></section>' +
    '<section class="panel"><h2>What the economy is made of</h2>' +
    '<canvas id="chart-sectors" data-chart="sectors"></canvas>' +
    '<p class="panel-sub">Services are nearly half of GDP; industry (including manufacturing and mining) ' +
    'is 39.3%; agriculture is 12.6%.</p>' + sourceLine("Destatis / World Bank, 2024") + '</section>' +
    '<section class="panel"><h2>Trade</h2>' + statTable([
      ["Exports", "$264.7 billion", "2024", "BPS"],
      ["Imports", "$233.7 billion", "2024", "BPS"],
      ["Trade surplus", "$31.0 billion", "2024", "BPS"],
      ["Trade as % of GDP", "42.6%", "2024", "World Bank WDI"],
      ["Foreign direct investment", "$24.2 billion", "2024", "World Bank WDI"],
      ["Current account", "−0.6% of GDP", "2024", "IMF"],
      ["Government debt", "40.8% of GDP", "2025", "World Bank WDI"],
      ["Top exports", "Coal, palm oil, iron & steel, nickel, rubber", "2024", "BPS"],
      ["Top partners", "China, United States, Japan, India, Singapore", "2024", "BPS"],
    ]) + '</section>';
}

function viewLabour() {
  const l = NUSA.labour;
  return '<section class="hero"><h1>Labour</h1>' +
    '<p class="lede">143.1 million people in the labour force (2024). Two in three working-age ' +
    'adults are in work or looking for it.</p></section>' +
    '<section class="panel"><h2>Unemployment, 2020–2024</h2>' +
    '<p class="panel-sub">ILO modelled estimate, % of the labour force. The national BPS rate for ' +
    'August 2024 was 4.9% — the two measures use different methods.</p>' +
    '<canvas id="chart-unemp" data-chart="unemp"></canvas>' + sourceLine("World Bank / ILO") + '</section>' +
    '<section class="panel"><h2>Where people work</h2>' +
    '<canvas id="chart-empsector" data-chart="empsector"></canvas>' +
    sourceLine("ILO, 2023") + '</section>' +
    '<section class="panel"><h2>Key figures</h2>' + statTable([
      ["Labour force", "143.1 million", "2024", "World Bank WDI"],
      ["Labour force participation", "67.0%", "2024", "World Bank WDI"],
      ["Female participation", "53.6%", "2024", "World Bank WDI"],
      ["Male participation", "82.3%", "2024", "World Bank WDI"],
      ["Unemployment (ILO)", "3.3%", "2024", "World Bank / ILO"],
      ["Unemployment (BPS national)", "4.9%", "Aug 2024", "BPS"],
      ["Youth unemployment (15–24)", "13.1%", "2024", "World Bank WDI"],
      ["Informal employment", "≈59% of workers", "2024", "BPS"],
    ]) + '</section>';
}

function viewPrices() {
  const pr = NUSA.prices;
  return '<section class="hero"><h1>Prices &amp; money</h1>' +
    '<p class="lede">Inflation was 2.2% in 2024 — inside Bank Indonesia&rsquo;s 1.5–3.5% target ' +
    'range for the second year running.</p></section>' +
    '<section class="panel"><h2>Inflation (CPI), 2020–2024</h2>' +
    '<canvas id="chart-infl" data-chart="infl"></canvas>' + sourceLine("World Bank WDI") + '</section>' +
    '<section class="panel"><h2>Key figures</h2>' + statTable([
      ["Consumer price inflation", "2.2%", "2024", "World Bank WDI"],
      ["Inflation target (Bank Indonesia)", pr.inflationTarget, "2024", "Bank Indonesia"],
      ["Policy rate (BI Rate)", "6.00%", "2024", "Bank Indonesia"],
      ["Exchange rate", "15,855 IDR per US$ (average)", "2024", "World Bank WDI"],
      ["GDP deflator", "0.9%", "2024", "World Bank WDI"],
      ["Inflation in 2022 (peak)", "4.2%", "2022", "World Bank WDI"],
    ]) + '</section>' +
    '<section class="panel"><h2>Why it matters</h2><p>Food and administered prices drive most of Indonesia&rsquo;s ' +
    'inflation. When rice prices jump, the poorest households feel it first — which is why Bank Indonesia ' +
    'and the government watch food inflation separately from the headline rate.</p></section>';
}

function viewPeople() {
  const p = NUSA.people;
  return '<section class="hero"><h1>Health &amp; education</h1>' +
    '<p class="lede">Life expectancy is 71.3 years (World Bank) — BPS records 74.2. ' +
    'The Human Development Index reached 75.02 on BPS&rsquo;s scale in 2024.</p></section>' +
    '<section class="panel"><h2>Health</h2>' + statTable([
      ["Life expectancy at birth", "71.3 years", "2024", "World Bank WDI"],
      ["Life expectancy (BPS)", "74.2 years", "2024", "BPS"],
      ["Infant mortality", "15.2 per 1,000 live births", "2024", "World Bank WDI"],
      ["Under-5 mortality", "17.7 per 1,000", "2024", "World Bank WDI"],
      ["Health spending", "2.7% of GDP", "2023", "World Bank WDI"],
      ["Physicians", "0.5 per 1,000 people", "2023", "World Bank WDI"],
      ["Hospital beds", "1.4 per 1,000 people", "2023", "World Bank WDI"],
    ]) + '</section>' +
    '<section class="panel"><h2>Education</h2>' + statTable([
      ["Human Development Index (BPS)", "75.02", "2024", "BPS"],
      ["Human Development Index (UNDP)", "0.728", "2023", "UNDP"],
      ["Adult literacy", "96.0%", "2020", "World Bank WDI"],
      ["Mean years of schooling", "8.85 years", "2024", "BPS"],
      ["Expected years of schooling", "13.21 years", "2024", "BPS"],
      ["Primary enrolment", "100.0% (gross)", "2024", "World Bank WDI"],
      ["Secondary enrolment", "98.8% (gross)", "2024", "World Bank WDI"],
      ["Tertiary enrolment", "44.9% (gross)", "2023", "World Bank WDI"],
      ["Education spending", "1.3% of GDP", "2023", "World Bank WDI"],
    ]) + '</section>';
}

function viewRegions() {
  return '<section class="hero"><h1>Regions</h1>' +
    '<p class="lede">Java holds more than half of all Indonesians. Search for a province, ' +
    'or click a column heading to sort the table.</p></section>' +
    '<section class="panel"><label class="search-label" for="province-search">Search provinces</label>' +
    '<input id="province-search" type="search" placeholder="Type a province name, e.g. Java…" autocomplete="off">' +
    sortableTable("tbl-regions", ["Province", "Capital", "Population (millions)", "Density (per km²)"],
      provinceRows(NUSA.provinces)) +
    sourceLine("BPS — Statistics Indonesia, mid-2024 estimates") +
    '<p class="panel-sub">Jakarta is by far the densest province at 15,976 people per km²; ' +
    'East Kalimantan, home of the new capital Nusantara, has just 31.</p></section>';
}

function viewAbout() {
  const src = NUSA.sources.map(function (s) {
    return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.what) + '</td><td>' + esc(s.year) + '</td></tr>';
  }).join("");
  return '<section class="hero"><h1>About NusaStat</h1>' +
    '<p class="lede">NusaStat is an independent demonstration site that gathers Indonesia&rsquo;s ' +
    'official statistics in one readable place. It is not affiliated with BPS — Statistics Indonesia, ' +
    'the World Bank, or any government body.</p></section>' +
    '<section class="panel"><h2>How to read the figures</h2>' +
    '<p>Every figure shows its source and year. Where two official sources publish different values ' +
    'for the same thing — for example the unemployment rate, 3.3% on the ILO modelled estimate and ' +
    '4.9% on BPS&rsquo;s national survey — both are shown and the difference is explained. ' +
    'All figures are the latest published vintage as of November 2026.</p></section>' +
    '<section class="panel"><h2>Sources</h2>' +
    '<table class="data-table"><thead><tr><th>Source</th><th>Used for</th><th>Year</th></tr></thead><tbody>' + src + '</tbody></table></section>' +
    '<section class="panel"><h2>Methods</h2><p>Charts are drawn in the browser from the data ' +
    'on this site — nothing is fetched from another server. Population and GDP series use World Bank ' +
    'World Development Indicators; provincial populations are BPS mid-year estimates.</p></section>';
}

// --- router ----------------------------------------------------------------

const ROUTES = {
  "/": { title: "Overview", render: viewOverview },
  "/population": { title: "Population", render: viewPopulation },
  "/economy": { title: "Economy", render: viewEconomy },
  "/labour": { title: "Labour", render: viewLabour },
  "/prices": { title: "Prices & money", render: viewPrices },
  "/people": { title: "Health & education", render: viewPeople },
  "/regions": { title: "Regions", render: viewRegions },
  "/about": { title: "About & sources", render: viewAbout },
};

function currentRoute() {
  const h = location.hash.replace(/^#/, "") || "/";
  return ROUTES[h] ? h : "/";
}

function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  document.getElementById("app").innerHTML = route.render();
  document.querySelectorAll("#main-nav a").forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path);
  });
  document.title = "NusaStat — " + route.title + " · Indonesia in numbers";
  drawCharts();
  bindControls();
}

function drawCharts() {
  const y = NUSA_YEARS.map(String);
  const byId = function (id) { return document.getElementById(id); };
  let c;
  if ((c = byId("chart-gdp")) || (c = byId("chart-gdp2"))) {
    drawBarChart(c, y, NUSA.series.gdpUsdBn, { format: function (v) { return "$" + Math.round(v) + "bn"; } });
  }
  if ((c = byId("chart-pop")) || (c = byId("chart-pop2"))) {
    drawLineChart(c, y, NUSA.series.populationM, { format: function (v) { return v.toFixed(1) + "m"; } });
  }
  if ((c = byId("chart-growth"))) {
    drawBarChart(c, y, NUSA.series.gdpGrowth, { format: function (v) { return v.toFixed(1) + "%"; }, color: "#b45309" });
  }
  if ((c = byId("chart-capita"))) {
    drawLineChart(c, y, NUSA.series.gdpPerCapitaUsd, { format: function (v) { return "$" + Math.round(v); }, color: "#0e7490" });
  }
  if ((c = byId("chart-age"))) {
    drawBarChart(c, ["0–14", "15–64", "65+"], [24.6, 68.1, 7.3], { format: function (v) { return v.toFixed(1) + "%"; }, color: "#6d28d9" });
  }
  if ((c = byId("chart-sectors"))) {
    drawDonut(c, NUSA.sectors, {});
  }
  if ((c = byId("chart-unemp"))) {
    drawLineChart(c, y, NUSA.series.unemploymentPct, { format: function (v) { return v.toFixed(1) + "%"; }, color: "#c2410c" });
  }
  if ((c = byId("chart-empsector"))) {
    drawDonut(c, NUSA.labour.employmentBySector, { colors: ["#166534", "#b45309", "#0e7490"] });
  }
  if ((c = byId("chart-infl"))) {
    drawBarChart(c, y, NUSA.series.inflationPct, { format: function (v) { return v.toFixed(1) + "%"; }, color: "#166534" });
  }
}

function bindControls() {
  // Tabs: show the matching body, hide the others.
  document.querySelectorAll(".tabs").forEach(function (tabs) {
    tabs.querySelectorAll(".tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabs.querySelectorAll(".tab").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        const group = tabs.getAttribute("data-tabs");
        document.querySelectorAll(".tab-body").forEach(function (body) {
          body.classList.toggle("hidden", body.id !== group + "-" + btn.getAttribute("data-tab"));
        });
        drawCharts();
      });
    });
  });
  // Sortable tables: click a heading to sort that column.
  document.querySelectorAll("table.sortable").forEach(function (table) {
    let dir = 1;
    table.querySelectorAll("th").forEach(function (th, col) {
      th.addEventListener("click", function () {
        const tbody = table.querySelector("tbody");
        const rows = Array.prototype.slice.call(tbody.querySelectorAll("tr"));
        rows.sort(function (a, b) {
          const av = a.cells[col].getAttribute("data-sort") || a.cells[col].textContent;
          const bv = b.cells[col].getAttribute("data-sort") || b.cells[col].textContent;
          const an = parseFloat(av), bn = parseFloat(bv);
          if (!isNaN(an) && !isNaN(bn)) return (an - bn) * dir;
          return av.localeCompare(bv) * dir;
        });
        dir = -dir;
        rows.forEach(function (r) { tbody.appendChild(r); });
      });
    });
  });
  // Province search on the Regions page.
  const search = document.getElementById("province-search");
  if (search) {
    search.addEventListener("input", function () {
      const q = search.value.trim().toLowerCase();
      document.querySelectorAll("#tbl-regions tbody tr").forEach(function (tr) {
        tr.style.display = tr.textContent.toLowerCase().indexOf(q) === -1 ? "none" : "";
      });
    });
  }
}

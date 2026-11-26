// NusaStat — Indonesia in numbers.
// Every figure below is a published statistic, with its source and year.
// Sources: World Bank World Development Indicators (WDI) 2024 vintage,
// BPS — Statistics Indonesia, IMF World Economic Outlook, UNDP Human
// Development Report, Bank Indonesia. Figures are shown exactly as
// published; where two official sources differ, the figure used is the
// one from the source named on the page, and the other is noted.

const NUSA_YEARS = [2020, 2021, 2022, 2023, 2024];

const NUSA = {
  country: "Indonesia",
  capital: "Jakarta",
  currency: "Rupiah (IDR)",
  language: "Indonesian",
  landAreaKm2: 1904569,
  updated: "November 2026",

  // Headline indicators, latest year published (2024 unless noted).
  headline: [
    { key: "population", label: "Population", value: "283.5m", sub: "4th largest in the world", year: 2024, source: "World Bank WDI" },
    { key: "gdp", label: "GDP", value: "$1.40tr", sub: "16th largest economy", year: 2024, source: "World Bank WDI" },
    { key: "gdpGrowth", label: "GDP growth", value: "5.0%", sub: "5th straight year near 5%", year: 2024, source: "World Bank WDI" },
    { key: "gdpPerCapita", label: "GDP per capita", value: "$4,925", sub: "$16,472 in PPP terms", year: 2024, source: "World Bank WDI" },
    { key: "inflation", label: "Inflation (CPI)", value: "2.2%", sub: "inside Bank Indonesia's 1.5–3.5% target", year: 2024, source: "World Bank WDI" },
    { key: "unemployment", label: "Unemployment", value: "3.3%", sub: "ILO modelled estimate; BPS national rate 4.9%", year: 2024, source: "World Bank / ILO" },
    { key: "poverty", label: "Poverty (national line)", value: "8.6%", sub: "BPS, September 2024", year: 2024, source: "BPS" },
    { key: "lifeExpectancy", label: "Life expectancy", value: "71.3 yrs", sub: "BPS records 74.2 years (2024)", year: 2024, source: "World Bank WDI" },
  ],

  // Annual series, 2020–2024. Sources: World Bank WDI.
  series: {
    gdpUsdBn: [1059, 1187, 1319, 1371, 1406],
    gdpGrowth: [-2.1, 3.7, 5.3, 5.0, 5.0],
    gdpPerCapitaUsd: [3872, 4293, 4726, 4860, 4925],
    populationM: [273.5, 276.4, 279.1, 282.1, 283.5],
    inflationPct: [2.0, 1.6, 4.2, 3.7, 2.2],
    unemploymentPct: [7.1, 6.5, 5.9, 5.3, 3.3],
  },

  // GDP by sector, % of GDP, 2024. Source: Destatis / World Bank.
  sectors: [
    { name: "Services", share: 48.1, note: "trade, transport, finance, government" },
    { name: "Industry", share: 39.3, note: "manufacturing, mining, construction, utilities" },
    { name: "Agriculture, forestry & fishing", share: 12.6, note: "palm oil, rice, rubber, fisheries" },
  ],

  // Population detail, 2024 unless noted. Source: World Bank WDI / BPS.
  population: {
    totalM: 283.5,
    growthPct: 0.8,
    densityPerKm2: 149,
    urbanPct: 58.8,
    age014Pct: 24.6,
    age1564Pct: 68.1,
    age65Pct: 7.3,
    fertility: 2.1,
    femalePct: 49.8,
    medianAge: 30.1,
  },

  // Labour, 2024 unless noted. Sources: World Bank / ILO / BPS.
  labour: {
    labourForceM: 143.1,
    participationPct: 67.0,
    femaleParticipationPct: 53.6,
    maleParticipationPct: 82.3,
    unemploymentPct: 3.3,
    youthUnemploymentPct: 13.1,
    informalSharePct: 59.2,
    // Employment by sector, % of employment, 2023. Source: ILO.
    employmentBySector: [
      { name: "Services", share: 49.5 },
      { name: "Agriculture", share: 28.5 },
      { name: "Industry", share: 22.0 },
    ],
  },

  // Prices and money, 2024. Sources: World Bank WDI / Bank Indonesia.
  prices: {
    inflationPct: 2.2,
    inflationTarget: "1.5–3.5%",
    exchangeRateIdrPerUsd: 15855,
    policyRatePct: 6.0,
    gdpDeflatorPct: 0.9,
  },

  // Health and education. Sources: World Bank WDI / BPS / UNDP.
  people: {
    lifeExpectancyYrs: 71.3,
    lifeExpectancyBPSYrs: 74.2,
    infantMortalityPer1000: 15.2,
    under5MortalityPer1000: 17.7,
    healthSpendingPctGdp: 2.7,
    physiciansPer1000: 0.5,
    hospitalBedsPer1000: 1.4,
    hdiBPS: 75.02,
    hdiUndp: 0.728,
    literacyPct: 96.0,
    meanYearsSchooling: 8.85,
    expectedYearsSchooling: 13.21,
    primaryEnrollmentPct: 100.0,
    secondaryEnrollmentPct: 98.8,
    tertiaryEnrollmentPct: 44.9,
    educationSpendingPctGdp: 1.3,
  },

  // Trade and external sector, 2024. Sources: BPS / World Bank / UNCTAD.
  trade: {
    exportsUsdBn: 264.7,
    importsUsdBn: 233.7,
    surplusUsdBn: 31.0,
    tradePctGdp: 42.6,
    exportsPctGdp: 22.2,
    importsPctGdp: 20.4,
    fdiUsdBn: 24.2,
    currentAccountPctGdp: -0.6,
    govDebtPctGdp: 40.8,
    topExports: ["Coal", "Palm oil", "Iron & steel", "Nickel products", "Natural rubber"],
    topPartners: ["China", "United States", "Japan", "India", "Singapore"],
  },

  // Digital life, 2024. Source: World Bank WDI.
  digital: {
    internetUsersPct: 72.8,
    mobileSubsPer100: 122.5,
    electricityAccessPct: 99.4,
    cleanWaterAccessPct: 30.5,
  },

  // Largest provinces, mid-2024 population estimate, millions.
  // Source: BPS — Statistics Indonesia.
  provinces: [
    { name: "West Java", popM: 50.3, capital: "Bandung", density: 1427 },
    { name: "East Java", popM: 41.8, capital: "Surabaya", density: 874 },
    { name: "Central Java", popM: 37.9, capital: "Semarang", density: 1162 },
    { name: "North Sumatra", popM: 15.6, capital: "Medan", density: 214 },
    { name: "Banten", popM: 12.4, capital: "Serang", density: 1287 },
    { name: "Jakarta", popM: 10.6, capital: "Jakarta", density: 15976 },
    { name: "South Sulawesi", popM: 9.4, capital: "Makassar", density: 202 },
    { name: "Lampung", popM: 9.3, capital: "Bandar Lampung", density: 268 },
    { name: "South Sumatra", popM: 9.0, capital: "Palembang", density: 98 },
    { name: "Riau", popM: 6.9, capital: "Pekanbaru", density: 79 },
    { name: "West Sumatra", popM: 5.8, capital: "Padang", density: 138 },
    { name: "East Kalimantan", popM: 4.0, capital: "Samarinda", density: 31 },
  ],

  // Key facts for the About page.
  sources: [
    { name: "World Bank — World Development Indicators", what: "Population, GDP, inflation, unemployment, trade, health, education", year: "2024 vintage" },
    { name: "BPS — Statistics Indonesia", what: "National poverty line, HDI, provincial population, exports & imports", year: "2024" },
    { name: "IMF — World Economic Outlook", what: "GDP (PPP), government debt, current account", year: "2024–2025" },
    { name: "UNDP — Human Development Report", what: "Human Development Index (international scale)", year: "2023" },
    { name: "Bank Indonesia", what: "Inflation target, policy rate, exchange rate", year: "2024" },
    { name: "Destatis — Federal Statistical Office of Germany", what: "Cross-check of GDP, sector shares, demographic indicators", year: "2024" },
  ],
};

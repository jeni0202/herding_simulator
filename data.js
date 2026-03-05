/**
 * HerdingIQ Data Engine
 * Simulates realistic financial market data for herding behavior analysis.
 * Models: 50 tickers across 8 sectors, 252 trading days of history.
 */

// ====================================================
// CONSTANTS & CONFIGURATION
// ====================================================

const SECTORS = ['Technology', 'Financials', 'Healthcare', 'Energy', 'Consumer', 'Industrials', 'Materials', 'Utilities'];

const SECTOR_COLORS = {
  'Technology':   '#3b82f6',
  'Financials':   '#8b5cf6',
  'Healthcare':   '#10b981',
  'Energy':       '#f59e0b',
  'Consumer':     '#ec4899',
  'Industrials':  '#14b8a6',
  'Materials':    '#f97316',
  'Utilities':    '#6366f1',
};

const TICKERS = [
  // Technology (10)
  { sym: 'NVDA', name: 'NVIDIA Corp',       sector: 'Technology',   beta: 1.85, vol: 0.038 },
  { sym: 'MSFT', name: 'Microsoft Corp',    sector: 'Technology',   beta: 1.20, vol: 0.022 },
  { sym: 'AAPL', name: 'Apple Inc',         sector: 'Technology',   beta: 1.15, vol: 0.020 },
  { sym: 'META', name: 'Meta Platforms',    sector: 'Technology',   beta: 1.45, vol: 0.032 },
  { sym: 'GOOGL',name: 'Alphabet Inc',      sector: 'Technology',   beta: 1.10, vol: 0.021 },
  { sym: 'AMD',  name: 'AMD',               sector: 'Technology',   beta: 2.10, vol: 0.048 },
  { sym: 'AVGO', name: 'Broadcom Inc',      sector: 'Technology',   beta: 1.30, vol: 0.025 },
  { sym: 'CRM',  name: 'Salesforce',        sector: 'Technology',   beta: 1.25, vol: 0.028 },
  { sym: 'INTC', name: 'Intel Corp',        sector: 'Technology',   beta: 0.95, vol: 0.026 },
  { sym: 'TSM',  name: 'TSMC',              sector: 'Technology',   beta: 1.05, vol: 0.023 },
  // Financials (7)
  { sym: 'JPM',  name: 'JPMorgan Chase',    sector: 'Financials',   beta: 1.10, vol: 0.020 },
  { sym: 'BAC',  name: 'Bank of America',   sector: 'Financials',   beta: 1.35, vol: 0.024 },
  { sym: 'GS',   name: 'Goldman Sachs',     sector: 'Financials',   beta: 1.40, vol: 0.026 },
  { sym: 'MS',   name: 'Morgan Stanley',    sector: 'Financials',   beta: 1.30, vol: 0.024 },
  { sym: 'BLK',  name: 'BlackRock',         sector: 'Financials',   beta: 1.20, vol: 0.022 },
  { sym: 'V',    name: 'Visa Inc',          sector: 'Financials',   beta: 0.95, vol: 0.018 },
  { sym: 'AXP',  name: 'AmEx',             sector: 'Financials',   beta: 1.05, vol: 0.021 },
  // Healthcare (7)
  { sym: 'LLY',  name: 'Eli Lilly',         sector: 'Healthcare',   beta: 0.55, vol: 0.022 },
  { sym: 'UNH',  name: 'UnitedHealth',      sector: 'Healthcare',   beta: 0.75, vol: 0.018 },
  { sym: 'JNJ',  name: 'Johnson & Johnson', sector: 'Healthcare',   beta: 0.60, vol: 0.014 },
  { sym: 'ABBV', name: 'AbbVie',            sector: 'Healthcare',   beta: 0.65, vol: 0.019 },
  { sym: 'MRK',  name: 'Merck',             sector: 'Healthcare',   beta: 0.55, vol: 0.017 },
  { sym: 'TMO',  name: 'Thermo Fisher',     sector: 'Healthcare',   beta: 0.80, vol: 0.020 },
  { sym: 'DHR',  name: 'Danaher',           sector: 'Healthcare',   beta: 0.85, vol: 0.021 },
  // Energy (5)
  { sym: 'XOM',  name: 'ExxonMobil',        sector: 'Energy',       beta: 0.90, vol: 0.022 },
  { sym: 'CVX',  name: 'Chevron',           sector: 'Energy',       beta: 0.85, vol: 0.021 },
  { sym: 'COP',  name: 'ConocoPhillips',    sector: 'Energy',       beta: 1.05, vol: 0.026 },
  { sym: 'SLB',  name: 'SLB',              sector: 'Energy',       beta: 1.20, vol: 0.030 },
  { sym: 'EOG',  name: 'EOG Resources',     sector: 'Energy',       beta: 1.10, vol: 0.028 },
  // Consumer (6)
  { sym: 'AMZN', name: 'Amazon',            sector: 'Consumer',     beta: 1.25, vol: 0.028 },
  { sym: 'TSLA', name: 'Tesla',             sector: 'Consumer',     beta: 2.20, vol: 0.055 },
  { sym: 'HD',   name: 'Home Depot',        sector: 'Consumer',     beta: 1.00, vol: 0.019 },
  { sym: 'MCD',  name: "McDonald's",        sector: 'Consumer',     beta: 0.75, vol: 0.015 },
  { sym: 'NKE',  name: 'Nike',              sector: 'Consumer',     beta: 1.10, vol: 0.023 },
  { sym: 'SBUX', name: 'Starbucks',         sector: 'Consumer',     beta: 0.95, vol: 0.022 },
  // Industrials (6)
  { sym: 'CAT',  name: 'Caterpillar',       sector: 'Industrials',  beta: 1.15, vol: 0.024 },
  { sym: 'RTX',  name: 'RTX Corp',          sector: 'Industrials',  beta: 0.90, vol: 0.020 },
  { sym: 'HON',  name: 'Honeywell',         sector: 'Industrials',  beta: 1.00, vol: 0.018 },
  { sym: 'UPS',  name: 'UPS',              sector: 'Industrials',  beta: 0.85, vol: 0.019 },
  { sym: 'GE',   name: 'GE Aerospace',      sector: 'Industrials',  beta: 1.20, vol: 0.026 },
  { sym: 'DE',   name: 'Deere & Co',        sector: 'Industrials',  beta: 1.05, vol: 0.023 },
  // Materials (5)
  { sym: 'LIN',  name: 'Linde',             sector: 'Materials',    beta: 0.80, vol: 0.016 },
  { sym: 'APD',  name: 'Air Products',      sector: 'Materials',    beta: 0.85, vol: 0.018 },
  { sym: 'NEM',  name: 'Newmont',           sector: 'Materials',    beta: 0.55, vol: 0.028 },
  { sym: 'FCX',  name: 'Freeport-Mc',       sector: 'Materials',    beta: 1.40, vol: 0.038 },
  { sym: 'ALB',  name: 'Albemarle',         sector: 'Materials',    beta: 1.55, vol: 0.042 },
  // Utilities (4)
  { sym: 'NEE',  name: 'NextEra Energy',    sector: 'Utilities',    beta: 0.50, vol: 0.016 },
  { sym: 'DUK',  name: 'Duke Energy',       sector: 'Utilities',    beta: 0.45, vol: 0.013 },
  { sym: 'SO',   name: 'Southern Co',       sector: 'Utilities',    beta: 0.40, vol: 0.012 },
  { sym: 'D',    name: 'Dominion Energy',   sector: 'Utilities',    beta: 0.45, vol: 0.014 },
];

// ====================================================
// SEEDED RANDOM NUMBER GENERATOR
// ====================================================

class SeededRandom {
  constructor(seed) { this.seed = seed % 2147483647; if (this.seed <= 0) this.seed += 2147483646; }
  next() {
    this.seed = (this.seed * 16807) % 2147483647;
    return (this.seed - 1) / 2147483646;
  }
  randn() {
    // Box-Muller transform
    let u = 0, v = 0;
    while (u === 0) u = this.next();
    while (v === 0) v = this.next();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }
}

// ====================================================
// MARKET DATA GENERATION
// ====================================================

function generateTradingDates(n = 252) {
  const dates = [];
  let d = new Date('2025-01-02');
  while (dates.length < n) {
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) {
      dates.push(new Date(d));
    }
    d.setDate(d.getDate() + 1);
  }
  return dates.map(d => d.toISOString().slice(0, 10));
}

function generateMarketData(seed = 42) {
  const rng = new SeededRandom(seed);
  const dates = generateTradingDates(252);
  const N = dates.length;

  // Market factor returns (regime-switching)
  const mktReturns = [];
  let mktVol = 0.011;
  let momentum = 0;
  for (let i = 0; i < N; i++) {
    // Occasional volatility spikes (herding events)
    if (rng.next() < 0.04) mktVol = 0.025 + rng.next() * 0.02;
    else mktVol = 0.008 + rng.next() * 0.006;
    const drift = 0.0003 + momentum * 0.1;
    const r = drift + mktVol * rng.randn();
    mktReturns.push(r);
    momentum = 0.7 * momentum + 0.3 * r;
  }

  // Per-ticker returns: ri = beta * mkt + alpha + idiosyncratic
  const tickerData = {};
  for (const t of TICKERS) {
    const returns = [];
    let price = 100 + rng.next() * 400;
    const prices = [price];
    const alpha = (rng.next() - 0.48) * 0.0004;

    for (let i = 0; i < N; i++) {
      const idio = t.vol * rng.randn() * 0.45;
      const r = t.beta * mktReturns[i] + alpha + idio;
      returns.push(r);
      price = price * (1 + r);
      prices.push(price);
    }
    tickerData[t.sym] = { returns, prices: prices.slice(0, N), dates };
  }

  return { dates, mktReturns, tickerData };
}

// ====================================================
// HERDING METRICS: CSAD & CSSD (Chang, Cheng, Khorana 2000)
// ====================================================

function computeCSAD(crossReturns, mktReturn) {
  const n = crossReturns.length;
  if (n === 0) return 0;
  return crossReturns.reduce((sum, r) => sum + Math.abs(r - mktReturn), 0) / n;
}

function computeCSSD(crossReturns, mktReturn) {
  const n = crossReturns.length;
  if (n < 2) return 0;
  return Math.sqrt(crossReturns.reduce((sum, r) => sum + Math.pow(r - mktReturn, 2), 0) / (n - 1));
}

function computeHerdingTimeSeries(marketData) {
  const { dates, mktReturns, tickerData } = marketData;
  const syms = Object.keys(tickerData);
  const N = dates.length;

  const csad = [], cssd = [], herdingIndex = [];

  // Regression buffers for CSAD vs |Rm| and Rm^2
  const windowCSAD = [];

  for (let i = 0; i < N; i++) {
    const cross = syms.map(s => tickerData[s].returns[i]);
    const mkt = mktReturns[i];

    const c = computeCSAD(cross, mkt);
    const s = computeCSSD(cross, mkt);
    csad.push(c);
    cssd.push(s);

    // Track last 20-day window for regression
    windowCSAD.push({ csad: c, mkt });
    if (windowCSAD.length > 20) windowCSAD.shift();

    // Herding index: when CSAD < expected (linear in |Rm|), herding present
    // CCK (2000): CSAD_t = α + γ1|Rm,t| + γ2*Rm,t² + ε
    // γ2 < 0 => herding. We compute rolling estimate.
    let hi = 50;
    if (windowCSAD.length >= 10) {
      const absM = windowCSAD.map(w => Math.abs(w.mkt));
      const sqM  = windowCSAD.map(w => w.mkt * w.mkt);
      const y    = windowCSAD.map(w => w.csad);
      // Simple OLS for γ2
      const meanAbsM = absM.reduce((a,b) => a+b, 0) / absM.length;
      const meanSqM  = sqM.reduce((a,b) => a+b, 0)  / sqM.length;
      const meanY    = y.reduce((a,b) => a+b, 0)    / y.length;
      let cov = 0, varSqM = 0;
      for (let j = 0; j < windowCSAD.length; j++) {
        cov   += (sqM[j] - meanSqM) * (y[j] - meanY);
        varSqM+= (sqM[j] - meanSqM) ** 2;
      }
      const gamma2 = varSqM !== 0 ? cov / varSqM : 0;
      // gamma2 < 0 => herding. Normalize to 0-100 index.
      hi = Math.max(0, Math.min(100, 50 + gamma2 * -15000));
    }
    herdingIndex.push(Math.round(hi));
  }
  return { csad, cssd, herdingIndex };
}

// ====================================================
// INSTITUTIONAL FLOWS SIMULATION
// ====================================================

function generateInstitutionalFlows(marketData) {
  const rng = new SeededRandom(137);
  const { dates, mktReturns } = marketData;
  const N = dates.length;

  const sectorFlows = {};
  for (const sec of SECTORS) sectorFlows[sec] = [];

  for (let i = 0; i < N; i++) {
    for (const sec of SECTORS) {
      const trend = rng.next() - 0.48;
      const mktEffect = mktReturns[i] * (8 + rng.next() * 6);
      const noise = (rng.next() - 0.5) * 0.8;
      sectorFlows[sec].push(trend * 0.3 + mktEffect + noise);
    }
  }

  // Ticker-level flows (last N days for top movers)
  const tickerFlows = {};
  for (const t of TICKERS) {
    const flows = [];
    for (let i = 0; i < N; i++) {
      const secFlow = sectorFlows[t.sector][i];
      const idio = (rng.next() - 0.5) * 0.5;
      flows.push(secFlow * 0.7 + idio);
    }
    tickerFlows[t.sym] = flows;
  }

  return { sectorFlows, tickerFlows, dates };
}

// ====================================================
// MOMENTUM CASCADE DETECTION
// ====================================================

function detectMomentumCascades(marketData, flowData) {
  const rng = new SeededRandom(99);
  const { dates, mktReturns } = marketData;
  const N = dates.length;
  const cascades = [];

  for (let i = 5; i < N; i++) {
    // Cascade: 3+ consecutive days of mkt move > 1% in same direction
    if (Math.abs(mktReturns[i]) > 0.01) {
      let length = 1;
      const dir = Math.sign(mktReturns[i]);
      for (let j = i - 1; j >= Math.max(0, i - 6) && length < 7; j--) {
        if (Math.sign(mktReturns[j]) === dir && Math.abs(mktReturns[j]) > 0.005) length++;
        else break;
      }
      if (length >= 3) {
        // Determine which sectors were leading / lagging
        const sectorOrder = SECTORS.map(s => ({
          sector: s,
          flow: flowData.sectorFlows[s][i],
          lag: Math.round(rng.next() * 2),
        })).sort((a, b) => Math.abs(b.flow) - Math.abs(a.flow));

        cascades.push({
          date: dates[i],
          direction: dir > 0 ? 'UP' : 'DOWN',
          strength: Math.min(10, Math.round(length * Math.abs(mktReturns[i]) * 300)),
          duration: length,
          mktReturn: mktReturns[i],
          leaderSectors: sectorOrder.slice(0, 3).map(s => s.sector),
          chain: sectorOrder.slice(0, 5).map((s, idx) => ({
            sector: s.sector,
            lag: idx,
            flow: s.flow,
          })),
        });
      }
    }
  }
  return cascades;
}

// ====================================================
// CROWDING SCORES
// ====================================================

function computeCrowdingScores(marketData, flowData) {
  const rng = new SeededRandom(2025);
  const { tickerData } = marketData;
  const scores = [];

  for (const t of TICKERS) {
    const returns = tickerData[t.sym].returns;
    const flows   = flowData.tickerFlows[t.sym];
    const N = returns.length;

    // Momentum component (last 60 days)
    const r60 = returns.slice(N - 60).reduce((a, b) => a + b, 0);
    // Flow component (last 20 days)
    const f20 = flows.slice(N - 20).reduce((a, b) => a + b, 0) / 20;
    // Volatility component
    const v20 = returns.slice(N - 20);
    const meanV = v20.reduce((a, b) => a + b, 0) / v20.length;
    const stdV = Math.sqrt(v20.reduce((sum, r) => sum + (r - meanV) ** 2, 0) / 20);

    // Simulated short interest (0–1)
    const shortInt = rng.next() * 0.4;
    // Simulated analyst consensus (0–1, higher = more crowded buy)
    const consensus = 0.5 + rng.next() * 0.5;

    // Composite crowding score 0–100
    const raw =
      Math.min(1, Math.max(-1, r60 * 8)) * 0.30 +
      Math.min(1, Math.max(-1, f20 * 5)) * 0.25 +
      shortInt * 0.20 +
      consensus * 0.15 +
      (t.beta - 1) * 0.10;

    const score = Math.round(Math.max(0, Math.min(100, (raw + 1) * 50)));

    scores.push({
      sym: t.sym,
      name: t.name,
      sector: t.sector,
      score,
      momentum60d: +(r60 * 100).toFixed(2),
      flowStrength: f20,
      shortInterest: +(shortInt * 100).toFixed(1),
      beta: t.beta,
      vol20d: +(stdV * Math.sqrt(252) * 100).toFixed(1),
      risk: score > 75 ? 'EXTREME' : score > 55 ? 'HIGH' : score > 35 ? 'MODERATE' : 'LOW',
    });
  }

  return scores.sort((a, b) => b.score - a.score);
}

// ====================================================
// CONTRARIAN OPPORTUNITIES
// ====================================================

function getContrarianOpportunities(crowdingScores, marketData) {
  const { tickerData } = marketData;

  return crowdingScores
    .filter(t => t.score < 30)
    .map(t => {
      const returns = tickerData[t.sym].returns;
      const N = returns.length;
      const r20 = returns.slice(N - 20).reduce((a, b) => a + b, 0);
      const r60 = returns.slice(N - 60).reduce((a, b) => a + b, 0);

      // Mean-reversion probability (heuristic)
      const mRevScore = Math.max(0, Math.min(100,
        50 - t.score * 0.5 + (r60 < 0 ? Math.abs(r60) * 200 : 0) - t.beta * 5
      ));

      const signals = [];
      if (t.score < 20) signals.push('Low Crowding');
      if (r20 < -0.02) signals.push('Oversold 20D');
      if (r60 < -0.05) signals.push('Oversold 60D');
      if (t.shortInterest > 15) signals.push('High Short Interest');
      if (t.beta < 1.0) signals.push('Defensive');
      if (mRevScore > 60) signals.push('Mean-Reversion Candidate');

      return {
        ...t,
        r20d: +(r20 * 100).toFixed(2),
        r60d: +(r60 * 100).toFixed(2),
        mRevScore: Math.round(mRevScore),
        signals,
      };
    })
    .sort((a, b) => b.mRevScore - a.mRevScore)
    .slice(0, 12);
}

// ====================================================
// GLOBAL STATE
// ====================================================

let MARKET_DATA = null;
let FLOW_DATA   = null;
let HERDING_TS  = null;
let CASCADE_DATA= null;
let CROWDING    = null;
let CONTRARIAN  = null;
let SEED        = 42;

function initializeData(seed = 42) {
  SEED = seed;
  MARKET_DATA = generateMarketData(seed);
  FLOW_DATA   = generateInstitutionalFlows(MARKET_DATA);
  HERDING_TS  = computeHerdingTimeSeries(MARKET_DATA);
  CASCADE_DATA= detectMomentumCascades(MARKET_DATA, FLOW_DATA);
  CROWDING    = computeCrowdingScores(MARKET_DATA, FLOW_DATA);
  CONTRARIAN  = getContrarianOpportunities(CROWDING, MARKET_DATA);
}

function getLatestHerdingIndex() {
  return HERDING_TS.herdingIndex[HERDING_TS.herdingIndex.length - 1];
}

function getHerdingRegime(score) {
  if (score >= 75) return { label: 'EXTREME HERDING', cls: 'extreme', color: '#ef4444' };
  if (score >= 55) return { label: 'HIGH HERDING',    cls: 'high',    color: '#f97316' };
  if (score >= 35) return { label: 'MODERATE',        cls: 'moderate',color: '#f59e0b' };
  return               { label: 'LOW HERDING',        cls: 'low',     color: '#10b981' };
}

function formatPct(v, decimals = 2) {
  return (v >= 0 ? '+' : '') + v.toFixed(decimals) + '%';
}

function formatNum(v, decimals = 4) {
  return v.toFixed(decimals);
}

// Initialize on load
initializeData(42);

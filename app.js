/**
 * HerdingIQ App Router
 * Client-side hash router with Chart.js global defaults.
 */

// ====================================================
// CHART.JS GLOBAL DEFAULTS (Dark Theme)
// ====================================================

Chart.defaults.color = '#8b9ec7';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 11;
Chart.defaults.plugins.legend.labels.boxWidth = 10;
Chart.defaults.plugins.legend.labels.padding = 14;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(11,22,40,0.95)';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.12)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 10;
Chart.defaults.plugins.tooltip.titleFont = { size: 11, weight: '600' };
Chart.defaults.plugins.tooltip.bodyFont = { size: 11 };

// ====================================================
// ROUTER
// ====================================================

const PAGES = {
    overview: renderOverviewPage,
    dispersion: renderDispersionPage,
    flows: renderFlowsPage,
    momentum: renderMomentumPage,
    crowded: renderCrowdedPage,
    contrarian: renderContrarianPage,
};

let currentPage = null;
let activeCharts = [];

function destroyActiveCharts() {
    activeCharts.forEach(c => { try { c.destroy(); } catch (e) { } });
    activeCharts = [];
}

function navigate(page) {
    if (!PAGES[page]) page = 'overview';

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
    const navEl = document.getElementById('nav-' + page);
    if (navEl) navEl.classList.add('active');

    destroyActiveCharts();
    currentPage = page;

    const area = document.getElementById('contentArea');
    area.innerHTML = '<div class="loading-screen"><div class="loading-spinner"></div></div>';

    setTimeout(() => {
        try {
            area.innerHTML = '';
            const wrapper = document.createElement('div');
            wrapper.className = 'page-enter';
            area.appendChild(wrapper);
            PAGES[page](wrapper);
            updateTopbar();
        } catch (err) {
            console.error('Page render error:', err);
            area.innerHTML = `<div class="loading-screen"><p style="color:#f87171">Error loading page: ${err.message}</p></div>`;
        }
    }, 100);
}

function route() {
    const hash = location.hash.replace('#', '') || 'overview';
    navigate(hash);
}

// ====================================================
// TOPBAR UPDATES
// ====================================================

function updateTopbar() {
    const score = getLatestHerdingIndex();
    const regime = getHerdingRegime(score);

    const pill = document.getElementById('topbarHerdingVal');
    if (pill) {
        pill.textContent = score;
        pill.style.color = regime.color;
    }

    // Market ticker
    const syms = TICKERS.slice(0, 10);
    const ticker = syms.map(t => {
        const returns = MARKET_DATA.tickerData[t.sym].returns;
        const lastR = returns[returns.length - 1] * 100;
        const color = lastR >= 0 ? '#34d399' : '#f87171';
        return `<span style="color:${color};margin-right:20px">${t.sym} ${formatPct(lastR, 2)}</span>`;
    }).join('');
    const el = document.getElementById('marketTicker');
    if (el) el.innerHTML = ticker;

    // Badges
    const crowdedExtreme = CROWDING.filter(c => c.risk === 'EXTREME').length;
    const contrarianCount = CONTRARIAN.length;
    const badge = document.getElementById('badge-crowded');
    if (badge && crowdedExtreme > 0) badge.textContent = crowdedExtreme;
    const badge2 = document.getElementById('badge-contrarian');
    if (badge2 && contrarianCount > 0) badge2.textContent = contrarianCount;

    // Date
    const dateEl = document.getElementById('dateDisplay');
    const dates = MARKET_DATA.dates;
    if (dateEl) dateEl.textContent = dates[dates.length - 1];

    // Last update
    const lu = document.getElementById('lastUpdate');
    if (lu) lu.textContent = 'Updated: ' + new Date().toLocaleTimeString();
}

// ====================================================
// SIMULATE NEW DAY
// ====================================================

function simulateNewDay() {
    const btn = document.getElementById('refreshBtn');
    if (btn) {
        btn.style.opacity = '0.6';
        btn.textContent = 'Simulating...';
    }
    setTimeout(() => {
        initializeData(SEED + Math.floor(Math.random() * 1000));
        navigate(currentPage || 'overview');
        if (btn) {
            btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 18 18" fill="none"><path d="M16 9A7 7 0 1 1 9 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polygon points="9,2 13,2 13,6" fill="currentColor"/></svg> Simulate New Day`;
            btn.style.opacity = '1';
        }
    }, 400);
}

// ====================================================
// SIDEBAR TOGGLE
// ====================================================

function toggleSidebar() {
    const sb = document.getElementById('sidebar');
    const ml = document.querySelector('.main-layout');
    sb.classList.toggle('collapsed');
    sb.classList.toggle('open');
    if (ml) ml.classList.toggle('expanded');
}

// ====================================================
// CHART FACTORY HELPERS
// ====================================================

function registerChart(instance) {
    activeCharts.push(instance);
    return instance;
}

function createGradient(ctx, colorA, colorB, h = 300) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, colorA);
    g.addColorStop(1, colorB);
    return g;
}

// ====================================================
// AUTO-REFRESH (30s)
// ====================================================

let autoRefreshInterval = null;

function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        if (currentPage) navigate(currentPage);
    }, 30000);
}

// ====================================================
// INIT
// ====================================================

window.addEventListener('hashchange', route);

document.addEventListener('DOMContentLoaded', () => {
    route();
    startAutoRefresh();
});

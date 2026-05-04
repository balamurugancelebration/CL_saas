/* =============================================
   SocialPulse - Main App Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Chart Instances ──────────────────────────────────────────
    const charts = {};

    // ─── Helper: read current CSS variable values ─────────────────
    function getCSSVar(name) {
        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function isDark() {
        return document.documentElement.getAttribute('data-theme') === 'dark';
    }

    function getPalette() {
        const dark = isDark();
        return {
            textColor:    dark ? '#a1a1aa' : '#64748b',
            gridColor:    dark ? 'rgba(255, 255, 255, 0.2)' : '#e2e8f0',
            surfaceBg:    dark ? '#18181b' : '#ffffff',
            primary:      '#2563EB',
            primaryFill:  dark ? 'rgba(37,99,235,0.18)' : 'rgba(37,99,235,0.12)',
            blue:         '#0ea5e9',
            blueFill:     dark ? 'rgba(14,165,233,0.18)' : 'rgba(14,165,233,0.12)',
            orange:       '#FF8C42',
            green:        '#0D9488',
        };
    }

    // ─── Theme Toggle ──────────────────────────────────────────────
    const themeToggle       = document.getElementById('themeToggle');
    const themeIcon         = document.getElementById('themeIcon');
    const settingsSwitch    = document.getElementById('settingsThemeToggle');

    function applyTheme(theme, skipChartsUpdate = false) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            if (themeIcon)      { themeIcon.className = 'ph ph-sun'; }
            if (settingsSwitch) { settingsSwitch.checked = true; }
        } else {
            document.documentElement.removeAttribute('data-theme');
            if (themeIcon)      { themeIcon.className = 'ph ph-moon'; }
            if (settingsSwitch) { settingsSwitch.checked = false; }
        }
        try { localStorage.setItem('sp-theme', theme); } catch (_) {}
        if (!skipChartsUpdate) refreshAllChartColors();
    }

    function toggleTheme() {
        applyTheme(isDark() ? 'light' : 'dark');
    }

    // Load saved theme (do NOT call refreshAllChartColors yet — charts not built)
    const saved = (() => { try { return localStorage.getItem('sp-theme'); } catch(_) { return null; } })();
    const initial = saved || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    applyTheme(initial, true); // skipChartsUpdate = true

    themeToggle?.addEventListener('click', toggleTheme);
    settingsSwitch?.addEventListener('change', toggleTheme);

    // ─── Sidebar ───────────────────────────────────────────────────
    const sidebar        = document.getElementById('sidebar');
    const mainContent    = document.querySelector('.main-content');
    const sidebarToggle  = document.getElementById('sidebarToggle');
    const mobileToggle   = document.getElementById('mobileMenuToggle');

    sidebarToggle?.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('expanded');
        setTimeout(() => Object.values(charts).forEach(c => c?.resize?.()), 320);
    });

    mobileToggle?.addEventListener('click', () => sidebar.classList.toggle('mobile-open'));

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768
            && sidebar.classList.contains('mobile-open')
            && !sidebar.contains(e.target)
            && !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('mobile-open');
        }
        // close dropdowns
        document.querySelectorAll('.dropdown.active').forEach(d => {
            if (!d.contains(e.target)) d.classList.remove('active');
        });
    });

    // ─── Page Navigation ───────────────────────────────────────────
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const sections = document.querySelectorAll('.page-section');

    function goTo(id) {
        navItems.forEach(n => n.classList.toggle('active', n.dataset.target === id));
        sections.forEach(s => s.classList.toggle('active', s.id === id));
        if (window.innerWidth <= 768) sidebar.classList.remove('mobile-open');
    }

    navItems.forEach(n => n.addEventListener('click', e => { e.preventDefault(); goTo(n.dataset.target); }));

    // ─── Settings Inner Navigation ─────────────────────────────────
    const settingsNavBtns = document.querySelectorAll('.settings-nav-item');
    const settingsPanes   = document.querySelectorAll('.settings-pane');

    settingsNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const paneId = btn.dataset.pane;
            settingsNavBtns.forEach(b => b.classList.toggle('active', b === btn));
            settingsPanes.forEach(p => {
                const isTarget = p.id === paneId;
                p.style.display = isTarget ? 'block' : 'none';
                // small trick to trigger CSS animation
                if (isTarget) { void p.offsetWidth; p.classList.add('active'); }
                else p.classList.remove('active');
            });
        });
    });

    // ─── Notifications Dropdown ────────────────────────────────────
    const notifDropdown = document.getElementById('notificationsDropdown');
    notifDropdown?.querySelector('.icon-btn')?.addEventListener('click', e => {
        e.stopPropagation();
        notifDropdown.classList.toggle('active');
    });

    // ─── Add Competitor Modal ──────────────────────────────────────
    const modal = document.getElementById('addCompetitorModal');
    document.getElementById('addCompetitorBtn')?.addEventListener('click', () => modal?.classList.add('active'));
    document.querySelectorAll('.modal-close, .modal-close-btn').forEach(btn =>
        btn.addEventListener('click', () => modal?.classList.remove('active'))
    );
    document.getElementById('confirmAddCompetitor')?.addEventListener('click', () => modal?.classList.remove('active'));

    // ─── Charts ────────────────────────────────────────────────────
    if (typeof Chart === 'undefined') return;

    Chart.defaults.font.family = "'Inter', system-ui, sans-serif";
    Chart.defaults.font.size   = 13;

    const TOOLTIP_BASE = {
        backgroundColor: 'rgba(9,9,11,0.92)',
        titleFont: { size: 13, weight: 'bold' },
        bodyFont: { size: 13 },
        padding: 14,
        cornerRadius: 10,
        displayColors: false,
    };

    // ── 1. Follower Growth (Overview) ──────────────────────────────
    (function buildGrowthChart() {
        const ctx = document.getElementById('growthChart');
        if (!ctx) return;
        const p = getPalette();
        charts.growth = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [{
                    label: 'Followers',
                    data: [95000, 98000, 102000, 108000, 115000, 122000, 124500],
                    borderColor: p.primary,
                    backgroundColor: p.primaryFill,
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: p.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                interaction: { mode: 'nearest', axis: 'x', intersect: false },
                plugins: { legend: { display: false }, tooltip: { ...TOOLTIP_BASE, displayColors: false } },
                scales: {
                    y: { beginAtZero: false, grid: { color: p.gridColor }, border: { display: false },
                         ticks: { color: p.textColor, callback: v => (v/1000).toFixed(0)+'k', padding: 8 } },
                    x: { grid: { display: false }, border: { display: false },
                         ticks: { color: p.textColor, padding: 8 } },
                }
            }
        });
    })();

    // ── 2. Audience: Follower Growth by Month (Audience page) ──────
    (function buildAudienceGrowthChart() {
        const ctx = document.getElementById('audienceGrowthChart');
        if (!ctx) return;
        const p = getPalette();
        charts.audienceGrowth = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
                datasets: [
                    {
                        label: 'New Followers',
                        data: [3200, 2800, 4100, 5500, 6200, 5800, 7400, 8100, 7600, 9000],
                        borderColor: p.primary,
                        backgroundColor: p.primaryFill,
                        borderWidth: 3, tension: 0.4, fill: true,
                        pointBackgroundColor: p.primary, pointBorderColor: '#fff',
                        pointBorderWidth: 2, pointRadius: 4, pointHoverRadius: 6,
                    },
                    {
                        label: 'Unfollows',
                        data: [400, 300, 500, 700, 600, 900, 800, 750, 600, 550],
                        borderColor: p.orange,
                        backgroundColor: 'rgba(255,140,66,0.1)',
                        borderWidth: 2, tension: 0.4, fill: false,
                        pointBackgroundColor: p.orange, pointBorderColor: '#fff',
                        pointBorderWidth: 2, pointRadius: 4, pointHoverRadius: 6,
                    }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                interaction: { mode: 'nearest', axis: 'x', intersect: false },
                plugins: {
                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20, color: getPalette().textColor } },
                    tooltip: { ...TOOLTIP_BASE, displayColors: true }
                },
                scales: {
                    y: { beginAtZero: true, grid: { color: p.gridColor }, border: { display: false },
                         ticks: { color: p.textColor, padding: 8 } },
                    x: { grid: { display: false }, border: { display: false },
                         ticks: { color: p.textColor, padding: 8 } },
                }
            }
        });
    })();

    // ── 3. Audience Demographics Doughnut ─────────────────────────
    (function buildDemographicsChart() {
        const ctx = document.getElementById('audienceDemographicsChart');
        if (!ctx) return;
        const p = getPalette();
        charts.demographics = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['18–24', '25–34', '35–44', '45+'],
                datasets: [{ data: [25, 45, 20, 10],
                    backgroundColor: [p.primary, p.blue, p.orange, p.green],
                    borderWidth: 0, hoverOffset: 5 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, cutout: '70%',
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 16 } },
                           tooltip: { ...TOOLTIP_BASE, displayColors: true } }
            }
        });
    })();

    // ── 4. Competitor Radar ────────────────────────────────────────
    (function buildRadarChart() {
        const ctx = document.getElementById('competitorRadarChart');
        if (!ctx) return;
        const p = getPalette();
        charts.radar = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Engagement', 'Growth Rate', 'Content Volume', 'Reach', 'Audience Loyalty'],
                datasets: [
                    { label: 'You (@janedesigns)', data: [85, 75, 60, 90, 80],
                      backgroundColor: p.primaryFill, borderColor: p.primary,
                      pointBackgroundColor: p.primary, borderWidth: 2 },
                    { label: 'Competitor Avg',       data: [65, 50, 80, 60, 70],
                      backgroundColor: p.orangeFill, borderColor: p.orange,
                      pointBackgroundColor: p.orange, borderWidth: 2 }
                ]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } },
                           tooltip: { ...TOOLTIP_BASE, displayColors: true } },
                scales: { r: {
                    angleLines: { color: p.gridColor },
                    grid:       { color: p.gridColor },
                    pointLabels: { font: { size: 12, weight: '600' }, color: p.textColor },
                    ticks: { display: false, backdropColor: 'transparent' }
                }}
            }
        });
    })();

    // ── 5. Content Engagement Bar ─────────────────────────────────
    (function buildContentChart() {
        const ctx = document.getElementById('contentEngagementChart');
        if (!ctx) return;
        const p = getPalette();
        charts.content = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Reels', 'Carousel', 'Images', 'Text'],
                datasets: [
                    { label: 'Avg Likes',    data: [12400, 8500, 5200, 1200], backgroundColor: p.primary, borderRadius: 6 },
                    { label: 'Avg Comments', data: [3400,  2100,  800,  450], backgroundColor: p.green,   borderRadius: 6 },
                ]
            },
            options: {
                indexAxis: 'y',
                responsive: true, maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, boxWidth: 8, font: { size: 12 } } },
                           tooltip: { ...TOOLTIP_BASE, displayColors: true } },
                scales: {
                    x: { beginAtZero: true, grid: { color: p.gridColor }, border: { display: false },
                         ticks: { color: p.textColor, callback: v => v >= 1000 ? (v/1000)+'k' : v, padding: 8, maxTicksLimit: 5 } },
                    y: { grid: { display: false }, border: { display: false },
                         ticks: { color: p.textColor, padding: 8 } },
                }
            }
        });
    })();

    // ── Refresh all charts when theme changes ─────────────────────
    function refreshAllChartColors() {
        const p = getPalette();

        Object.values(charts).forEach(chart => {
            if (!chart) return;
            const s = chart.options.scales || {};

            // x / y axes
            ['x','y'].forEach(ax => {
                if (!s[ax]) return;
                s[ax].grid  = s[ax].grid  || {};
                s[ax].ticks = s[ax].ticks || {};
                
                if (chart.config.options.indexAxis === 'y') {
                    s[ax].grid.color = ax === 'y' ? 'transparent' : p.gridColor;
                } else {
                    s[ax].grid.color = ax === 'x' ? 'transparent' : p.gridColor;
                }
                
                s[ax].ticks.color = p.textColor;
            });

            // radar r axis
            if (s.r) {
                s.r.angleLines = { color: p.gridColor };
                s.r.grid       = { color: p.gridColor };
                s.r.pointLabels = { ...s.r.pointLabels, color: p.textColor };
            }

            // dataset colours (growth & audienceGrowth lines, content bars)
            if (chart === charts.growth) {
                chart.data.datasets[0].borderColor      = p.primary;
                chart.data.datasets[0].backgroundColor  = p.primaryFill;
                chart.data.datasets[0].pointBackgroundColor = p.primary;
            }
            if (chart === charts.audienceGrowth) {
                chart.data.datasets[0].borderColor      = p.primary;
                chart.data.datasets[0].backgroundColor  = p.primaryFill;
                chart.data.datasets[0].pointBackgroundColor = p.primary;
                chart.data.datasets[1].borderColor      = p.orange;
                chart.data.datasets[1].pointBackgroundColor = p.orange;
            }
            if (chart === charts.radar) {
                chart.data.datasets[0].backgroundColor      = p.primaryFill;
                chart.data.datasets[0].borderColor          = p.primary;
                chart.data.datasets[0].pointBackgroundColor = p.primary;
                chart.data.datasets[1].backgroundColor      = p.orangeFill;
                chart.data.datasets[1].borderColor          = p.orange;
                chart.data.datasets[1].pointBackgroundColor = p.orange;
            }
            if (chart === charts.content) {
                chart.data.datasets[0].backgroundColor = p.primary;
                chart.data.datasets[1].backgroundColor = p.green;
            }

            chart.update('none'); // 'none' = no animation, instant
        });
    }

});

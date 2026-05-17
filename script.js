(function () {
    var toggle = document.getElementById('menu-toggle');
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('mobile-overlay');
    if (!toggle || !sidebar || !overlay) return;
    function openMenu() {
        sidebar.classList.add('mobile-open');
        overlay.classList.add('visible');
        toggle.setAttribute('aria-expanded', 'true');
        overlay.setAttribute('aria-hidden', 'false');
    }
    function closeMenu() {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('visible');
        toggle.setAttribute('aria-expanded', 'false');
        overlay.setAttribute('aria-hidden', 'true');
    }
    toggle.addEventListener('click', function () {
        if (sidebar.classList.contains('mobile-open')) closeMenu();
        else openMenu();
    });
    overlay.addEventListener('click', closeMenu);
    // Set Chart.js default color from CSS variables (no font overrides)
    if (window.Chart) {
        try {
            Chart.defaults.color = getComputedStyle(document.documentElement).getPropertyValue('--text') || '#252422';
        } catch (e) {
            /* ignore */
        }
    }

    // Palette from CSS variables
    var __css = getComputedStyle(document.documentElement);
    var palette = {
        primary: (__css.getPropertyValue('--primary') || '#EB5E28').trim(),
        secondary: (__css.getPropertyValue('--secondary') || '#403D39').trim(),
        muted: (__css.getPropertyValue('--border') || '#CCC5B9').trim(),
        text: (__css.getPropertyValue('--text') || '#252422').trim()
    };

    function hexToRgba(hex, alpha) {
        hex = (hex || '#000').replace('#','');
        if (hex.length === 3) hex = hex.split('').map(function(h){ return h+h; }).join('');
        var r = parseInt(hex.substring(0,2),16);
        var g = parseInt(hex.substring(2,4),16);
        var b = parseInt(hex.substring(4,6),16);
        return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }

    // Helper: safe chart creation
    function safeCreate(id, creator) {
        var el = document.getElementById(id);
        if (!el) return;
        creator(el.getContext('2d'));
    }

    // Line chart: Usuarios por mes
    safeCreate('chartUsers', function (ctx) {
        new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                datasets: [{
                    label: 'Usuarios',
                    data: [40, 65, 80, 70, 95, 120],
                    borderColor: palette.primary,
                    backgroundColor: hexToRgba(palette.primary, 0.12),
                    tension: 0.2,
                    fill: true,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { display: false } }
            }
        });
    });

    // Bar chart: Inscripciones
    safeCreate('chartEnroll', function (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'],
                datasets: [{
                    label: 'Inscripciones',
                    data: [12, 19, 8, 14],
                    backgroundColor: palette.secondary
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { display: false } }
            }
        });
    });

    // Doughnut chart: Distribución por curso
    safeCreate('chartCourses', function (ctx) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Diseño Web', 'CSS', 'JavaScript', 'UX'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: [palette.primary, palette.secondary, palette.muted, palette.text]
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: true }
            }
        });
    });
})();

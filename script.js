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
                    borderColor: '#4052b5',
                    backgroundColor: 'rgba(64,82,181,0.12)',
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
                    backgroundColor: '#5e72f7'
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
                    backgroundColor: ['#4052b5', '#5e72f7', '#7b8ff7', '#aab6ff']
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

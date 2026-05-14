// shared.js — nav active state + Chart.js dark defaults

(function () {
  // Mark active nav link
  function setActiveNav() {
    const page = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(a => {
      const href = a.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', setActiveNav);

  // Chart.js global dark defaults (called after Chart.js loads)
  window.applyChartDefaults = function () {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = '#7a8499';
    Chart.defaults.borderColor = '#252b38';
    Chart.defaults.font.family = "'IBM Plex Mono', monospace";
    Chart.defaults.font.size = 10;
    Chart.defaults.plugins.legend.display = false;
    Chart.defaults.plugins.tooltip.backgroundColor = '#1e2330';
    Chart.defaults.plugins.tooltip.borderColor = '#2e3648';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.titleColor = '#e8a020';
    Chart.defaults.plugins.tooltip.bodyColor = '#c8d0e0';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.titleFont = { family: "'IBM Plex Mono', monospace", size: 10, weight: '600' };
    Chart.defaults.plugins.tooltip.bodyFont  = { family: "'IBM Plex Mono', monospace", size: 10 };
  };

  // Smooth section reveal
  window.addEventListener('DOMContentLoaded', () => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.05 });
    document.querySelectorAll('.section').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(12px)';
      el.style.transition = 'opacity .4s ease, transform .4s ease';
      obs.observe(el);
    });
  });
})();

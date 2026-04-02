document.addEventListener('DOMContentLoaded', function() {
  const btnMenu = document.getElementById('btn_menu');
  const navContent = document.querySelector('.nav_content');

  if (btnMenu && navContent) {
    btnMenu.addEventListener('click', function() {
      const isOpen = navContent.classList.toggle('active');
      btnMenu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function(event) {
      if (navContent.classList.contains('active') && !navContent.contains(event.target) && event.target !== btnMenu) {
        navContent.classList.remove('active');
        btnMenu.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && navContent.classList.contains('active')) {
        navContent.classList.remove('active');
        btnMenu.setAttribute('aria-expanded', 'false');
        btnMenu.focus();
      }
    });
  }

  const smoothAnchors = document.querySelectorAll('a[href^="#"]');
  smoothAnchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.focus({ preventScroll: true });
      }
    });
  });

  const searchInput = document.getElementById('searchInput');
  const articles = Array.from(document.querySelectorAll('.article-card'));
  const noResults = document.getElementById('no-results');

  function filterArticles() {
    const query = (searchInput.value || '').trim().toLowerCase();
    if (!query) {
      articles.forEach(article => article.classList.remove('hidden'));
      noResults.classList.add('hidden');
      return;
    }

    let matches = 0;
    articles.forEach(article => {
      const title = article.dataset.title?.toLowerCase() || '';
      const summary = article.dataset.summary?.toLowerCase() || '';
      const tags = article.dataset.tags?.toLowerCase() || '';

      const isVisible = title.includes(query) || summary.includes(query) || tags.includes(query);
      article.classList.toggle('hidden', !isVisible);
      if (isVisible) matches += 1;
    });

    noResults.classList.toggle('hidden', matches > 0);
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterArticles);
  }

  // Lazy load progressive images (global) - attribut if utilisé.
  document.querySelectorAll('img').forEach(img => {
    if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
  });
});

document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('[data-animation="fadeInUp"], [data-animation="InUp"]');

    if (serviceCards.length === 0) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(function() {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        observer.observe(card);
    });
});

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
  const tagChips = Array.from(document.querySelectorAll('.tag-chip'));
  let activeTag = '';

  function updateActiveTag(tag) {
    activeTag = tag;
    tagChips.forEach(chip => {
      const isClearChip = chip.classList.contains('tag-clear');
      const shouldBeActive = tag === '' ? isClearChip : chip.dataset.tag === tag;
      chip.classList.toggle('active', shouldBeActive);
    });
  }

  function filterArticles() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    let matches = 0;

    articles.forEach(article => {
      const title = (article.dataset.title || '').toLowerCase();
      const summary = (article.dataset.summary || '').toLowerCase();
      const tags = (article.dataset.tags || '').toLowerCase();

      const matchesTag = !activeTag || tags.split(',').map(tag => tag.trim()).includes(activeTag.toLowerCase());
      const matchesQuery = !query || title.includes(query) || summary.includes(query) || tags.includes(query);
      const isVisible = matchesTag && matchesQuery;

      article.classList.toggle('hidden', !isVisible);
      if (isVisible) matches += 1;
    });

    if (noResults) {
      noResults.classList.toggle('hidden', matches > 0);
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      updateActiveTag('');
      filterArticles();
    });
  }

  tagChips.forEach(chip => {
    chip.addEventListener('click', function() {
      const tag = this.dataset.tag || '';
      if (searchInput) searchInput.value = '';
      updateActiveTag(tag);
      filterArticles();
    });
  });

  // Activer le filtre "Tous" par défaut si aucun tag n'est sélectionné
  updateActiveTag(activeTag);
  filterArticles();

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

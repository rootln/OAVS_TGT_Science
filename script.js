(() => {
  const studyResources = Array.isArray(window.studyResources) ? window.studyResources : [];
  const studySyllabus = Array.isArray(window.studySyllabus) ? window.studySyllabus : [];
  const periodicElements = Array.isArray(window.periodicElements) ? window.periodicElements : [];
  const resourceLookup = new Map(studyResources.map((item) => [item.title, item]));
  const elementLookup = new Map(periodicElements.map((item) => [item.symbol, item]));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const escapeHTML = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const normaliseForSearch = (value) => String(value ?? '')
    .toLowerCase()
    .replace(/co[-\s]?ordination/g, 'coordination')
    .replace(/non[-\s]?verbal/g, 'nonverbal')
    .replace(/&/g, ' and ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const searchMatches = (haystack, query) => {
    const words = normaliseForSearch(query).split(' ').filter(Boolean);
    if (!words.length) return true;
    const source = normaliseForSearch(haystack);
    return words.every((word) => source.includes(word));
  };

  const smoothScrollTo = (target, block = 'start') => target?.scrollIntoView({
    behavior: prefersReducedMotion.matches ? 'auto' : 'smooth',
    block
  });

  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  // Theme ------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  function setTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    themeToggle?.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle?.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    const icon = themeToggle?.querySelector('.theme-icon');
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    try { localStorage.setItem('study-room-theme', isDark ? 'dark' : 'light'); } catch (_) { /* local storage unavailable */ }
  }
  let storedTheme = '';
  try { storedTheme = localStorage.getItem('study-room-theme') || ''; } catch (_) { /* noop */ }
  setTheme(storedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeToggle?.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));

  // Pages ------------------------------------------------------------------
  const pages = Array.from(document.querySelectorAll('[data-page]'));
  const navLinks = Array.from(document.querySelectorAll('[data-page-link]'));
  let activePage = 'home';

  function showPage(page, { scroll = true } = {}) {
    const requested = pages.some((panel) => panel.dataset.page === page) ? page : 'home';
    activePage = requested;
    pages.forEach((panel) => {
      const isActive = panel.dataset.page === requested;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });
    navLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.pageLink === requested));
    if (scroll) window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
  }

  function navigate(page, { tab, scroll = true } = {}) {
    history.replaceState(null, '', `#${page}`);
    showPage(page, { scroll });
    if (page === 'syllabus' && tab) selectStudyTab(tab, { scroll: false });
  }

  navLinks.forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    navigate(link.dataset.pageLink);
  }));

  document.querySelectorAll('[data-open-page]').forEach((button) => button.addEventListener('click', () => {
    navigate(button.dataset.openPage || 'home', { tab: button.dataset.studyTab });
  }));

  function syncInitialPage() {
    const page = window.location.hash.replace('#', '');
    showPage(['home', 'syllabus', 'updates'].includes(page) ? page : 'home', { scroll: false });
  }
  window.addEventListener('hashchange', syncInitialPage);

  // Resource display helpers ------------------------------------------------
  function getResourceMeta(resource) {
    return {
      book: resource.book || resource.title,
      chapter: resource.chapter || resource.description,
      sourceLabel: resource.sourceLabel || resource.type || 'Study source',
      action: /^Official (update|portal|notice)/i.test(resource.sourceLabel || '') || resource.category === 'Official updates' ? 'Open source' : 'Open book'
    };
  }

  function renderResourceRow(resource) {
    if (!resource) return '';
    const meta = getResourceMeta(resource);
    const referenceClass = /reference/i.test(resource.status || '') || /reference/i.test(meta.sourceLabel) ? 'is-reference' : '';
    return `
      <div class="topic-resource-row ${referenceClass}">
        <div class="topic-resource-copy">
          <span class="resource-source-label">${escapeHTML(meta.sourceLabel)} · ${escapeHTML(resource.status)}</span>
          <strong>${escapeHTML(meta.book)}</strong>
          <span>${escapeHTML(meta.chapter)}</span>
        </div>
        <a class="open-book-button" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(meta.action)} <span aria-hidden="true">↗</span></a>
      </div>
    `;
  }

  // Home shelf --------------------------------------------------------------
  const homeBookGrid = document.getElementById('homeBookGrid');

  /*
    The landing shelf is topic-first by design. A topic can point to one or
    several readings, and every reading gets its own visible book / chapter /
    action row. This prevents a second useful source from being hidden behind
    one generic "Open book" link.
  */
  const starterTopics = [
    {
      title: 'Periodic Classification of Elements',
      icon: '⌬',
      note: 'Start with periodic trends and the modern periodic table.',
      resources: ['Periodic Classification of Elements — NCERT Class XI']
    },
    {
      title: 'Chemical Substances: Acids, Bases and Salts',
      icon: 'pH',
      note: 'Equilibrium first; use the older copy only as a cross-reference.',
      resources: [
        'Chemical Equilibrium — NCERT Class XI',
        'Old NCERT Class XI Chemistry Part I — reference copy'
      ]
    },
    {
      title: 'Chemical Reactions and Equations',
      icon: '↔',
      note: 'Formulation, balancing and types of reactions.',
      resources: ['Chemical Reactions and Equations — NCERT Class X']
    },
    {
      title: 'Metals and Non-Metals',
      icon: 'Fe',
      note: 'Properties, ores, metallurgy and corrosion.',
      resources: [
        'Metals and Non-metals — NCERT Class X',
        'Metals and Non-Metals — Class VIII bridge reading'
      ]
    },
    {
      title: 'Carbon Compounds',
      icon: 'C',
      note: 'Functional groups, homologous series and IUPAC basics.',
      resources: ['Carbon and Its Compounds — NCERT Class X']
    },
    {
      title: 'Hydrocarbons',
      icon: 'CH₄',
      note: 'Classification, coal and petroleum, alkanes and properties.',
      resources: ['Hydrocarbons — NCERT Class XI']
    },
    {
      title: 'Alcohols, Acids, Soaps and Detergents',
      icon: 'OH',
      note: 'Preparation, properties, functional groups and detergents.',
      resources: [
        'Alcohols, Phenols and Ethers — NCERT Class XII',
        'Carbon and Its Compounds — NCERT Class X'
      ]
    },
    {
      title: 'Life Processes',
      icon: '✦',
      note: 'Nutrition, respiration, transport and excretion.',
      resources: ['Life Processes — NCERT Class X']
    }
  ];

  function renderHomeBooks() {
    if (!homeBookGrid) return;
    homeBookGrid.innerHTML = starterTopics.map((topic) => {
      const resources = topic.resources.map((title) => resourceLookup.get(title)).filter(Boolean);
      return `
        <article class="home-topic-card">
          <div class="home-topic-heading">
            <span class="home-topic-icon" aria-hidden="true">${escapeHTML(topic.icon)}</span>
            <div>
              <span class="home-topic-label">Topic</span>
              <h3>${escapeHTML(topic.title)}</h3>
            </div>
          </div>
          <div class="home-topic-resource-list" aria-label="Books for ${escapeHTML(topic.title)}">
            ${resources.map(renderResourceRow).join('')}
          </div>
        </article>
      `;
    }).join('');
  }

  // Updates ----------------------------------------------------------------
  const updatesGrid = document.getElementById('updatesGrid');
  function renderUpdates() {
    if (!updatesGrid) return;
    const official = studyResources.filter((resource) => resource.category === 'Official updates');
    updatesGrid.innerHTML = official.map((item) => {
      const meta = getResourceMeta(item);
      return `
        <article class="update-card">
          <span class="update-icon" aria-hidden="true">${escapeHTML(item.icon)}</span>
          <p class="eyebrow">${escapeHTML(meta.sourceLabel)}</p>
          <h2>${escapeHTML(meta.book)}</h2>
          <p>${escapeHTML(meta.chapter)}</p>
          <a class="button button-secondary" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Open official page <span aria-hidden="true">↗</span></a>
        </article>
      `;
    }).join('');
  }

  // Syllabus ----------------------------------------------------------------
  const syllabusLanes = document.getElementById('syllabusLanes');
  const booksPanel = document.getElementById('booksPanel');
  const studyTabs = Array.from(document.querySelectorAll('[data-study-tab]'));
  let activeStudyTab = 'general-paper';

  const allTopics = studySyllabus.flatMap((section) => section.topics.map((topic) => ({
    ...topic,
    sectionId: section.id,
    sectionLabel: section.label,
    sectionIcon: section.icon,
    sectionKicker: section.kicker
  })));

  function renderTopicResourceLinks(topic) {
    const resources = (topic.resources || []).map((title) => resourceLookup.get(title)).filter(Boolean);
    if (!resources.length) return '';
    return `
      <div class="topic-resource-list" aria-label="Relevant books and sources">
        <p class="topic-book-label">Study with</p>
        ${resources.map(renderResourceRow).join('')}
      </div>
    `;
  }

  function renderSyllabusSection(section) {
    if (!section) return '';
    return `
      <article class="syllabus-lane" id="lane-${escapeHTML(section.id)}">
        <div class="lane-heading">
          <div class="lane-icon" aria-hidden="true">${escapeHTML(section.icon)}</div>
          <div>
            <p class="eyebrow">${escapeHTML(section.kicker)}</p>
            <h2>${escapeHTML(section.label)}</h2>
            <p>${escapeHTML(section.summary)}</p>
          </div>
        </div>
        <div class="topic-grid">
          ${section.topics.map((topic) => `
            <article class="topic-card" id="topic-${escapeHTML(topic.id)}" tabindex="-1">
              <div class="topic-card-top">
                <span class="topic-dot" aria-hidden="true"></span>
                <span>${escapeHTML(topic.priority)}</span>
              </div>
              <h3>${escapeHTML(topic.title)}</h3>
              <ul>${topic.bullets.map((bullet) => `<li>${escapeHTML(bullet)}</li>`).join('')}</ul>
              ${renderTopicResourceLinks(topic)}
            </article>
          `).join('')}
        </div>
      </article>
    `;
  }

  function renderSyllabus() {
    if (!syllabusLanes) return;
    const section = studySyllabus.find((item) => item.id === activeStudyTab);
    syllabusLanes.innerHTML = section ? renderSyllabusSection(section) : '';
    syllabusLanes.hidden = !section;
  }

  function selectStudyTab(tab, { scroll = true } = {}) {
    const validTabs = [...studySyllabus.map((item) => item.id), 'books'];
    activeStudyTab = validTabs.includes(tab) ? tab : 'general-paper';
    studyTabs.forEach((button) => {
      const selected = button.dataset.studyTab === activeStudyTab;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
    });
    booksPanel.hidden = activeStudyTab !== 'books';
    renderSyllabus();
    if (activeStudyTab === 'books') renderResources();
    if (scroll && activePage === 'syllabus') smoothScrollTo(activeStudyTab === 'books' ? booksPanel : syllabusLanes, 'start');
  }
  studyTabs.forEach((button) => button.addEventListener('click', () => selectStudyTab(button.dataset.studyTab)));

  // Resource shelf ---------------------------------------------------------
  let activeCategory = 'All';
  const categories = ['All', ...new Set(studyResources.map((item) => item.category))];
  const resourceGrid = document.getElementById('resourceGrid');
  const filterRow = document.getElementById('filterRow');
  const resourceEmpty = document.getElementById('resourceEmpty');
  const resourceCount = document.getElementById('resourceCount');

  const resourceMatchesQuery = (resource, query) => searchMatches([
    resource.title, resource.book, resource.chapter, resource.description, resource.category,
    resource.type, resource.status, resource.sourceLabel, ...(resource.tags || [])
  ].join(' '), query);

  const resourceId = (title) => `resource-${normaliseForSearch(title).replace(/\s+/g, '-')}`;

  function renderFilters() {
    if (!filterRow) return;
    filterRow.innerHTML = categories.map((category) => `
      <button class="filter-chip ${category === activeCategory ? 'active' : ''}" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>
    `).join('');
  }

  function renderResources() {
    if (!resourceGrid || !resourceEmpty) return;
    const resources = studyResources.filter((resource) => activeCategory === 'All' || resource.category === activeCategory);
    resourceGrid.innerHTML = resources.map((item) => {
      const meta = getResourceMeta(item);
      const referenceClass = /reference/i.test(item.status || '') || /reference/i.test(meta.sourceLabel) ? 'is-reference' : '';
      return `
        <article class="resource-card ${referenceClass}" id="${resourceId(item.title)}" data-resource-title="${escapeHTML(item.title)}" tabindex="-1">
          <div class="resource-card-top"><span class="resource-icon" aria-hidden="true">${escapeHTML(item.icon)}</span><span class="resource-status">${escapeHTML(item.status)}</span></div>
          <span class="resource-source-label">${escapeHTML(meta.sourceLabel)}</span>
          <h3>${escapeHTML(meta.book)}</h3>
          <p class="resource-chapter">${escapeHTML(meta.chapter)}</p>
          <a class="open-book-inline" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(meta.action)} <span aria-hidden="true">↗</span></a>
        </article>
      `;
    }).join('');
    resourceEmpty.hidden = resources.length > 0;
    if (resourceCount) resourceCount.textContent = `${resources.length} ${resources.length === 1 ? 'source' : 'sources'}`;
  }

  filterRow?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    activeCategory = button.dataset.filter;
    renderFilters();
    renderResources();
  });

  // Periodic table ---------------------------------------------------------
  const periodicGrid = document.getElementById('periodicGrid');
  const elementCard = document.getElementById('elementCard');
  let selectedElement = 'Fe';

  function renderElementCard(element) {
    if (!elementCard || !element) return;
    const groupText = ['lanthanide', 'actinide'].includes(element.category) ? 'f-block series' : `Group ${element.group}`;
    elementCard.innerHTML = `
      <div class="element-card-head">
        <span class="element-swatch" style="--swatch:${escapeHTML(element.swatch)}" title="Illustrative ${escapeHTML(element.colourName)} swatch"></span>
        <div><p class="eyebrow">ELEMENT CARD</p><h3>${escapeHTML(element.name)}</h3></div>
        <strong>${escapeHTML(element.symbol)}</strong>
      </div>
      <dl class="element-stats">
        <div><dt>Atomic number</dt><dd>${escapeHTML(element.number)}</dd></div>
        <div><dt>Atomic mass</dt><dd>${escapeHTML(element.mass)}</dd></div>
        <div><dt>Position</dt><dd>${escapeHTML(groupText)} · Period ${escapeHTML(element.period)}</dd></div>
        <div><dt>Classification</dt><dd>${escapeHTML(element.categoryLabel)}</dd></div>
        <div><dt>State at room conditions</dt><dd>${escapeHTML(element.phase)}</dd></div>
        <div><dt>Study swatch</dt><dd><span class="inline-swatch" style="--swatch:${escapeHTML(element.swatch)}"></span>${escapeHTML(element.colourName)}</dd></div>
      </dl>
      <div class="element-fact"><span aria-hidden="true">✦</span><p>${escapeHTML(element.fact)}</p></div>
    `;
  }

  function selectElement(symbol, { focusCard = false } = {}) {
    const element = elementLookup.get(symbol);
    if (!element) return;
    selectedElement = symbol;
    document.querySelectorAll('.element-cell').forEach((cell) => {
      const selected = cell.dataset.symbol === symbol;
      cell.classList.toggle('is-selected', selected);
      cell.setAttribute('aria-pressed', String(selected));
    });
    renderElementCard(element);
    if (focusCard) elementCard?.focus({ preventScroll: true });
  }

  function renderPeriodic() {
    if (!periodicGrid) return;
    periodicGrid.innerHTML = periodicElements.map((element) => `
      <button type="button" class="element-cell ${escapeHTML(element.category)}" data-symbol="${escapeHTML(element.symbol)}" style="grid-column:${element.position.col};grid-row:${element.position.row}" aria-label="${escapeHTML(element.name)}, atomic number ${escapeHTML(element.number)}">
        <span class="element-number">${escapeHTML(element.number)}</span>
        <strong>${escapeHTML(element.symbol)}</strong>
        <span class="element-name">${escapeHTML(element.name)}</span>
      </button>
    `).join('') + `
      <button type="button" class="series-slot lanthanide" data-series="lanthanide" style="grid-column:3;grid-row:6" aria-label="Lanthanide series, elements 57 to 71">57–71</button>
      <button type="button" class="series-slot actinide" data-series="actinide" style="grid-column:3;grid-row:7" aria-label="Actinide series, elements 89 to 103">89–103</button>
    `;
    periodicGrid.querySelectorAll('.element-cell').forEach((cell) => cell.addEventListener('click', () => selectElement(cell.dataset.symbol)));
    periodicGrid.querySelectorAll('.series-slot').forEach((cell) => cell.addEventListener('click', () => {
      const symbol = cell.dataset.series === 'lanthanide' ? 'La' : 'Ac';
      selectElement(symbol);
      smoothScrollTo(periodicGrid.querySelector(`[data-symbol="${symbol}"]`), 'center');
    }));
    selectElement(selectedElement);
  }

  // Global search ----------------------------------------------------------
  const searchDialog = document.getElementById('searchDialog');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const globalResults = document.getElementById('globalResults');
  const globalSearchHint = document.getElementById('globalSearchHint');
  let lastFocused = null;

  function topicMatchesQuery(topic, query) {
    return searchMatches([topic.title, topic.priority, topic.sectionLabel, topic.sectionKicker, ...(topic.tags || []), ...(topic.bullets || [])].join(' '), query);
  }
  function elementMatchesQuery(element, query) {
    return searchMatches([element.name, element.symbol, element.categoryLabel, element.phase, element.mass, ...(element.tags || [])].join(' '), query);
  }

  function renderGlobalSearch() {
    if (!globalResults || !globalSearchInput) return;
    const query = globalSearchInput.value.trim();
    if (!query) {
      globalResults.innerHTML = `
        <div class="search-empty-state">
          <span aria-hidden="true">⌕</span>
          <p>Search the exact study map: chapters, books, sources and the complete periodic table.</p>
          <div><button type="button" data-search-example="pH">pH</button><button type="button" data-search-example="life processes">Life processes</button><button type="button" data-search-example="sodium">Sodium</button><button type="button" data-search-example="Bloom taxonomy">Bloom taxonomy</button></div>
        </div>
      `;
      globalSearchHint.textContent = 'Searches syllabus topics, every named book/source and all 118 elements.';
      return;
    }

    const topics = allTopics.filter((topic) => topicMatchesQuery(topic, query)).slice(0, 6);
    const books = studyResources.filter((book) => resourceMatchesQuery(book, query)).slice(0, 6);
    const elements = periodicElements.filter((element) => elementMatchesQuery(element, query)).slice(0, 6);
    const total = topics.length + books.length + elements.length;
    globalSearchHint.textContent = `${total} result${total === 1 ? '' : 's'} for “${query}”.`;

    if (!total) {
      globalResults.innerHTML = `<p class="search-no-results">No exact match for “${escapeHTML(query)}”. Try a shorter word such as “acid”, “plant”, “metals” or “sodium”.</p>`;
      return;
    }

    const topicMarkup = topics.length ? `<section class="global-result-group"><p>Syllabus topics</p>${topics.map((topic) => `
      <button class="global-result" type="button" data-topic-target="${escapeHTML(topic.id)}" data-section-target="${escapeHTML(topic.sectionId)}">
        <span>${escapeHTML(topic.sectionIcon)}</span><strong>${escapeHTML(topic.title)}</strong><small>${escapeHTML(topic.sectionLabel)}</small>
      </button>`).join('')}</section>` : '';

    const bookMarkup = books.length ? `<section class="global-result-group"><p>Books & sources</p>${books.map((book) => {
      const meta = getResourceMeta(book);
      return `<button class="global-result" type="button" data-resource-target="${escapeHTML(book.title)}">
        <span>${escapeHTML(book.icon)}</span><strong>${escapeHTML(meta.book)}</strong><small>${escapeHTML(meta.chapter)}</small>
      </button>`;
    }).join('')}</section>` : '';

    const elementMarkup = elements.length ? `<section class="global-result-group"><p>Periodic table</p>${elements.map((element) => `
      <button class="global-result" type="button" data-element-target="${escapeHTML(element.symbol)}">
        <span class="search-element-symbol">${escapeHTML(element.symbol)}</span><strong>${escapeHTML(element.name)}</strong><small>Atomic no. ${escapeHTML(element.number)} · ${escapeHTML(element.categoryLabel)}</small>
      </button>`).join('')}</section>` : '';

    globalResults.innerHTML = `${topicMarkup}${bookMarkup}${elementMarkup}`;
  }

  function openSearch(seed = '') {
    if (!searchDialog || !globalSearchInput) return;
    lastFocused = document.activeElement;
    searchDialog.hidden = false;
    document.body.classList.add('dialog-open');
    if (seed) globalSearchInput.value = seed;
    renderGlobalSearch();
    setTimeout(() => globalSearchInput.focus(), 30);
  }

  function closeSearch() {
    if (!searchDialog || searchDialog.hidden) return;
    searchDialog.hidden = true;
    document.body.classList.remove('dialog-open');
    lastFocused?.focus?.();
  }

  document.querySelectorAll('[data-open-search]').forEach((button) => button.addEventListener('click', () => openSearch(button.dataset.searchSeed || '')));
  document.querySelectorAll('[data-close-search]').forEach((button) => button.addEventListener('click', closeSearch));
  globalSearchInput?.addEventListener('input', renderGlobalSearch);

  function pulseTarget(target, type = 'topic-pulse') {
    if (!target) return;
    document.querySelectorAll('.topic-pulse, .resource-pulse, .element-pulse').forEach((node) => node.classList.remove('topic-pulse', 'resource-pulse', 'element-pulse'));
    target.classList.add(type);
    smoothScrollTo(target, 'center');
    setTimeout(() => target.classList.remove(type), 2200);
    target.focus?.({ preventScroll: true });
  }

  globalResults?.addEventListener('click', (event) => {
    const example = event.target.closest('[data-search-example]');
    const topic = event.target.closest('[data-topic-target]');
    const resource = event.target.closest('[data-resource-target]');
    const element = event.target.closest('[data-element-target]');
    if (example) {
      globalSearchInput.value = example.dataset.searchExample;
      renderGlobalSearch();
      globalSearchInput.focus();
      return;
    }
    if (topic) {
      closeSearch();
      navigate('syllabus', { tab: topic.dataset.sectionTarget, scroll: false });
      setTimeout(() => pulseTarget(document.getElementById(`topic-${topic.dataset.topicTarget}`), 'topic-pulse'), 50);
      return;
    }
    if (resource) {
      closeSearch();
      activeCategory = 'All';
      navigate('syllabus', { tab: 'books', scroll: false });
      renderFilters();
      renderResources();
      setTimeout(() => pulseTarget(document.getElementById(resourceId(resource.dataset.resourceTarget)), 'resource-pulse'), 50);
      return;
    }
    if (element) {
      closeSearch();
      navigate('home', { scroll: false });
      setTimeout(() => {
        selectElement(element.dataset.elementTarget, { focusCard: true });
        pulseTarget(document.querySelector(`.element-cell[data-symbol="${element.dataset.elementTarget}"]`), 'element-pulse');
      }, 50);
    }
  });

  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    }
    if (event.key === 'Escape' && !searchDialog?.hidden) closeSearch();
  });

  // Reveal motion ----------------------------------------------------------
  function revealVisibleSections() {
    const revealItems = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  }

  renderHomeBooks();
  renderUpdates();
  renderFilters();
  renderSyllabus();
  renderResources();
  renderPeriodic();
  renderGlobalSearch();
  revealVisibleSections();
  syncInitialPage();
})();

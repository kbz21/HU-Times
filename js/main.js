
(function() {
  'use strict';

  let currentLanguage = 'en';
  let allNews = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let lastScrollY = 0;

  const newsGrid = document.getElementById('newsGrid');
  const highlightGrid = document.getElementById('highlightGrid');
  const loadingNews = document.getElementById('loadingNews');
  const loadingHighlight = document.getElementById('loadingHighlight');
  const categoryTitle = document.getElementById('categoryTitle');
  const searchInput = document.getElementById('searchInput');
  const langSelect = document.getElementById('languageSelect');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollHeader = document.getElementById('scrollHeader');

  const translations = {
    en: {
      allNews: 'All News',
      domestic: 'Domestic',
      international: 'International',
      sport: 'Sport',
      business: 'Business',
      searchPlaceholder: 'Search news by title...',
      topStories: 'Top Stories',
      latestNews: 'Latest News',
      domesticNews: 'Domestic News',
      internationalNews: 'International News',
      sportsNews: 'Sports News',
      businessNews: 'Business News',
      footerDesc: 'Delivering trusted news from around the world, 24 hours a day.',
      footerQuickLinks: 'Quick Links',
      footerAbout: 'About Us',
      footerContact: 'Contact',
      footerPrivacy: 'Privacy Policy',
      footerCategories: 'Categories',
      footerDomestic: 'Domestic',
      footerInternational: 'International',
      footerSport: 'Sport',
      footerBusiness: 'Business',
      footerCopyright: '© 2026 HUTimes. All rights reserved.',
      noNews: 'No news found.',
      pageTitle: 'HUTimes - News That Matters'
    },
    am: {
      allNews: 'ሁሉም ዜናዎች',
      domestic: 'ሀገር ውስጥ',
      international: 'ዓለም አቀፍ',
      sport: 'ስፖርት',
      business: 'ንግድ',
      searchPlaceholder: 'ዜና በርዕስ ይፈልጉ...',
      topStories: 'ዋና ዜናዎች',
      latestNews: 'የቅርብ ጊዜ ዜናዎች',
      domesticNews: 'የሀገር ውስጥ ዜናዎች',
      internationalNews: 'ዓለም አቀፍ ዜናዎች',
      sportsNews: 'የስፖርት ዜናዎች',
      businessNews: 'የንግድ ዜናዎች',
      footerDesc: 'ከመላው ዓለም የታመነ ዜና በቀን 24 ሰዓት እናቀርባለን።',
      footerQuickLinks: 'ፈጣን አገናኞች',
      footerAbout: 'ስለ እኛ',
      footerContact: 'አግኙን',
      footerPrivacy: 'የግላዊነት ፖሊሲ',
      footerCategories: 'ምድቦች',
      footerDomestic: 'ሀገር ውስጥ',
      footerInternational: 'ዓለም አቀፍ',
      footerSport: 'ስፖርት',
      footerBusiness: 'ንግድ',
      footerCopyright: '© 2026 HUTimes. ሁሉም መብቶች የተጠበቁ ናቸው።',
      noNews: 'ምንም ዜና አልተገኘም።',
      pageTitle: 'HUTimes - ዜና ማዕከል'
    },
    or: {
      allNews: 'Oduu Hunda',
      domestic: 'Biyya Keessaa',
      international: 'Idil-addunyaa',
      sport: 'Ispoortii',
      business: 'Daldala',
      searchPlaceholder: 'Oduu mata dureen barbaadi...',
      topStories: 'Oduu Ijoo',
      latestNews: 'Oduu Yeroo Dhiyoo',
      domesticNews: 'Oduu Biyya Keessaa',
      internationalNews: 'Oduu Idil-addunyaa',
      sportsNews: 'Oduu Ispoortii',
      businessNews: 'Oduu Daldalaa',
      footerDesc: "Oduu amanamaa addunyaa guutuu irraa, sa'aatii 24 keessatti dhiyeessina.",
      footerQuickLinks: 'Geessituu Saffisaa',
      footerAbout: "Waa'ee Keenya",
      footerContact: 'Nu Qunnamaa',
      footerPrivacy: 'Imaammata Mateenyaa',
      footerCategories: 'Gosoota',
      footerDomestic: 'Biyya Keessaa',
      footerInternational: 'Idil-addunyaa',
      footerSport: 'Ispoortii',
      footerBusiness: 'Daldala',
      footerCopyright: '© 2026 HUTimes. Mirga hundi eegamaadha.',
      noNews: 'Oduun hin argamne.',
      pageTitle: 'HUTimes - Oduu Amantaa'
    }
  };

  function getCategoryTitle(category, lang) {
    const t = translations[lang];
    const titles = {
      'all': t.latestNews,
      'domestic': t.domesticNews,
      'international': t.internationalNews,
      'sport': t.sportsNews,
      'business': t.businessNews
    };
    return titles[category] || t.latestNews;
  }

  function applyTranslations(lang) {
    const t = translations[lang];

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    document.getElementById('navAll').textContent = t.allNews;
    document.getElementById('navDomestic').textContent = t.domestic;
    document.getElementById('navInternational').textContent = t.international;
    document.getElementById('navSport').textContent = t.sport;
    document.getElementById('navBusiness').textContent = t.business;

    searchInput.placeholder = t.searchPlaceholder;
    document.getElementById('topStoriesLabel').textContent = t.topStories;
    categoryTitle.textContent = getCategoryTitle(activeCategory, lang);

    document.getElementById('footerDesc').textContent = t.footerDesc;
    document.getElementById('footerQuickLinks').textContent = t.footerQuickLinks;
    document.getElementById('footerAbout').textContent = t.footerAbout;
    document.getElementById('footerContact').textContent = t.footerContact;
    document.getElementById('footerPrivacy').textContent = t.footerPrivacy;
    document.getElementById('footerCategories').textContent = t.footerCategories;
    document.getElementById('footerDomestic').textContent = t.footerDomestic;
    document.getElementById('footerInternational').textContent = t.footerInternational;
    document.getElementById('footerSport').textContent = t.footerSport;
    document.getElementById('footerBusiness').textContent = t.footerBusiness;
    document.getElementById('footerCopyright').textContent = t.footerCopyright;
  }

  window.addEventListener('scroll', function() {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      scrollHeader.classList.add('hidden');
    } else {
      scrollHeader.classList.remove('hidden');
    }
    lastScrollY = currentScrollY;
  });

  async function fetchNews(lang) {
    try {
      const response = await fetch('data/news_' + lang + '.json');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      const newsData = data.news || data;
      return newsData.sort(function(a, b) {
        return b.id - a.id;
      });
    } catch (error) {
      console.error('Error loading news:', error.message);
      return [];
    }
  }

  function renderHighlight(newsArray) {
    if (!highlightGrid) return;
    const topNews = newsArray.slice(0, 3);
    loadingHighlight.style.display = 'none';

    highlightGrid.innerHTML = topNews.map(function(item) {
      return '<article class="highlight-card" data-id="' + item.id + '">' +
        '<img src="' + item.imageUrl + '" alt="' + item.title + '" loading="lazy">' +
        '<div class="highlight-content">' +
        '<h3 class="highlight-title">' + item.title + '</h3>' +
        '<p class="highlight-desc">' + item.description + '</p>' +
        '<div class="highlight-date">' + item.date + '</div>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function renderNewsGrid(newsArray) {
    if (!newsGrid) return;
    loadingNews.style.display = 'none';

    if (newsArray.length === 0) {
      newsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">' + translations[currentLanguage].noNews + '</p>';
      return;
    }

    newsGrid.innerHTML = newsArray.map(function(item) {
      return '<article class="news-card" data-id="' + item.id + '">' +
        '<img src="' + item.imageUrl + '" alt="' + item.title + '" loading="lazy">' +
        '<div class="card-content">' +
        '<h3 class="card-title">' + item.title + '</h3>' +
        '<p class="card-desc">' + item.description + '</p>' +
        '<div class="card-date">' + item.date + '</div>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  function filterAndRender() {
    var filtered = allNews.slice();

    if (activeCategory !== 'all') {
      filtered = filtered.filter(function(item) {
        return item.category === activeCategory;
      });
    }

    if (searchQuery.trim()) {
      var query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(function(item) {
        return item.title.toLowerCase().indexOf(query) !== -1;
      });
    }

    categoryTitle.textContent = getCategoryTitle(activeCategory, currentLanguage);
    renderNewsGrid(filtered);
  }

  async function loadLanguage(lang) {
    currentLanguage = lang;
    applyTranslations(lang);

    loadingNews.style.display = 'flex';
    loadingHighlight.style.display = 'flex';
    newsGrid.innerHTML = '';
    highlightGrid.innerHTML = '';

    allNews = await fetchNews(lang);
    renderHighlight(allNews);
    filterAndRender();
  }

  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      navLinks.forEach(function(l) {
        l.classList.remove('active');
      });
      link.classList.add('active');
      activeCategory = link.dataset.category;
      filterAndRender();
    });
  });

  var searchTimeout;
  searchInput.addEventListener('input', function(e) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(function() {
      searchQuery = e.target.value;
      filterAndRender();
    }, 300);
  });

  langSelect.addEventListener('change', function(e) {
    loadLanguage(e.target.value);
  });

  document.addEventListener('click', function(e) {
    var card = e.target.closest('.news-card, .highlight-card');
    if (card && card.dataset.id) {
      window.location.href = 'article.html?id=' + card.dataset.id + '&lang=' + currentLanguage;
    }
  });

  loadLanguage('en');

})();
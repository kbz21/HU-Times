// main.js - Main page functionality with scroll behavior and translations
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

  // Translation strings
  const translations = {
    en: {
      admin: 'Admin',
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
      footerCopyright: '\u00a9 2026 HUTimes. All rights reserved.',
      noNews: 'No news found.',
      pageTitle: 'HUTimes - News That Matters'
    },
    am: {
      admin: 'አስተዳደር',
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
      footerCopyright: '\u00a9 2026 HUTimes. ሁሉም መብቶች የተጠበቁ ናቸው።',
      noNews: 'ምንም ዜና አልተገኘም።',
      pageTitle: 'HUTimes - ዜና ማዕከል'
    },
    or: {
      admin: 'Admin',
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
      footerDesc: 'Oduu amanamaa addunyaa guutuu irraa, sa\'aatii 24 keessatti dhiyeessina.',
      footerQuickLinks: 'Geessituu Saffisaa',
      footerAbout: 'Waa\'ee Keenya',
      footerContact: 'Nu Qunnamaa',
      footerPrivacy: 'Imaammata Mateenyaa',
      footerCategories: 'Gosoota',
      footerDomestic: 'Biyya Keessaa',
      footerInternational: 'Idil-addunyaa',
      footerSport: 'Ispoortii',
      footerBusiness: 'Daldala',
      footerCopyright: '\u00a9 2026 HUTimes. Mirga hundi eegamaadha.',
      noNews: 'Oduun hin argamne.',
      pageTitle: 'HUTimes - Oduu Amantaa'
    }
  };

  // Category display names mapping
  function getCategoryDisplayName(category, lang) {
    const t = translations[lang];
    const categoryNames = {
      'all': t.allNews,
      'domestic': t.domestic,
      'international': t.international,
      'sport': t.sport,
      'business': t.business
    };
    return categoryNames[category] || category;
  }

  function getCategoryTitleName(category, lang) {
    const t = translations[lang];
    const categoryTitles = {
      'all': t.latestNews,
      'domestic': t.domesticNews,
      'international': t.internationalNews,
      'sport': t.sportsNews,
      'business': t.businessNews
    };
    return categoryTitles[category] || t.latestNews;
  }

  // Apply translations to UI elements
  function applyTranslations(lang) {
    const t = translations[lang];
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update page title
    document.title = t.pageTitle;
    
    // Admin link
    const adminLink = document.getElementById('adminLink');
    if (adminLink) adminLink.textContent = t.admin;
    
    // Navigation items
    const navAll = document.getElementById('navAll');
    const navDomestic = document.getElementById('navDomestic');
    const navInternational = document.getElementById('navInternational');
    const navSport = document.getElementById('navSport');
    const navBusiness = document.getElementById('navBusiness');
    
    if (navAll) navAll.textContent = t.allNews;
    if (navDomestic) navDomestic.textContent = t.domestic;
    if (navInternational) navInternational.textContent = t.international;
    if (navSport) navSport.textContent = t.sport;
    if (navBusiness) navBusiness.textContent = t.business;
    
    // Search placeholder
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;
    
    // Top stories label
    const topStoriesLabel = document.getElementById('topStoriesLabel');
    if (topStoriesLabel) topStoriesLabel.textContent = t.topStories;
    
    // Category title
    if (categoryTitle) {
      categoryTitle.textContent = getCategoryTitleName(activeCategory, lang);
    }
    
    // Footer translations
    const footerDesc = document.getElementById('footerDesc');
    const footerQuickLinks = document.getElementById('footerQuickLinks');
    const footerAbout = document.getElementById('footerAbout');
    const footerContact = document.getElementById('footerContact');
    const footerPrivacy = document.getElementById('footerPrivacy');
    const footerCategories = document.getElementById('footerCategories');
    const footerDomestic = document.getElementById('footerDomestic');
    const footerInternational = document.getElementById('footerInternational');
    const footerSport = document.getElementById('footerSport');
    const footerBusiness = document.getElementById('footerBusiness');
    const footerCopyright = document.getElementById('footerCopyright');
    
    if (footerDesc) footerDesc.textContent = t.footerDesc;
    if (footerQuickLinks) footerQuickLinks.textContent = t.footerQuickLinks;
    if (footerAbout) footerAbout.textContent = t.footerAbout;
    if (footerContact) footerContact.textContent = t.footerContact;
    if (footerPrivacy) footerPrivacy.textContent = t.footerPrivacy;
    if (footerCategories) footerCategories.textContent = t.footerCategories;
    if (footerDomestic) footerDomestic.textContent = t.footerDomestic;
    if (footerInternational) footerInternational.textContent = t.footerInternational;
    if (footerSport) footerSport.textContent = t.footerSport;
    if (footerBusiness) footerBusiness.textContent = t.footerBusiness;
    if (footerCopyright) footerCopyright.textContent = t.footerCopyright;
  }

  // Scroll behavior - hide nav and search when scrolling down, show when scrolling up
  window.addEventListener('scroll', function() {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling down
      if (scrollHeader) scrollHeader.classList.add('hidden');
    } else {
      // Scrolling up
      if (scrollHeader) scrollHeader.classList.remove('hidden');
    }
    
    lastScrollY = currentScrollY;
  });

  // Generate fallback news data
  function generateFallbackNews(lang) {
    const categories = ['domestic', 'international', 'sport', 'business'];
    const images = [
      'https://picsum.photos/400/300?random=1',
      'https://picsum.photos/400/300?random=2',
      'https://picsum.photos/400/300?random=3',
      'https://picsum.photos/400/300?random=4',
      'https://picsum.photos/400/300?random=5',
      'https://picsum.photos/400/300?random=6',
      'https://picsum.photos/400/300?random=7',
      'https://picsum.photos/400/300?random=8'
    ];

    const news = [];
    const t = translations[lang];
    
    if (lang === 'en') {
      const titles = [
        'Global Markets Rally as Tech Stocks Surge',
        'Peace Talks Resume in Long-standing Conflict',
        'Breakthrough in Renewable Energy Storage',
        'Historic Election Results Reshape Political Landscape',
        'Olympic Champions Return to Victory Parade',
        'New Economic Policy Aims to Boost Small Business',
        'Climate Summit Reaches Landmark Agreement',
        'Innovation in Healthcare: AI Diagnoses Diseases',
        'Space Mission Discovers Earth-like Planet',
        'Cultural Festival Celebrates Diversity Worldwide',
        'Trade Deal Signed Between Major Economies',
        'Revolutionary Transportation System Unveiled',
        'Education Reform Promises Equal Opportunities',
        'Wildlife Conservation Efforts Show Success',
        'Tech Giants Announce Major Collaboration',
        'Sports League Expansion Creates New Teams',
        'Banking Sector Embraces Digital Transformation',
        'Agricultural Innovation Addresses Food Security',
        'Tourism Industry Sees Record Growth Numbers',
        'Scientific Discovery Changes Understanding of Physics',
        'Local Communities Win Environmental Battle',
        'Fashion Industry Shifts to Sustainable Practices'
      ];
      
      for (let i = 0; i < 22; i++) {
        const category = categories[i % 4];
        const catName = getCategoryDisplayName(category, lang);
        news.push({
          id: i + 1,
          title: titles[i],
          description: 'Latest updates and in-depth analysis on ' + catName + ' developments. Our correspondents bring you comprehensive coverage.',
          fullText: 'This is the complete article about the ' + catName + ' developments. The story continues to unfold as experts weigh in on the implications.\n\nAccording to sources close to the matter, significant progress has been made in recent days. Analysts suggest that this could mark a turning point in how we approach these challenges.\n\nStay tuned to HUTimes for continuing coverage and expert analysis on this developing story.',
          category: category,
          imageUrl: images[i % images.length] + '&sig=' + i,
          date: new Date(Date.now() - i * 86400000).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric'
          })
        });
      }
    } else if (lang === 'am') {
      for (let i = 0; i < 22; i++) {
        const category = categories[i % 4];
        const catName = getCategoryDisplayName(category, lang);
        news.push({
          id: i + 1,
          title: 'አርዕስት ' + (i + 1) + ': የ' + catName + ' ዜና - ሁታይምስ',
          description: 'ስለ ' + catName + ' ወቅታዊ መረጃ እና ትንተና። ዘጋቢዎቻችን አዳዲስ ዝመናዎችን ያቀርባሉ።',
          fullText: 'ይህ ስለ ' + catName + ' ዝርዝር መረጃ የያዘ ሙሉ ዘገባ ነው። ባለሙያዎች እንደሚሉት ከሆነ ይህ ትልቅ ለውጥ ሊያመጣ ይችላል።\n\nለተጨማሪ መረጃ ከHUTimes ጋር ይጠብቁ።',
          category: category,
          imageUrl: images[i % images.length] + '&lang=am&sig=' + i,
          date: 'የካቲት ' + (i + 10) + ', 2017'
        });
      }
    } else if (lang === 'or') {
      for (let i = 0; i < 22; i++) {
        const category = categories[i % 4];
        const catName = getCategoryDisplayName(category, lang);
        news.push({
          id: i + 1,
          title: 'Mata duree ' + (i + 1) + ': Oduu ' + catName + ' - HUTimes',
          description: 'Odeeffannoo fi xiinxala ' + catName + ' irratti. Gabaabsonni keenya odeeffannoo haaraa dhiyeessu.',
          fullText: 'Kun gabaasa guutuu waa\'ee ' + catName + ' bal\'inaan ibsuudha. Ogeeyyiin akka jedhanitti kun jijjiirama guddaa fiduu danda\'a.\n\nOdeeffannoo dabalataaf HUTimes wajjin turaa.',
          category: category,
          imageUrl: images[i % images.length] + '&lang=or&sig=' + i,
          date: 'Guraandhala ' + (i + 5) + ', 2017'
        });
      }
    }
    
    return news.sort(function(a, b) {
      return b.id - a.id;
    });
  }

  // Fetch news from JSON file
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
      console.warn('Using fallback data:', error.message);
      return generateFallbackNews(lang);
    }
  }

  // Render highlight section
  function renderHighlight(newsArray) {
    if (!highlightGrid) return;
    
    const topNews = newsArray.slice(0, 3);
    if (loadingHighlight) loadingHighlight.style.display = 'none';
    
    highlightGrid.innerHTML = topNews.map(function(item) {
      return '' +
        '<article class="highlight-card" data-id="' + item.id + '">' +
          '<img src="' + item.imageUrl + '" alt="' + item.title + '" loading="lazy">' +
          '<div class="highlight-content">' +
            '<h3 class="highlight-title">' + item.title + '</h3>' +
            '<p class="highlight-desc">' + item.description + '</p>' +
            '<div class="highlight-date">' + item.date + '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  // Render news grid
  function renderNewsGrid(newsArray) {
    if (!newsGrid) return;
    if (loadingNews) loadingNews.style.display = 'none';
    
    const t = translations[currentLanguage];
    
    if (newsArray.length === 0) {
      newsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">' + t.noNews + '</p>';
      return;
    }
    
    newsGrid.innerHTML = newsArray.map(function(item) {
      return '' +
        '<article class="news-card" data-id="' + item.id + '">' +
          '<img src="' + item.imageUrl + '" alt="' + item.title + '" loading="lazy">' +
          '<div class="card-content">' +
            '<h3 class="card-title">' + item.title + '</h3>' +
            '<p class="card-desc">' + item.description + '</p>' +
            '<div class="card-date">' + item.date + '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  // Filter and render news
  function filterAndRender() {
    var filtered = allNews.slice();
    
    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(function(item) {
        return item.category === activeCategory;
      });
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      var query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(function(item) {
        return item.title.toLowerCase().indexOf(query) !== -1;
      });
    }
    
    // Update category title
    if (categoryTitle) {
      categoryTitle.textContent = getCategoryTitleName(activeCategory, currentLanguage);
    }
    
    renderNewsGrid(filtered);
  }

  // Load language
  async function loadLanguage(lang) {
    currentLanguage = lang;
    
    // Apply UI translations
    applyTranslations(lang);
    
    // Show loading spinners
    if (loadingNews) loadingNews.style.display = 'flex';
    if (loadingHighlight) loadingHighlight.style.display = 'flex';
    if (newsGrid) newsGrid.innerHTML = '';
    if (highlightGrid) highlightGrid.innerHTML = '';
    
    // Fetch and render news
    allNews = await fetchNews(lang);
    renderHighlight(allNews);
    filterAndRender();
  }

  // Category navigation click handlers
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

  // Search input with debounce
  var searchTimeout;
  if (searchInput) {
    searchInput.addEventListener('input', function(e) {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(function() {
        searchQuery = e.target.value;
        filterAndRender();
      }, 300);
    });
  }

  // Language switcher
  if (langSelect) {
    langSelect.addEventListener('change', function(e) {
      var newLang = e.target.value;
      loadLanguage(newLang);
    });
  }

  // Card click navigation to article detail page
  document.addEventListener('click', function(e) {
    var card = e.target.closest('.news-card, .highlight-card');
    if (card && card.dataset.id) {
      window.location.href = 'article.html?id=' + card.dataset.id + '&lang=' + currentLanguage;
    }
  });

  // Initial load
  loadLanguage('en');

})();
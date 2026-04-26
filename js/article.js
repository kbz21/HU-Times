// article.js - Article detail page functionality
(function() {
  'use strict';

  const urlParams = new URLSearchParams(window.location.search);
  const articleId = urlParams.get('id');
  const lang = urlParams.get('lang') || 'en';

  const articleLoading = document.getElementById('articleLoading');
  const articleDetail = document.getElementById('articleDetail');
  const articleImage = document.getElementById('articleImage');
  const articleCategory = document.getElementById('articleCategory');
  const articleTitle = document.getElementById('articleTitle');
  const articleDate = document.getElementById('articleDate');
  const articleDescription = document.getElementById('articleDescription');
  const articleFullText = document.getElementById('articleFullText');
  const langSelect = document.getElementById('languageSelect');

  if (langSelect) {
    langSelect.value = lang;
  }

  function generateFallbackNews(lang) {
    const categories = ['domestic', 'international', 'sport', 'business'];
    const images = [
      'https://picsum.photos/800/400?random=1',
      'https://picsum.photos/800/400?random=2',
      'https://picsum.photos/800/400?random=3',
    ];
    const news = [];
    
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
        news.push({
          id: i + 1,
          title: titles[i],
          description: `Latest updates on ${category} developments.`,
          fullText: `Full article about ${category}. This is the complete story with all details.\n\nThe implications are significant according to experts.`,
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
        news.push({
          id: i + 1,
          title: `አርዕስት ${i + 1}: የ${category} ዜና`,
          description: `ስለ ${category} ዝርዝር መረጃ።`,
          fullText: `ሙሉ ዘገባ ስለ ${category}።`,
          category: category,
          imageUrl: images[i % images.length] + '&sig=' + i,
          date: `የካቲት ${i + 10}, 2017`
        });
      }
    } else if (lang === 'or') {
      for (let i = 0; i < 22; i++) {
        const category = categories[i % 4];
        news.push({
          id: i + 1,
          title: `Mata duree ${i + 1}: Oduu ${category}`,
          description: `Odeeffannoo ${category} irratti.`,
          fullText: `Gabaasa guutuu ${category}.`,
          category: category,
          imageUrl: images[i % images.length] + '&sig=' + i,
          date: `Guraandhala ${i + 5}, 2017`
        });
      }
    }
    
    return news;
  }

  async function fetchNews(lang) {
    try {
      const response = await fetch(`data/news_${lang}.json`);
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      return data.news || data;
    } catch (error) {
      console.warn('Using fallback data');
      return generateFallbackNews(lang);
    }
  }

  async function loadArticle() {
    if (!articleId) {
      showError('No article specified');
      return;
    }

    try {
      const news = await fetchNews(lang);
      const article = news.find(item => item.id === parseInt(articleId));
      
      if (article) {
        displayArticle(article);
      } else {
        showError('Article not found');
      }
    } catch (error) {
      showError('Failed to load article');
    }
  }

  function displayArticle(article) {
    articleLoading.style.display = 'none';
    articleDetail.style.display = 'block';
    
    articleImage.src = article.imageUrl;
    articleImage.alt = article.title;
    articleCategory.textContent = article.category;
    articleTitle.textContent = article.title;
    articleDate.textContent = `Published: ${article.date}`;
    articleDescription.textContent = article.description;
    articleFullText.innerHTML = article.fullText.replace(/\n/g, '<br><br>');
    
    document.title = `${article.title} - HUTimes`;
  }

  function showError(message) {
    articleLoading.style.display = 'none';
    articleDetail.style.display = 'block';
    articleDetail.innerHTML = `
      <div style="padding:60px;text-align:center;">
        <p style="font-size:1.2rem;color:var(--text-muted);">${message}</p>
        <a href="index.html" style="color:var(--primary);margin-top:20px;display:inline-block;">Return to homepage</a>
      </div>
    `;
  }

  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      window.location.href = `article.html?id=${articleId}&lang=${e.target.value}`;
    });
  }

  loadArticle();
})();

(function() {
  'use strict';

  const urlParams = new URLSearchParams(window.location.search);
  const articleId = urlParams.get('id');
  const lang = urlParams.get('lang') || 'en';

  const articleLoading = document.getElementById('articleLoading');
  const articleDetail = document.getElementById('articleDetail');
  const articleImage = document.getElementById('articleImage');
  const articleTitle = document.getElementById('articleTitle');
  const articleDate = document.getElementById('articleDate');
  const articleDescription = document.getElementById('articleDescription');
  const articleFullText = document.getElementById('articleFullText');
  const langSelect = document.getElementById('languageSelect');
  const backText = document.getElementById('backText');

 
  const translations = {
    en: { back: 'Back to News', notFound: 'Article not found.', returnHome: 'Return to homepage' },
    am: { back: 'ወደ ዜናዎች ተመለስ', notFound: 'ጽሑፉ አልተገኘም።', returnHome: 'ወደ መነሻ ገፅ ተመለስ' },
    or: { back: 'Oduutti Deebi\'i', notFound: 'Barreeffamni hin argamne.', returnHome: 'Fuula jalqabaatti deebi\'i' }
  };

  
  if (langSelect) {
    langSelect.value = lang;
  }

 
  function applyTranslations(language) {
    const t = translations[language] || translations.en;
    if (backText) backText.textContent = t.back;
  }

  applyTranslations(lang);
  
  document.body.style.paddingTop = '80px';

  async function fetchNews(language) {
    try {
      const response = await fetch('./data/news_' + language + '.json');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      return data.news || data;
    } catch (error) {
      console.error('Error loading article:', error.message);
      return [];
    }
  }

 
  async function loadArticle() {
    if (!articleId) {
      showError('No article specified.');
      return;
    }

    try {
      const news = await fetchNews(lang);
      const article = news.find(function(item) {
        return item.id === parseInt(articleId);
      });

      if (article) {
        displayArticle(article);
      } else {
        showError(translations[lang].notFound);
      }
    } catch (error) {
      showError('Failed to load article.');
    }
  }


  function displayArticle(article) {
    articleLoading.style.display = 'none';
    articleDetail.style.display = 'block';

    articleImage.src = article.imageUrl;
    articleImage.alt = article.title;
    articleTitle.textContent = article.title;
    articleDate.textContent = article.date;
    articleDescription.textContent = article.description;
    articleFullText.innerHTML = article.fullText.replace(/\n/g, '<br><br>');
    document.title = article.title + ' - HUTimes';
  }


  function showError(message) {
    articleLoading.style.display = 'none';
    articleDetail.style.display = 'block';
    articleDetail.innerHTML = '<div style="padding:60px;text-align:center;">' +
      '<p style="font-size:1.2rem;color:var(--text-muted);margin-bottom:20px;">' + message + '</p>' +
      '<a href="index.html" style="color:var(--primary);font-weight:600;">' + translations[lang].returnHome + '</a>' +
      '</div>';
  }

  if (langSelect) {
    langSelect.addEventListener('change', function(e) {
      const newLang = e.target.value;
      window.location.href = 'article.html?id=' + articleId + '&lang=' + newLang;
    });
  }

  loadArticle();
//by kb
})();

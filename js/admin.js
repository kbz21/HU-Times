
(function() {
  'use strict';

  const form = document.getElementById('newsForm');
  const successMessage = document.getElementById('successMessage');

  document.body.style.paddingTop = '80px';

  const fields = {
    title: document.getElementById('title'),
    description: document.getElementById('description'),
    fullText: document.getElementById('fullText'),
    category: document.getElementById('category'),
    imageUrl: document.getElementById('imageUrl'),
    date: document.getElementById('date'),
    language: document.getElementById('language')
  };

  const errors = {
    title: document.getElementById('titleError'),
    description: document.getElementById('descriptionError'),
    fullText: document.getElementById('fullTextError'),
    category: document.getElementById('categoryError'),
    imageUrl: document.getElementById('imageUrlError'),
    date: document.getElementById('dateError'),
    language: document.getElementById('languageError')
  };

  function clearErrors() {
    for (const key in errors) {
      if (errors[key]) errors[key].textContent = '';
    }
    successMessage.style.display = 'none';
  }

  function showError(fieldName, message) {
    if (errors[fieldName]) {
      errors[fieldName].textContent = message;
    }
  }

  function validateForm() {
    clearErrors();
    let isValid = true;

    if (!fields.title.value.trim()) {
      showError('title', 'Title is required');
      isValid = false;
    }

    if (!fields.description.value.trim()) {
      showError('description', 'Description is required');
      isValid = false;
    } else if (fields.description.value.trim().length < 10) {
      showError('description', 'Description must be at least 10 characters');
      isValid = false;
    }

    if (!fields.fullText.value.trim()) {
      showError('fullText', 'Full text is required');
      isValid = false;
    } else if (fields.fullText.value.trim().length < 20) {
      showError('fullText', 'Full text must be at least 20 characters');
      isValid = false;
    }

    if (!fields.category.value) {
      showError('category', 'Please select a category');
      isValid = false;
    }

    if (!fields.imageUrl.value.trim()) {
      showError('imageUrl', 'Image URL is required');
      isValid = false;
    } else {
      try {
        new URL(fields.imageUrl.value);
      } catch (e) {
        showError('imageUrl', 'Please enter a valid URL');
        isValid = false;
      }
    }

    if (!fields.date.value) {
      showError('date', 'Date is required');
      isValid = false;
    }

    if (!fields.language.value) {
      showError('language', 'Please select a language');
      isValid = false;
    }

    return isValid;
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (validateForm()) {
      successMessage.style.display = 'flex';
      form.reset();
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      setTimeout(function() {
        successMessage.style.display = 'none';
      }, 4000);
    }
  });

  // Clear success message on input
  for (const key in fields) {
    if (fields[key]) {
      fields[key].addEventListener('input', function() {
        if (successMessage.style.display === 'flex') {
          successMessage.style.display = 'none';
        }
      });
    }
  }

})();
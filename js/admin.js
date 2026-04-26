// admin.js - Admin panel functionality
(function() {
  'use strict';

  const form = document.getElementById('newsForm');
  const successMessage = document.getElementById('successMessage');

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
    Object.values(errors).forEach(error => {
      if (error) error.textContent = '';
    });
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
      successMessage.style.display = 'block';
      form.reset();
      
      setTimeout(() => {
        successMessage.style.display = 'none';
      }, 5000);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  Object.values(fields).forEach(field => {
    if (field) {
      field.addEventListener('input', () => {
        if (successMessage.style.display === 'block') {
          successMessage.style.display = 'none';
        }
      });
    }
  });
})();
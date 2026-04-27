
(function() {
  'use strict';

  const CORRECT_USERNAME = 'admin';
  const CORRECT_PASSWORD = '1234';

  const form = document.getElementById('loginForm');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const usernameError = document.getElementById('usernameError');
  const passwordError = document.getElementById('passwordError');
  const errorMessage = document.getElementById('errorMessage');

 
  document.body.style.paddingTop = '80px';

  function clearErrors() {
    usernameError.textContent = '';
    passwordError.textContent = '';
    errorMessage.style.display = 'none';
  }

  function setError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
  }

  function validateForm() {
    clearErrors();
    let isValid = true;

    if (!usernameInput.value.trim()) {
      setError(usernameError, 'Username is required');
      usernameInput.focus();
      isValid = false;
    }

    if (!passwordInput.value.trim()) {
      setError(passwordError, 'Password is required');
      if (isValid) passwordInput.focus();
      isValid = false;
    }

    return isValid;
  }

  function showLoginError() {
    errorMessage.textContent = 'Invalid username or password. Please try again.';
    errorMessage.style.display = 'block';
    passwordInput.value = '';
    passwordInput.focus();
    
    
    errorMessage.style.animation = 'none';
    errorMessage.offsetHeight;
    errorMessage.style.animation = 'shake 0.5s ease';
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
      
      window.location.href = 'admin.html';
    } else {
      showLoginError();
    }
  });

 
  usernameInput.addEventListener('input', function() {
    if (usernameError.textContent) {
      usernameError.textContent = '';
    }
    if (errorMessage.style.display === 'block') {
      errorMessage.style.display = 'none';
    }
  });

  passwordInput.addEventListener('input', function() {
    if (passwordError.textContent) {
      passwordError.textContent = '';
    }
    if (errorMessage.style.display === 'block') {
      errorMessage.style.display = 'none';
    }
  });

})();
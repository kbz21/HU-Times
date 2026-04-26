// login.js - Login page functionality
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

  function clearErrors() {
    usernameError.textContent = '';
    passwordError.textContent = '';
    errorMessage.style.display = 'none';
  }

  function validateForm() {
    clearErrors();
    let isValid = true;

    if (!usernameInput.value.trim()) {
      usernameError.textContent = 'Username is required';
      isValid = false;
    }

    if (!passwordInput.value.trim()) {
      passwordError.textContent = 'Password is required';
      isValid = false;
    }

    return isValid;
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
      errorMessage.style.display = 'block';
      errorMessage.textContent = 'Invalid username or password. Please try again.';
      passwordInput.value = '';
      passwordInput.focus();
    }
  });

  usernameInput.addEventListener('input', clearErrors);
  passwordInput.addEventListener('input', clearErrors);
})();
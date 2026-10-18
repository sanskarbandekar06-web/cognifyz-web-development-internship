/**
 * ==============================================================================
 * COGNIFYZ TECHNOLOGIES INTERNSHIP — LEVEL 1, TASK 1: HTML & CSS
 * Script: script.js
 * Purpose: Client-side form handling and accessible feedback (simulation mode).
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Select Form Elements
  const form = document.getElementById('subscribeForm');
  const emailInput = document.getElementById('subscriberEmail');
  const feedbackMessage = document.getElementById('formFeedback');
  const submitButton = document.getElementById('submitBtn');

  if (!form || !emailInput || !feedbackMessage || !submitButton) {
    return;
  }

  // Regex pattern for standard email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Helper function to render feedback
   * @param {string} message
   * @param {'success' | 'error'} type
   */
  function showFeedback(message, type) {
    feedbackMessage.textContent = message;
    feedbackMessage.className = `form-feedback is-visible ${type}`;

    if (type === 'error') {
      emailInput.classList.add('is-invalid');
      emailInput.classList.remove('is-valid');
      emailInput.focus();
    } else {
      emailInput.classList.remove('is-invalid');
      emailInput.classList.add('is-valid');
    }
  }

  /**
   * Helper function to clear feedback
   */
  function clearFeedback() {
    feedbackMessage.textContent = '';
    feedbackMessage.className = 'form-feedback';
    emailInput.classList.remove('is-invalid');
    emailInput.classList.remove('is-valid');
  }

  // 2. Form Submission Handler
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailValue = emailInput.value.trim();

    // Check 1: Empty input check
    if (!emailValue) {
      showFeedback('Please enter your email address to continue.', 'error');
      return;
    }

    // Check 2: Format check
    if (!emailRegex.test(emailValue)) {
      showFeedback('Please enter a valid email format (e.g., student@university.edu).', 'error');
      return;
    }

    // 3. Client-Side Simulation Response (no fake external service claim)
    submitButton.disabled = true;
    const originalText = submitButton.innerHTML;
    submitButton.textContent = 'Processing...';

    setTimeout(() => {
      showFeedback(`Input verified (${emailValue}). Form submission demonstrated successfully.`, 'success');
      form.reset();
      submitButton.disabled = false;
      submitButton.innerHTML = originalText;

      // Clear the message after 6 seconds
      setTimeout(() => {
        clearFeedback();
      }, 6000);
    }, 350);
  });

  // 3. Clear errors dynamically as the user types
  emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('is-invalid')) {
      clearFeedback();
    }
  });
});

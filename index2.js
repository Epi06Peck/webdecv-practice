// DOM References
const form = document.getElementById('registration-form');
const emailInput = document.getElementById('user-email');
const passwordInput = document.getElementById('user-password');
const emailErrorDiv = document.getElementById('email-error');
const passwordErrorDiv = document.getElementById('password-error');
const formMessageDiv = document.getElementById('form-message');

// Constants for Validation
const MIN_PASSWORD_LENGTH = 8;
const EMAIL_SYMBOL = '@';

/**
 * Handles the form submission and performs client-side validation.
 * @param {Event} e - The submission event object.
 */
form.addEventListener('submit', function(e) {
    // 1. Prevent default submission
    e.preventDefault();

    // 2. Clear previous errors/messages
    emailErrorDiv.textContent = '';
    passwordErrorDiv.textContent = '';
    formMessageDiv.textContent = '';
    emailInput.classList.remove('input-error');
    
    let isValid = true; // Flag to track overall validity
    
    const emailValue = emailInput.value;
    const passwordValue = passwordInput.value;

    // --- IMPLEMENT EMAIL VALIDATION LOGIC ---
    // Requirement: Must contain the @ symbol.
    if (!emailValue.includes(EMAIL_SYMBOL)) {
        // Implement error display (textContent) and styling (classList.add)
        isValid = false;
    }

    // --- IMPLEMENT PASSWORD VALIDATION LOGIC ---
    // Requirement: Must be at least 8 characters long.
    if (passwordValue.length < MIN_PASSWORD_LENGTH) {
        // Implement error display (textContent)
        isValid = false;
    }

    // --- SUCCESS/FAILURE RESULT ---
    if (isValid) {
        // Implement success message display
        formMessageDiv.textContent = 'Success! Registration data processed.';
        formMessageDiv.classList.add('success-message');
    } else {
        // Optional: Display a general failure message if desired
    }
});
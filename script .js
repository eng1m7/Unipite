document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signup-form');
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const termsCheckbox = document.getElementById('terms-agree');
    const togglePassword = document.getElementById('togglePassword');
    const toggleConfirmPassword = document.getElementById('toggleConfirmPassword'); // العنصر الجديد

    // وظيفة عامة لتبديل رؤية كلمة المرور
    const toggleVisibility = (inputElement, iconElement) => {
        const type = inputElement.getAttribute('type') === 'password' ? 'text' : 'password';
        inputElement.setAttribute('type', type);
        iconElement.classList.toggle('fa-eye');
        iconElement.classList.toggle('fa-eye-slash');
    };

    // تطبيق وظيفة التبديل على حقل كلمة المرور الأصلي
    if (togglePassword) {
        togglePassword.addEventListener('click', () => toggleVisibility(passwordInput, togglePassword));
    }
    
    // تطبيق وظيفة التبديل على حقل تأكيد كلمة المرور الجديد
    if (toggleConfirmPassword) {
        toggleConfirmPassword.addEventListener('click', () => toggleVisibility(confirmPasswordInput, toggleConfirmPassword));
    }


    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // (Validation checks remain the same)
        if (fullNameInput.value.trim() === '') {
            alert('Please enter your full name.');
            return;
        }

        if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
            alert('Please enter a valid email address.');
            return;
        }

        if (passwordInput.value.trim() === '') {
            alert('Please enter a password.');
            return;
        }

        if (confirmPasswordInput.value.trim() === '') {
            alert('Please confirm your password.');
            return;
        }

        // Check if passwords match
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert('Passwords do not match. Please try again.');
            return;
        }

        if (!termsCheckbox.checked) {
            alert('You must agree to the terms and privacy policy to continue.');
            return;
        }

        alert('Sign-up successful! (This is a demo)');
    });

    function isValidEmail(email) {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});

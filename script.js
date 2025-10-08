const passwordInput = document.getElementById('login-pass');
const toggleEye = document.querySelector('.fa-eye-slash');

toggleEye.addEventListener('click', () => {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text'; 
        toggleEye.classList.remove('fa-eye-slash');
        toggleEye.classList.add('fa-eye'); 
    } else {
        passwordInput.type = 'password'; 
        toggleEye.classList.remove('fa-eye');
        toggleEye.classList.add('fa-eye-slash');
    }
});


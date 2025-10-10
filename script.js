const passwordInput = document.getElementById('password');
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
const inputs = document.querySelectorAll('.login-input');

inputs.forEach(input => {
    if(input.value.trim() !== '') {
        input.nextElementSibling.style.top = '-20px';
        input.nextElementSibling.style.fontSize = '0.75rem';
    }

    input.addEventListener('focus', () => {
        input.nextElementSibling.style.top = '-20px';
        input.nextElementSibling.style.fontSize = '0.75rem';
    });

    input.addEventListener('blur', () => {
        if(input.value.trim() === '') {
            input.nextElementSibling.style.top = '10px';
            input.nextElementSibling.style.fontSize = '1rem';
        }
    });
});




const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    username.trim();
    password.trim();

    if (!username==='' || !password==='') {
        alert(' please fill in all fields ⚠️');
        return;
    }
    
    fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.status === 'no_user') {
            alert(' account not found. please register first ❌');
        } else if (data.status === 'wrong_pass') {
            alert(' wrong password , please try again ⚠️');
        } else if (data.status === 'success') {
            alert(' seecessfully logged in ✅');
            
        }else if (data.status === 'missing_fields') {
            alert(' please fill in all fields ⚠️');
        }
        else {
            alert('unexpected error occurred ❌');
        }
    })
    .catch(() => alert(' server error occurred ❌'));
});


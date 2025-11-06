/* ========================================
   PART 1: Light/Dark Mode Toggle
   ======================================== */
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeStatus = document.getElementById('themeStatus');

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.body.classList.contains('dark') ? 'dark' : 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
});

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark');
        themeToggleBtn.textContent = 'Switch to Light Mode';
        themeStatus.textContent = 'Current: Dark Mode';
    } else {
        document.body.classList.remove('dark');
        themeToggleBtn.textContent = 'Switch to Dark Mode';
        themeStatus.textContent = 'Current: Light Mode';
    }
}

/* ========================================
   PART 2: Click Counter Game
   ======================================== */
const startCounterBtn = document.getElementById('startCounterBtn');
const clickBtn = document.getElementById('clickBtn');
const scoreDisplay = document.getElementById('scoreDisplay');
const timerDisplay = document.getElementById('timerDisplay');

let score = 0;
let timeLeft = 0;
let gameTimer;

startCounterBtn.addEventListener('click', startGame);
clickBtn.addEventListener('click', () => {
    if (timeLeft > 0) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
        clickBtn.style.transform = 'scale(0.95)';
        setTimeout(() => clickBtn.style.transform = '', 100);
    }
});

function startGame() {
    score = 0;
    timeLeft = 10;
    scoreDisplay.textContent = 'Score: 0';
    timerDisplay.textContent = 'Game starts in 3...';
    clickBtn.disabled = true;
    startCounterBtn.disabled = true;

    let countdown = 3;
    const prep = setInterval(() => {
        countdown--;
        if (countdown > 0) {
            timerDisplay.textContent = `Game starts in ${countdown}...`;
        } else {
            timerDisplay.textContent = `Time: ${timeLeft}s`;
            clickBtn.disabled = false;
            clearInterval(prep);
            startTimer();
        }
    }, 1000);
}

function startTimer() {
    gameTimer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            clickBtn.disabled = true;
            startCounterBtn.disabled = false;
            timerDisplay.textContent = `Game Over! Final Score: ${score}`;
            setTimeout(() => {
                timerDisplay.textContent = '';
                startCounterBtn.textContent = 'Play Again';
            }, 3000);
        }
    }, 1000);
}

/* ========================================
   PART 3: Collapsible FAQ
   ======================================== */
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const isOpen = answer.classList.contains('open');

        // Close all
        document.querySelectorAll('.faq-answer').forEach(a => {
            a.classList.remove('open');
            a.style.maxHeight = null;
        });
        document.querySelectorAll('.faq-question').forEach(b => b.classList.remove('active'));

        // Open clicked
        if (!isOpen) {
            answer.classList.add('open');
            button.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

/* ========================================
   PART 4: Tabbed Interface
   ======================================== */
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;

        // Update buttons
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update content
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
            if (pane.id === tabId) {
                pane.classList.add('active');
            }
        });
    });
});

/* ========================================
   PART 5: Form Validation (Custom, No HTML5)
   ======================================== */
const form = document.getElementById('registerForm');
const inputs = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword')
};
const errors = {
    fullName: inputs.fullName.nextElementSibling,
    email: inputs.email.nextElementSibling,
    password: inputs.password.nextElementSibling,
    confirmPassword: inputs.confirmPassword.nextElementSibling
};
const successMsg = document.getElementById('formSuccess');

// Real-time validation
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener('blur', () => validateField(key));
    inputs[key].addEventListener('input', () => clearError(key));
});

// Submit handler
form.addEventListener('submit', e => {
    e.preventDefault();
    let isValid = true;

    // Validate all
    Object.keys(inputs).forEach(key => {
        if (!validateField(key)) isValid = false;
    });

    if (isValid) {
        successMsg.textContent = `Account created successfully for ${inputs.email.value}!`;
        setTimeout(() => {
            form.reset();
            successMsg.textContent = '';
            clearAllErrors();
        }, 3000);
    }
});

function validateField(field) {
    const value = inputs[field].value.trim();
    let valid = true;
    let message = '';

    switch (field) {
        case 'fullName':
            if (value === '') {
                message = 'Full name is required.';
                valid = false;
            } else if (value.length < 2) {
                message = 'Name must be at least 2 characters.';
                valid = false;
            }
            break;

        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value === '') {
                message = 'Email is required.';
                valid = false;
            } else if (!emailRegex.test(value)) {
                message = 'Please enter a valid email address.';
                valid = false;
            }
            break;

        case 'password':
            const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
            if (value === '') {
                message = 'Password is required.';
                valid = false;
            } else if (!passwordRegex.test(value)) {
                message = 'Min 8 chars, 1 number, 1 symbol.';
                valid = false;
            }
            break;

        case 'confirmPassword':
            if (value === '') {
                message = 'Please confirm your password.';
                valid = false;
            } else (successMsg.textContent = inputs.password.value !== value) 
            {
                message = 'Passwords do not match.';
                valid = false;
            }
            break;
    }

    if (!valid) {
        showError(field, message);
    } else {
        clearError(field);
    }
    return valid;
}

function showError(field, message) {
    errors[field].textContent = message;
    inputs[field].style.borderColor = '#dc2626';
}

function clearError(field) {
    errors[field].textContent = '';
    inputs[field].style.borderColor = '#d1d5db';
}

function clearAllErrors() {
    Object.keys(errors).forEach(key => clearError(key));
}
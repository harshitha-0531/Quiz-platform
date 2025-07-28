// Simulated user database
let users = JSON.parse(localStorage.getItem('quizUsers')) || [
    // Default admin user
    {
        username: 'admin',
        password: 'admin123',
        email: 'admin@quiz.com',
        createdAt: new Date().toISOString()
    }
];

// Helper functions
function saveUsers() {
    localStorage.setItem('quizUsers', JSON.stringify(users));
}

function findUser(username) {
    return users.find(user => user.username.toLowerCase() === username.toLowerCase());
}

function validatePassword(password) {
    return password.length >= 6;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
}

function showAlert(message, type, container) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    const targetContainer = container || document.querySelector('.auth-container') || document.body;
    const firstChild = targetContainer.firstChild;
    
    if (firstChild) {
        targetContainer.insertBefore(alertDiv, firstChild);
    } else {
        targetContainer.appendChild(alertDiv);
    }
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Initialize auth functionality based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    // Login Page
    if (currentPage === 'index.html' || currentPage === '') {
        const loginForm = document.getElementById('login-form');
        
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const username = document.getElementById('username').value.trim();
                const password = document.getElementById('password').value;
                
                if (!username || !password) {
                    showAlert('Please enter both username and password', 'error');
                    return;
                }
                
                const user = findUser(username);
                
                if (!user) {
                    showAlert('Username not found. Please register.', 'error');
                    return;
                }
                
                if (user.password !== password) {
                    showAlert('Incorrect password', 'error');
                    return;
                }
                
                // Successful login
                localStorage.setItem('currentUser', JSON.stringify({
                    username: user.username,
                    email: user.email,
                    loggedInAt: new Date().toISOString()
                }));
                
                window.location.href = 'quiz.html';
            });
        }
    }
    
    // Registration Page
    if (currentPage === 'register.html') {
        const registerForm = document.getElementById('register-form');
        
        if (registerForm) {
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const username = document.getElementById('username').value.trim();
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                const confirmPassword = document.getElementById('confirm-password').value;
                
                // Validation
                if (!username || !email || !password || !confirmPassword) {
                    showAlert('Please fill all fields', 'error');
                    return;
                }
                
                if (!validateEmail(email)) {
                    showAlert('Please enter a valid email address', 'error');
                    return;
                }
                
                if (password !== confirmPassword) {
                    showAlert('Passwords do not match', 'error');
                    return;
                }
                
                if (!validatePassword(password)) {
                    showAlert('Password must be at least 6 characters', 'error');
                    return;
                }
                
                if (findUser(username)) {
                    showAlert('Username already exists', 'error');
                    return;
                }
                
                // Check if email already exists
                if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
                    showAlert('Email already registered', 'error');
                    return;
                }
                
                // Create new user
                const newUser = {
                    username,
                    email,
                    password, // Note: In real app, password should be hashed
                    createdAt: new Date().toISOString()
                };
                
                users.push(newUser);
                saveUsers();
                
                showAlert('Registration successful! Redirecting to login...', 'success');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            });
        }
    }
    
    // Quiz Page - Authentication Check
    if (currentPage === 'quiz.html') {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) {
            window.location.href = 'index.html';
        }
    }
});
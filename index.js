// index.js - Authentication for PlastiCycle

document.addEventListener('DOMContentLoaded', function() {
    
    // Get elements
    const container = document.querySelector('.container');
    const registerBtn = document.querySelector('.register-btn');
    const loginBtn = document.querySelector('.login-btn');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    // Demo credentials
    const demoUsers = [
        { username: 'admin', password: 'admin123', email: 'admin@plasticycle.com', points: 154 },
        { username: 'cyrus', password: 'password123', email: 'cyrus@example.com', points: 100 },
        { username: 'user', password: 'user123', email: 'user@example.com', points: 50 }
    ];
    
    // Toggle between login and register forms
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            container.classList.add('active');
        });
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            container.classList.remove('active');
        });
    }
    
    // Handle login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('login-username').value.trim();
            const password = document.getElementById('login-password').value.trim();
            
            // Show loading state
            const submitBtn = loginForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;
            
            // Simple validation
            if (!username || !password) {
                showMessage('Please enter both username and password', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            // Check against demo users
            const user = demoUsers.find(u => 
                u.username === username && u.password === password
            );
            
            setTimeout(() => {
                if (user) {
                    // Store user data in localStorage
                    localStorage.setItem('plastiCycleUser', JSON.stringify(user));
                    
                    showMessage('✅ Login successful! Redirecting to dashboard...', 'success');
                    
                    // Redirect to dashboard
                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 1000);
                } else {
                    showMessage('❌ Invalid credentials. Try: admin / admin123', 'error');
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }, 500);
        });
    }
    
    // Handle register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('register-username').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const password = document.getElementById('register-password').value.trim();
            const confirmPassword = document.getElementById('register-confirm').value.trim();
            const terms = document.getElementById('terms').checked;
            
            // Show loading state
            const submitBtn = registerForm.querySelector('.btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Creating account...';
            submitBtn.disabled = true;
            
            // Validation
            if (!username || !email || !password || !confirmPassword) {
                showMessage('Please fill in all fields', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            if (!terms) {
                showMessage('You must agree to the Terms & Conditions', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage('Passwords do not match', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            if (password.length < 6) {
                showMessage('Password must be at least 6 characters', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            // Check if username already exists
            const existingUser = demoUsers.find(u => u.username === username);
            if (existingUser) {
                showMessage('Username already exists. Try another.', 'error');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                return;
            }
            
            setTimeout(() => {
                // Create new user
                const newUser = {
                    username: username,
                    email: email,
                    password: password,
                    points: 100, // Starting points for new users
                    memberSince: new Date().toISOString().split('T')[0],
                    transactions: []
                };
                
                // Store user data in localStorage
                localStorage.setItem('plastiCycleUser', JSON.stringify(newUser));
                
                showMessage('✅ Account created successfully! Welcome to PlastiCycle!', 'success');
                
                // Redirect to dashboard after 1.5 seconds
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            }, 500);
        });
    }
    
    // Function to show messages
    function showMessage(message, type) {
        // Remove any existing messages
        const existingMsg = document.querySelector('.auth-message');
        if (existingMsg) existingMsg.remove();
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `auth-message ${type}`;
        messageDiv.textContent = message;
        document.body.appendChild(messageDiv);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'slideOut 0.4s ease forwards';
                setTimeout(() => {
                    if (messageDiv.parentNode) messageDiv.remove();
                }, 400);
            }
        }, 4000);
    }
    
    // Auto-switch demo hint for password
    const loginPassword = document.getElementById('login-password');
    if (loginPassword) {
        loginPassword.addEventListener('focus', function() {
            this.placeholder = 'Try: admin123';
        });
        
        loginPassword.addEventListener('blur', function() {
            this.placeholder = 'Password';
        });
    }
    
    // Auto-fill demo credentials on double click
    const demoUsername = document.getElementById('login-username');
    if (demoUsername) {
        demoUsername.addEventListener('dblclick', function() {
            this.value = 'admin';
            if (loginPassword) {
                loginPassword.value = 'admin123';
                showMessage('Demo credentials filled! Click Login to continue.', 'success');
            }
        });
    }
});
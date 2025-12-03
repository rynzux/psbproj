// index.js - Complete authentication for PlastiCycle

document.addEventListener('DOMContentLoaded', function() {
    
    // Get elements
    const container = document.querySelector('.container');
    const registerBtn = document.querySelector('.register-btn');
    const loginBtn = document.querySelector('.login-btn');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const registerSwitch = document.querySelector('.register-switch');
    const loginSwitch = document.querySelector('.login-switch');
    
    // Mobile toggle elements
    const mobileLoginBtn = document.querySelector('.login-mobile-btn');
    const mobileRegisterBtn = document.querySelector('.register-mobile-btn');
    
    // Demo credentials
    const demoUsers = [
        { username: 'admin', password: 'admin123', email: 'admin@plasticycle.com', points: 154 },
        { username: 'cyrus', password: 'password123', email: 'cyrus@example.com', points: 100 },
        { username: 'user', password: 'user123', email: 'user@example.com', points: 50 }
    ];
    
    // Initialize the application
    initApp();
    
    // Main initialization function
    function initApp() {
        initToggleFunctionality();
        initFormSubmissions();
        initPasswordToggle();
        initDemoCredentials();
    }
    
    // Initialize all toggle functionality
    function initToggleFunctionality() {
        // Desktop toggle buttons
        if (registerBtn) {
            registerBtn.addEventListener('click', () => container.classList.add('active'));
        }
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => container.classList.remove('active'));
        }
        
        // Form switch links
        if (registerSwitch) {
            registerSwitch.addEventListener('click', (e) => {
                e.preventDefault();
                container.classList.add('active');
                updateMobileToggle('register');
            });
        }
        
        if (loginSwitch) {
            loginSwitch.addEventListener('click', (e) => {
                e.preventDefault();
                container.classList.remove('active');
                updateMobileToggle('login');
            });
        }
        
        // Mobile toggle buttons
        if (mobileLoginBtn && mobileRegisterBtn) {
            mobileLoginBtn.addEventListener('click', () => {
                container.classList.remove('active');
                updateMobileToggle('login');
            });
            
            mobileRegisterBtn.addEventListener('click', () => {
                container.classList.add('active');
                updateMobileToggle('register');
            });
        }
    }
    
    // Initialize form submissions
    function initFormSubmissions() {
        if (loginForm) {
            loginForm.addEventListener('submit', handleLogin);
        }
        
        if (registerForm) {
            registerForm.addEventListener('submit', handleRegister);
        }
    }
    
    // Update mobile toggle button states
    function updateMobileToggle(activeForm) {
        if (mobileLoginBtn && mobileRegisterBtn) {
            if (activeForm === 'login') {
                mobileLoginBtn.classList.add('active');
                mobileRegisterBtn.classList.remove('active');
            } else {
                mobileRegisterBtn.classList.add('active');
                mobileLoginBtn.classList.remove('active');
            }
        }
    }
    
    // Handle user login
    function handleLogin(e) {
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
    }
    
    // Handle user registration
    function handleRegister(e) {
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
    }
    
    // Initialize password visibility toggle
    function initPasswordToggle() {
        const passwordToggles = document.querySelectorAll('.password-toggle');
        
        passwordToggles.forEach(toggle => {
            toggle.addEventListener('click', function() {
                const input = this.parentElement.querySelector('input');
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                
                // Toggle eye icon
                if (type === 'text') {
                    this.classList.remove('bx-lock-alt');
                    this.classList.add('bx-lock-open-alt');
                } else {
                    this.classList.remove('bx-lock-open-alt');
                    this.classList.add('bx-lock-alt');
                }
            });
        });
    }
    
    // Initialize demo credentials feature
    function initDemoCredentials() {
        const demoUsername = document.getElementById('login-username');
        if (demoUsername) {
            demoUsername.addEventListener('dblclick', function() {
                this.value = 'admin';
                const loginPassword = document.getElementById('login-password');
                if (loginPassword) {
                    loginPassword.value = 'admin123';
                    showMessage('Demo credentials filled! Click Login to continue.', 'success');
                }
            });
        }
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
});
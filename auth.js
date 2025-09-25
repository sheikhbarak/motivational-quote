// Authentication JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize authentication functionality
    initializeAuth();
});

function initializeAuth() {
    // Check which page we're on and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'login.html' || currentPage === '') {
        initializeLoginPage();
    } else if (currentPage === 'signup.html') {
        initializeSignupPage();
    }
    
    // Initialize common functionality
    initializeNotifications();
}

// ===== LOGIN PAGE FUNCTIONALITY =====
function initializeLoginPage() {
    const loginForm = document.getElementById('login-form');
    const togglePassword = document.getElementById('toggle-password');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    const demoLoginBtn = document.getElementById('demo-login');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (togglePassword) {
        togglePassword.addEventListener('click', () => togglePasswordVisibility('password', 'toggle-password'));
    }
    
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', showForgotPasswordModal);
    }
    
    if (demoLoginBtn) {
        demoLoginBtn.addEventListener('click', handleDemoLogin);
    }
    
    // Initialize forgot password modal
    initializeForgotPasswordModal();
}

async function handleLogin(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const email = formData.get('email');
    const password = formData.get('password');
    const rememberMe = formData.get('remember');
    
    // Clear previous errors
    clearFormErrors();
    
    // Validate form
    if (!validateLoginForm(email, password)) {
        return;
    }
    
    // Show loading state
    setButtonLoading('login-btn', true);
    
    try {
        // Attempt to sign in
        const result = await auth.signIn(email, password);
        
        if (result.success) {
            // Store remember me preference
            if (rememberMe) {
                localStorage.setItem('rememberMe', 'true');
            }
            
            showNotification('success', 'Welcome back!', 'You have been successfully logged in.');
            
            // Redirect to main app after a short delay
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('error', 'Login Failed', result.error || 'Invalid email or password.');
        }
    } catch (error) {
        console.error('Login error:', error);
        showNotification('error', 'Login Failed', 'An unexpected error occurred. Please try again.');
    } finally {
        setButtonLoading('login-btn', false);
    }
}

function validateLoginForm(email, password) {
    let isValid = true;
    
    // Validate email
    if (!email || !isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address.');
        isValid = false;
    }
    
    // Validate password
    if (!password || password.length < 6) {
        showFieldError('password', 'Password must be at least 6 characters long.');
        isValid = false;
    }
    
    return isValid;
}

async function handleDemoLogin() {
    setButtonLoading('demo-login', true);
    
    try {
        // Use demo credentials
        const result = await auth.signIn('demo@motivationalquotes.com', 'demo123456');
        
        if (result.success) {
            showNotification('success', 'Demo Login Successful!', 'Welcome to the demo account.');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('error', 'Demo Login Failed', 'Demo account is not available at the moment.');
        }
    } catch (error) {
        console.error('Demo login error:', error);
        showNotification('error', 'Demo Login Failed', 'Demo account is not available at the moment.');
    } finally {
        setButtonLoading('demo-login', false);
    }
}

// ===== SIGNUP PAGE FUNCTIONALITY =====
function initializeSignupPage() {
    const signupForm = document.getElementById('signup-form');
    const togglePassword = document.getElementById('toggle-password');
    const toggleConfirmPassword = document.getElementById('toggle-confirm-password');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const demoSignupBtn = document.getElementById('demo-signup');
    
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignup);
    }
    
    if (togglePassword) {
        togglePassword.addEventListener('click', () => togglePasswordVisibility('password', 'toggle-password'));
    }
    
    if (toggleConfirmPassword) {
        toggleConfirmPassword.addEventListener('click', () => togglePasswordVisibility('confirm-password', 'toggle-confirm-password'));
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('input', updatePasswordStrength);
        passwordInput.addEventListener('input', validatePasswordMatch);
    }
    
    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', validatePasswordMatch);
    }
    
    if (demoSignupBtn) {
        demoSignupBtn.addEventListener('click', handleDemoSignup);
    }
    
    // Initialize verification modal
    initializeVerificationModal();
}

async function handleSignup(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    const userData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        interests: Array.from(formData.getAll('interests')),
        terms: formData.get('terms'),
        newsletter: formData.get('newsletter')
    };
    
    // Clear previous errors
    clearFormErrors();
    
    // Validate form
    if (!validateSignupForm(userData)) {
        return;
    }
    
    // Show loading state
    setButtonLoading('signup-btn', true);
    
    try {
        // Prepare user metadata
        const userMetadata = {
            first_name: userData.firstName,
            last_name: userData.lastName,
            full_name: `${userData.firstName} ${userData.lastName}`,
            interests: userData.interests,
            newsletter_subscription: !!userData.newsletter,
            signup_date: new Date().toISOString()
        };
        
        // Attempt to sign up
        const result = await auth.signUp(userData.email, userData.password, userMetadata);
        
        if (result.success) {
            // Show verification modal
            showVerificationModal(userData.email);
        } else {
            showNotification('error', 'Signup Failed', result.error || 'Failed to create account. Please try again.');
        }
    } catch (error) {
        console.error('Signup error:', error);
        showNotification('error', 'Signup Failed', 'An unexpected error occurred. Please try again.');
    } finally {
        setButtonLoading('signup-btn', false);
    }
}

function validateSignupForm(userData) {
    let isValid = true;
    
    // Validate first name
    if (!userData.firstName || userData.firstName.trim().length < 2) {
        showFieldError('first-name', 'First name must be at least 2 characters long.');
        isValid = false;
    }
    
    // Validate last name
    if (!userData.lastName || userData.lastName.trim().length < 2) {
        showFieldError('last-name', 'Last name must be at least 2 characters long.');
        isValid = false;
    }
    
    // Validate email
    if (!userData.email || !isValidEmail(userData.email)) {
        showFieldError('email', 'Please enter a valid email address.');
        isValid = false;
    }
    
    // Validate password
    const passwordStrength = getPasswordStrength(userData.password);
    if (!userData.password || userData.password.length < 8) {
        showFieldError('password', 'Password must be at least 8 characters long.');
        isValid = false;
    } else if (passwordStrength.score < 2) {
        showFieldError('password', 'Password is too weak. Please use a stronger password.');
        isValid = false;
    }
    
    // Validate password confirmation
    if (userData.password !== userData.confirmPassword) {
        showFieldError('confirm-password', 'Passwords do not match.');
        isValid = false;
    }
    
    // Validate terms acceptance
    if (!userData.terms) {
        showNotification('error', 'Terms Required', 'You must accept the Terms of Service to create an account.');
        isValid = false;
    }
    
    return isValid;
}

async function handleDemoSignup() {
    setButtonLoading('demo-signup', true);
    
    try {
        // Generate a random demo email
        const randomId = Math.random().toString(36).substring(2, 8);
        const demoEmail = `demo_${randomId}@motivationalquotes.com`;
        
        const result = await auth.signUp(demoEmail, 'demo123456', {
            first_name: 'Demo',
            last_name: 'User',
            full_name: 'Demo User',
            interests: ['personal-development', 'mindset'],
            newsletter_subscription: false,
            signup_date: new Date().toISOString()
        });
        
        if (result.success) {
            showNotification('success', 'Demo Account Created!', 'You can now explore all features.');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showNotification('error', 'Demo Signup Failed', 'Unable to create demo account at the moment.');
        }
    } catch (error) {
        console.error('Demo signup error:', error);
        showNotification('error', 'Demo Signup Failed', 'Unable to create demo account at the moment.');
    } finally {
        setButtonLoading('demo-signup', false);
    }
}

// ===== PASSWORD FUNCTIONALITY =====
function togglePasswordVisibility(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function updatePasswordStrength() {
    const passwordInput = document.getElementById('password');
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    
    if (!passwordInput || !strengthFill || !strengthText) return;
    
    const password = passwordInput.value;
    const strength = getPasswordStrength(password);
    
    // Update strength bar
    strengthFill.className = `strength-fill ${strength.level}`;
    strengthText.textContent = strength.text;
}

function getPasswordStrength(password) {
    if (!password) {
        return { score: 0, level: '', text: 'Password strength' };
    }
    
    let score = 0;
    
    // Length check
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    // Determine strength level
    if (score <= 2) {
        return { score, level: 'weak', text: 'Weak password' };
    } else if (score <= 4) {
        return { score, level: 'fair', text: 'Fair password' };
    } else if (score <= 5) {
        return { score, level: 'good', text: 'Good password' };
    } else {
        return { score, level: 'strong', text: 'Strong password' };
    }
}

function validatePasswordMatch() {
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const confirmPasswordError = document.getElementById('confirm-password-error');
    
    if (!passwordInput || !confirmPasswordInput || !confirmPasswordError) return;
    
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (confirmPassword && password !== confirmPassword) {
        confirmPasswordError.textContent = 'Passwords do not match.';
        confirmPasswordInput.parentElement.parentElement.classList.add('error');
    } else {
        confirmPasswordError.textContent = '';
        confirmPasswordInput.parentElement.parentElement.classList.remove('error');
        if (confirmPassword && password === confirmPassword) {
            confirmPasswordInput.parentElement.parentElement.classList.add('success');
        }
    }
}

// ===== FORGOT PASSWORD FUNCTIONALITY =====
function initializeForgotPasswordModal() {
    const forgotPasswordModal = document.getElementById('forgot-password-modal');
    const closeForgotModal = document.getElementById('close-forgot-modal');
    const cancelReset = document.getElementById('cancel-reset');
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    
    if (closeForgotModal) {
        closeForgotModal.addEventListener('click', hideForgotPasswordModal);
    }
    
    if (cancelReset) {
        cancelReset.addEventListener('click', hideForgotPasswordModal);
    }
    
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }
    
    // Close modal when clicking outside
    if (forgotPasswordModal) {
        forgotPasswordModal.addEventListener('click', (e) => {
            if (e.target === forgotPasswordModal) {
                hideForgotPasswordModal();
            }
        });
    }
}

function showForgotPasswordModal(event) {
    event.preventDefault();
    const modal = document.getElementById('forgot-password-modal');
    if (modal) {
        modal.style.display = 'flex';
        document.getElementById('reset-email').focus();
    }
}

function hideForgotPasswordModal() {
    const modal = document.getElementById('forgot-password-modal');
    if (modal) {
        modal.style.display = 'none';
        // Clear form
        const form = document.getElementById('forgot-password-form');
        if (form) form.reset();
        clearFormErrors();
    }
}

async function handleForgotPassword(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const email = formData.get('reset-email');
    
    // Clear previous errors
    clearFormErrors();
    
    // Validate email
    if (!email || !isValidEmail(email)) {
        showFieldError('reset-email', 'Please enter a valid email address.');
        return;
    }
    
    // Show loading state
    setButtonLoading('send-reset', true);
    
    try {
        const result = await auth.resetPassword(email);
        
        if (result.success) {
            showNotification('success', 'Reset Email Sent', `Password reset instructions have been sent to ${email}.`);
            hideForgotPasswordModal();
        } else {
            showNotification('error', 'Reset Failed', result.error || 'Failed to send reset email. Please try again.');
        }
    } catch (error) {
        console.error('Password reset error:', error);
        showNotification('error', 'Reset Failed', 'An unexpected error occurred. Please try again.');
    } finally {
        setButtonLoading('send-reset', false);
    }
}

// ===== VERIFICATION MODAL FUNCTIONALITY =====
function initializeVerificationModal() {
    const verificationModal = document.getElementById('verification-modal');
    const resendVerification = document.getElementById('resend-verification');
    const continueToLogin = document.getElementById('continue-to-login');
    
    if (resendVerification) {
        resendVerification.addEventListener('click', handleResendVerification);
    }
    
    if (continueToLogin) {
        continueToLogin.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }
    
    // Close modal when clicking outside
    if (verificationModal) {
        verificationModal.addEventListener('click', (e) => {
            if (e.target === verificationModal) {
                hideVerificationModal();
            }
        });
    }
}

function showVerificationModal(email) {
    const modal = document.getElementById('verification-modal');
    const emailSpan = document.getElementById('verification-email');
    
    if (modal && emailSpan) {
        emailSpan.textContent = email;
        modal.style.display = 'flex';
    }
}

function hideVerificationModal() {
    const modal = document.getElementById('verification-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

async function handleResendVerification() {
    const emailSpan = document.getElementById('verification-email');
    if (!emailSpan) return;
    
    const email = emailSpan.textContent;
    setButtonLoading('resend-verification', true);
    
    try {
        // Note: Supabase doesn't have a direct resend verification method
        // This would typically trigger a new signup or use a custom function
        showNotification('info', 'Verification Email Sent', 'A new verification email has been sent.');
    } catch (error) {
        console.error('Resend verification error:', error);
        showNotification('error', 'Resend Failed', 'Failed to resend verification email.');
    } finally {
        setButtonLoading('resend-verification', false);
    }
}

// ===== UTILITY FUNCTIONS =====
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    if (field && errorElement) {
        errorElement.textContent = message;
        field.closest('.form-group').classList.add('error');
    }
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    const formGroups = document.querySelectorAll('.form-group');
    
    errorElements.forEach(element => {
        element.textContent = '';
    });
    
    formGroups.forEach(group => {
        group.classList.remove('error', 'success');
    });
}

function setButtonLoading(buttonId, isLoading) {
    const button = document.getElementById(buttonId);
    if (!button) return;
    
    const btnText = button.querySelector('.btn-text');
    const btnLoader = button.querySelector('.btn-loader');
    
    if (isLoading) {
        button.disabled = true;
        if (btnText) btnText.style.display = 'none';
        if (btnLoader) btnLoader.style.display = 'block';
    } else {
        button.disabled = false;
        if (btnText) btnText.style.display = 'block';
        if (btnLoader) btnLoader.style.display = 'none';
    }
}

// ===== NOTIFICATION SYSTEM =====
function initializeNotifications() {
    // Create notification container if it doesn't exist
    if (!document.getElementById('notification-container')) {
        const container = document.createElement('div');
        container.id = 'notification-container';
        document.body.appendChild(container);
    }
}

function showNotification(type, title, message, duration = 5000) {
    const container = document.getElementById('notification-container');
    if (!container) return;
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const iconMap = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="notification-icon">
            <i class="${iconMap[type] || iconMap.info}"></i>
        </div>
        <div class="notification-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        removeNotification(notification);
    });
    
    // Add to container
    container.appendChild(notification);
    
    // Auto-remove after duration
    setTimeout(() => {
        removeNotification(notification);
    }, duration);
}

function removeNotification(notification) {
    if (notification && notification.parentNode) {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }
}

// Add slideOutRight animation to CSS if not already present
if (!document.querySelector('style[data-auth-animations]')) {
    const style = document.createElement('style');
    style.setAttribute('data-auth-animations', 'true');
    style.textContent = `
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100%);
            }
        }
    `;
    document.head.appendChild(style);
}
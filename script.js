// Form handling for Juni landing page
document.addEventListener('DOMContentLoaded', function() {
    // Waitlist form handling
    const waitlistForm = document.getElementById('waitlist-form');
    const successMessage = document.getElementById('success-message');
    
    if (waitlistForm) {
        waitlistForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            
            // Basic email validation
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission (replace with actual API call)
            submitWaitlistForm(email);
        });
    }
    
    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    const contactSuccessMessage = document.getElementById('contact-success-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('contact-email').value;
            const question = document.getElementById('question').value;
            
            // Validation
            if (!name.trim()) {
                showAlert('Please enter your name.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address.', 'error');
                return;
            }
            
            if (!question.trim()) {
                showAlert('Please enter your question.', 'error');
                return;
            }
            
            // Simulate form submission (replace with actual API call)
            submitContactForm(name, email, question);
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Waitlist form submission
function submitWaitlistForm(email) {
    const submitButton = document.querySelector('.cta-button');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Joining...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // In a real application, you would send this data to your backend
        console.log('Waitlist signup:', { email, timestamp: new Date().toISOString() });
        
        // Store in localStorage for demo purposes
        const waitlistEmails = JSON.parse(localStorage.getItem('waitlistEmails') || '[]');
        waitlistEmails.push({ email, timestamp: new Date().toISOString() });
        localStorage.setItem('waitlistEmails', JSON.stringify(waitlistEmails));
        
        // Show success message
        const waitlistForm = document.getElementById('waitlist-form');
        const successMessage = document.getElementById('success-message');
        
        waitlistForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Reset form and button after delay
        setTimeout(() => {
            waitlistForm.style.display = 'block';
            successMessage.style.display = 'none';
            waitlistForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 3000);
        
    }, 1500);
}

// Contact form submission
function submitContactForm(name, email, question) {
    const submitButton = document.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // In a real application, you would send this data to your backend
        console.log('Contact form submission:', { 
            name, 
            email, 
            question, 
            timestamp: new Date().toISOString() 
        });
        
        // Store in localStorage for demo purposes
        const contactSubmissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        contactSubmissions.push({ 
            name, 
            email, 
            question, 
            timestamp: new Date().toISOString() 
        });
        localStorage.setItem('contactSubmissions', JSON.stringify(contactSubmissions));
        
        // Show success message
        const contactForm = document.getElementById('contact-form');
        const contactSuccessMessage = document.getElementById('contact-success-message');
        
        contactForm.style.display = 'none';
        contactSuccessMessage.style.display = 'block';
        
        // Reset form and button after delay
        setTimeout(() => {
            contactForm.style.display = 'block';
            contactSuccessMessage.style.display = 'none';
            contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 4000);
        
    }, 1500);
}

// Alert function for error messages
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlert = document.querySelector('.alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    // Create alert element
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        animation: slideIn 0.3s ease-out;
    `;
    
    // Set background color based on type
    if (type === 'error') {
        alert.style.backgroundColor = '#ef4444';
    } else if (type === 'success') {
        alert.style.backgroundColor = '#10b981';
    } else {
        alert.style.backgroundColor = '#6366f1';
    }
    
    alert.textContent = message;
    document.body.appendChild(alert);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (alert.parentNode) {
            alert.style.animation = 'slideOut 0.3s ease-in forwards';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 300);
        }
    }, 3000);
}

// Add CSS animations for alerts
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Simple analytics tracking (replace with your preferred analytics)
function trackEvent(eventName, eventData = {}) {
    console.log('Analytics Event:', eventName, eventData);
    // In production, replace with your analytics service:
    // gtag('event', eventName, eventData);
    // mixpanel.track(eventName, eventData);
    // etc.
}

// Track page views
trackEvent('page_view', {
    page: window.location.pathname,
    title: document.title
});

// Track form interactions
document.addEventListener('focus', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        trackEvent('form_field_focus', {
            field: e.target.name || e.target.id,
            form: e.target.closest('form')?.id
        });
    }
}, true);

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON' || e.target.className.includes('button')) {
        trackEvent('button_click', {
            button: e.target.textContent.trim(),
            page: window.location.pathname
        });
    }
});
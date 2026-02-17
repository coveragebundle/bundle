// ====================================
// GLOBAL STATE
// ====================================
let scrollPosition = 0;

// ====================================
// MOBILE MENU TOGGLE
// ====================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    const menuLinks = navLinks.querySelectorAll('a:not(.nav-cta)');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ====================================
// CALL MODAL FUNCTIONS
// ====================================
function openCallModal() {
    const modal = document.getElementById('callModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeCallModal() {
    const modal = document.getElementById('callModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Auto-popup modal functions
function openAutoPopup() {
    const popup = document.getElementById('autoPopup');
    if (popup) {
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeAutoPopup() {
    const popup = document.getElementById('autoPopup');
    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Show auto-popup after 5 seconds on every page load
window.addEventListener('load', () => {
    setTimeout(() => {
        openAutoPopup();
    }, 5000);
});

// Close auto-popup when clicking outside
const autoPopup = document.getElementById('autoPopup');
if (autoPopup) {
    autoPopup.addEventListener('click', (e) => {
        if (e.target === autoPopup) {
            closeAutoPopup();
        }
    });
}

// Close modal when clicking outside
const callModal = document.getElementById('callModal');
if (callModal) {
    callModal.addEventListener('click', (e) => {
        if (e.target === callModal) {
            closeCallModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCallModal();
    }
});

// ====================================
// FAQ ACCORDION
// ====================================
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ====================================
// SCROLL ANIMATIONS
// ====================================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => observer.observe(el));
});

// ====================================
// NAVBAR SCROLL EFFECT
// ====================================
let lastScrollTop = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow on scroll
    if (scrollTop > 50) {
        nav.style.boxShadow = '0 2px 16px rgba(0, 0, 0, 0.08)';
    } else {
        nav.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ====================================
// PARALLAX EFFECT FOR HERO
// ====================================
const heroElements = document.querySelectorAll('.ambient-blob');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    heroElements.forEach((blob, index) => {
        const speed = 0.3 + (index * 0.1);
        const yPos = -(scrolled * speed);
        blob.style.transform = `translateY(${yPos}px)`;
    });
});

// ====================================
// FLOATING CARDS ANIMATION
// ====================================
const floatingCards = document.querySelectorAll('.floating-card');

floatingCards.forEach((card, index) => {
    // Add random delay for more organic feel
    card.style.animationDelay = `${index * 0.5}s`;
    
    // Add subtle mouse move effect
    card.addEventListener('mouseenter', () => {
        card.style.animationPlayState = 'paused';
        card.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.animationPlayState = 'running';
        card.style.transform = '';
    });
});

// ====================================
// PROBLEM CARDS HOVER EFFECT
// ====================================
const problemCards = document.querySelectorAll('.problem-card');

problemCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.problem-icon');
        if (icon) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
        }
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.problem-icon');
        if (icon) {
            icon.style.transform = '';
        }
    });
});

// ====================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ====================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ====================================
// BUTTON RIPPLE EFFECT
// ====================================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes dynamically
if (!document.getElementById('ripple-animation')) {
    const style = document.createElement('style');
    style.id = 'ripple-animation';
    style.textContent = `
        @keyframes ripple {
            to {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ====================================
// PERFORMANCE OPTIMIZATION
// ====================================
let ticking = false;

function requestTick(callback) {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            callback();
            ticking = false;
        });
        ticking = true;
    }
}

// ====================================
// LAZY LOAD BACKGROUND IMAGES
// ====================================
const lazyBackgrounds = document.querySelectorAll('[data-bg]');

if ('IntersectionObserver' in window) {
    const bgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const bgUrl = element.dataset.bg;
                element.style.backgroundImage = `url(${bgUrl})`;
                element.removeAttribute('data-bg');
                bgObserver.unobserve(element);
            }
        });
    });
    
    lazyBackgrounds.forEach(bg => bgObserver.observe(bg));
}

// ====================================
// FORM VALIDATION (FOR CONTACT PAGE)
// ====================================
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = 'var(--coral)';
            } else {
                input.style.borderColor = '';
            }
            
            // Email validation
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'var(--coral)';
                }
            }
            
            // Phone validation
            if (input.type === 'tel' && input.value) {
                const phoneRegex = /^[\d\s\-\+\(\)]+$/;
                if (!phoneRegex.test(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'var(--coral)';
                }
            }
        });
        
        if (isValid) {
            // Form is valid - show success message
            showFormSuccess(form);
        } else {
            // Show error message
            showFormError();
        }
    });
    
    // Clear error styling on input
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '';
        });
    });
}

function showFormSuccess(form) {
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--mint);
        color: var(--black);
        padding: 20px 40px;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 2001;
        animation: slideDown 0.3s ease;
    `;
    successMessage.textContent = 'Thank you! We\'ll be in touch soon.';
    document.body.appendChild(successMessage);
    
    form.reset();
    
    setTimeout(() => {
        successMessage.remove();
    }, 4000);
}

function showFormError() {
    const errorMessage = document.createElement('div');
    errorMessage.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--coral);
        color: var(--white);
        padding: 20px 40px;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: 2001;
        animation: slideDown 0.3s ease;
    `;
    errorMessage.textContent = 'Please fill in all required fields correctly.';
    document.body.appendChild(errorMessage);
    
    setTimeout(() => {
        errorMessage.remove();
    }, 4000);
}

// Add slide down animation
if (!document.getElementById('slideDown-animation')) {
    const style = document.createElement('style');
    style.id = 'slideDown-animation';
    style.textContent = `
        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translate(-50%, -20px);
            }
            to {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
    `;
    document.head.appendChild(style);
}

// ====================================
// INITIALIZE ON PAGE LOAD
// ====================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize form validation if contact form exists
    validateForm('contactForm');
    
    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');
    
    // Console message
    console.log('%c Bundlecoverage ', 'background: linear-gradient(135deg, #B9B3F8, #8AD1FF); color: white; font-size: 20px; padding: 10px 20px; border-radius: 8px;');
    console.log('Independent Internet & Cable Assistance Platform');
});

// ====================================
// UTILITY FUNCTIONS
// ====================================

// Debounce function for performance
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ====================================
// ACCESSIBILITY IMPROVEMENTS
// ====================================

// Focus trap for modal
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
    element.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;
        
        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                lastFocusable.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                firstFocusable.focus();
                e.preventDefault();
            }
        }
    });
}

// Apply focus trap to modal
const modal = document.querySelector('.call-modal-content');
if (modal) {
    trapFocus(modal);
}

// Announce to screen readers when modal opens/closes
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    
    setTimeout(() => announcement.remove(), 1000);
}

// Add screen reader only class
if (!document.getElementById('sr-only-styles')) {
    const style = document.createElement('style');
    style.id = 'sr-only-styles';
    style.textContent = `
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border-width: 0;
        }
    `;
    document.head.appendChild(style);
}

// ====================================
// PERFORMANCE MONITORING
// ====================================
if ('PerformanceObserver' in window) {
    // Monitor largest contentful paint
    try {
        const lcp = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
        });
        lcp.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
        // Silently fail if not supported
    }
}

// ====================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ====================================
window.openCallModal = openCallModal;
window.closeCallModal = closeCallModal;
window.closeAutoPopup = closeAutoPopup;
window.toggleFaq = toggleFaq;

/* ========================================
   NIRMAVORA 2K26 - Main JavaScript
   ======================================== */

// ========================================
// 1. INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: 200,
        delay: 50
    });

    // Initialize all features
    initNavigation();
    initScrollEffects();
    initScrollTopButton();
    initSmoothScroll();
    initParticles();
    initCounters();
    initCountdownTimer();
    initFormValidation();
    initMobileMenu();
    initMapInteraction();
});

// ========================================
// 2. NAVIGATION
// ========================================

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Active link on scroll
    const sections = document.querySelectorAll('.section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ========================================
// 3. MOBILE MENU
// ========================================

function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle menu
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========================================
// 4. SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// 5. SCROLL TO TOP BUTTON
// ========================================

function initScrollTopButton() {
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// 6. SCROLL EFFECTS
// ========================================

function initScrollEffects() {
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Fade-in elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    const elements = document.querySelectorAll('.track-card, .criteria-card, .bearer-card, .contact-card, .feature-item');
    elements.forEach(el => observer.observe(el));
}

// ========================================
// 7. PARTICLE ANIMATION (Hero Background)
// ========================================

function initParticles() {
    const particlesContainer = document.getElementById('particles');
    
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 4 + 2 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = `rgba(245, 179, 1, ${Math.random() * 0.5 + 0.2})`;
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    
    // Animation
    const duration = Math.random() * 10 + 5;
    const delay = Math.random() * 5;
    
    particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;
    
    container.appendChild(particle);
}

// ========================================
// 8. ANIMATED COUNTERS
// ========================================

function initCounters() {
    const counters = document.querySelectorAll('.stat-card h3');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = element.textContent;
    
    // Skip if not a number
    if (isNaN(parseInt(target))) return;
    
    const targetNum = parseInt(target);
    const duration = 2000;
    const step = targetNum / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= targetNum) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ========================================
// 9. COUNTDOWN TIMER
// ========================================

function initCountdownTimer() {
    const countdownElement = document.getElementById('countdown-timer');
    if (!countdownElement) return;
    
    // Registration deadline: February 17, 2026, 23:59:59
    const registrationDeadline = new Date('2026-02-17T23:59:59').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = registrationDeadline - now;
        
        if (distance < 0) {
            countdownElement.textContent = 'Registration Closed';
            countdownElement.style.color = '#ff4444';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        countdownElement.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s left`;
    }
    
    // Update immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// 10. FORM VALIDATION
// ========================================

function initFormValidation() {
    // If you add a custom form later, you can add validation here
    // For now, the registration is handled by Google Forms
    
    // Example for future use:
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// ========================================
// 11. MAP INTERACTION
// ========================================

function initMapInteraction() {
    const mapContainer = document.querySelector('.location-map');
    const mapIframe = document.querySelector('.map-iframe');
    
    if (mapContainer && mapIframe) {
        // Add click handler to map container
        mapContainer.addEventListener('click', function() {
            window.open('https://maps.app.goo.gl/eEGAz1EjbAfpFHEr9', '_blank');
        });
        
        // Add pointer cursor hint
        mapContainer.style.cursor = 'pointer';
        
        // Prevent iframe from blocking clicks initially
        mapIframe.style.pointerEvents = 'none';
        
        // Enable interaction when hovering over iframe
        mapContainer.addEventListener('mouseenter', function() {
            mapIframe.style.pointerEvents = 'auto';
        });
        
        // Add a visual overlay hint
        const overlay = document.createElement('div');
        overlay.className = 'map-overlay-hint';
        overlay.innerHTML = '<i class="fas fa-external-link-alt"></i> Click to open in Google Maps';
        overlay.style.cssText = `
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(177, 18, 38, 0.95);
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            font-size: 0.9rem;
            font-weight: 600;
            z-index: 10;
            pointer-events: none;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            transition: opacity 0.3s ease;
        `;
        
        mapContainer.style.position = 'relative';
        mapContainer.appendChild(overlay);
        
        // Show/hide overlay on hover
        mapContainer.addEventListener('mouseenter', function() {
            overlay.style.opacity = '1';
        });
        
        mapContainer.addEventListener('mouseleave', function() {
            overlay.style.opacity = '0.7';
        });
    }
}

//========================================
// 12. CARD INTERACTIONS
// ========================================

// Track cards hover effect
document.querySelectorAll('.track-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// SDG cards interaction
document.querySelectorAll('.sdg-card').forEach(card => {
    card.addEventListener('click', function() {
        const sdgNumber = this.getAttribute('data-sdg');
        const sdgTitle = this.querySelector('p').textContent;
        
        // You can add a modal or tooltip here to show more SDG information
        console.log(`SDG ${sdgNumber}: ${sdgTitle}`);
    });
});

// ========================================
// 13. TIMELINE ANIMATION
// ========================================

const timelineItems = document.querySelectorAll('.timeline-item');

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, {
    threshold: 0.3
});

timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transition = 'all 0.6s ease';
    
    if (index % 2 === 0) {
        item.style.transform = 'translateX(-50px)';
    } else {
        item.style.transform = 'translateX(50px)';
    }
    
    timelineObserver.observe(item);
});

// ========================================
// 14. LOADING ANIMATION
// ========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ========================================
// 15. CURSOR EFFECT (Optional Enhancement)
// ========================================

function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Add hover effect for interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .track-card, .nav-link');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
        });
    });
}

// Uncomment to enable custom cursor
// initCursorEffect();

// ========================================
// 16. KEYBOARD NAVIGATION
// ========================================

document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ========================================
// 17. UTILITY FUNCTIONS
// ========================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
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

// ========================================
// 18. PERFORMANCE OPTIMIZATIONS
// ========================================

// Lazy load images when they come into view
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ========================================
// 19. ANALYTICS & TRACKING (Optional)
// ========================================

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const btnText = this.textContent.trim();
        console.log(`Button clicked: ${btnText}`);
        
        // Add Google Analytics or other tracking here
        // Example: gtag('event', 'button_click', { button_name: btnText });
    });
});

// Track section views
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            console.log(`Section viewed: ${sectionId}`);
            
            // Add tracking here
            // Example: gtag('event', 'section_view', { section_id: sectionId });
        }
    });
}, {
    threshold: 0.5
});

document.querySelectorAll('.section').forEach(section => {
    if (section.id) {
        sectionObserver.observe(section);
    }
});

// ========================================
// 20. ERROR HANDLING
// ========================================

window.addEventListener('error', (e) => {
    console.error('Error occurred:', e.message);
    // You can send errors to a logging service here
});

// ========================================
// 21. BROWSER COMPATIBILITY CHECKS
// ========================================

function checkBrowserCompatibility() {
    // Check for CSS Grid support
    if (!window.CSS || !CSS.supports('display', 'grid')) {
        console.warn('CSS Grid not supported. Layout may not work correctly.');
    }
    
    // Check for Intersection Observer support
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver not supported. Some animations may not work.');
        // Load polyfill if needed
    }
    
    // Check for smooth scroll support
    if (!('scrollBehavior' in document.documentElement.style)) {
        console.warn('Smooth scrolling not supported natively.');
    }
}

checkBrowserCompatibility();

// ========================================
// 22. EXPORT FOR TESTING (Optional)
// ========================================

// If you want to test functions from console
window.NIRMAVORA = {
    initNavigation,
    initScrollEffects,
    initParticles,
    initCounters,
    version: '1.0.0',
    eventDate: '2026-02-19'
};

// ========================================
// Console Welcome Message
// ========================================

console.log(`
%c╔════════════════════════════════════════╗
║                                        ║
║      NIRMAVORA 2K26                   ║
║      Where Ideas Take Shape            ║
║                                        ║
║      Event Date: 19th February 2026   ║
║      Version: 1.0.0                   ║
║                                        ║
╚════════════════════════════════════════╝
`, 
'color: #F5B301; font-size: 12px; font-family: monospace;');

console.log('%cWebsite loaded successfully! 🚀', 'color: #B11226; font-size: 14px; font-weight: bold;');
console.log('%cFor event information, visit all sections or contact: nirmavora2k26@college.edu', 'color: #F05A28; font-size: 12px;');

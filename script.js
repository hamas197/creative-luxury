// ===== ARROW KEY BACKGROUND CONTROL =====
const bgElements = document.querySelectorAll('.bg-element');
let bgPosition = { x: 0, y: 0 };

document.addEventListener('keydown', (e) => {
    const step = 20;
    if (e.key === 'ArrowUp') bgPosition.y -= step;
    if (e.key === 'ArrowDown') bgPosition.y += step;
    if (e.key === 'ArrowLeft') bgPosition.x -= step;
    if (e.key === 'ArrowRight') bgPosition.x += step;

    bgElements.forEach((el, idx) => {
        el.style.transform = `translate(${bgPosition.x + (idx * 30)}px, ${bgPosition.y + (idx * 25)}px)`;
    });

    // Update position indicator
    const indicator = document.querySelector('.position-indicator');
    if (indicator) {
        indicator.textContent = `X: ${bgPosition.x} | Y: ${bgPosition.y}`;
    }
});

// ===== PARTICLE CREATION =====
function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 5 + 3;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.background = `radial-gradient(circle, rgba(212, 175, 55, 0.8), rgba(212, 175, 55, 0))`;
    particle.style.borderRadius = '50%';
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 2000);
}

// Create luxury particles on click
document.addEventListener('click', (e) => {
    for (let i = 0; i < 8; i++) {
        createParticle(e.clientX, e.clientY);
    }
});

// ===== RIPPLE EFFECT ON BUTTONS =====
document.querySelectorAll('.btn-ripple').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.appendChild(ripple);
    });
});

// ===== FORM HANDLING =====
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Show loading state
        formStatus.innerHTML = '<p class="text-luxury-gold font-medium animate-pulse">Processing your inquiry...</p>';

        // Simulate submission
        setTimeout(() => {
            formStatus.innerHTML = '<p class="text-luxury-gold-light font-medium animate-bounce">✓ Thank you. We will contact you shortly.</p>';
            contactForm.reset();

            setTimeout(() => {
                formStatus.innerHTML = '';
            }, 5000);
        }, 1200);
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== COUNTER ANIMATION =====
function animateCounter(element, target, duration = 1500) {
    let current = 0;
    const increment = target / (duration / 16);
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counter);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

// Trigger counters on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counterValue = entry.target.querySelector('.counter-value');
            if (counterValue && !counterValue.dataset.animated) {
                const target = parseInt(counterValue.textContent);
                animateCounter(counterValue, target);
                counterValue.dataset.animated = 'true';
                observer.unobserve(entry.target);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter-box').forEach(box => {
    observer.observe(box);
});

// ===== SCROLL ANIMATIONS =====
const fadeElements = document.querySelectorAll('.animate-fade-in-up, .luxury-card');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    fadeObserver.observe(el);
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('shadow-lg');
        header.style.borderBottomColor = 'rgba(212, 175, 55, 0.2)';
    } else {
        header.classList.remove('shadow-lg');
        header.style.borderBottomColor = 'rgba(212, 175, 55, 0.1)';
    }
});

// ===== PARALLAX EFFECT =====
window.addEventListener('scroll', () => {
    const parallaxElements = document.querySelectorAll('[class*="animate-float"], [class*="animate-sway"]');
    parallaxElements.forEach((el, index) => {
        const speed = 0.3 + (index * 0.05);
        el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
});

// ===== SEO OPTIMIZATION - Schema Markup =====
const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Creative Luxury Studios",
    "description": "Premium web design, development, and SEO optimization for luxury brands",
    "url": "https://creativeluxury.com",
    "telephone": "+1-888-555-0123",
    "email": "hello@creativeluxury.com",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Tech Innovation Hub",
        "addressLocality": "New York",
        "addressRegion": "NY",
        "postalCode": "10001",
        "addressCountry": "US"
    },
    "areaServed": ["US", "UK", "UAE"],
    "priceRange": "$$$",
    "sameAs": [
        "https://twitter.com/creativeluxury",
        "https://linkedin.com/company/creative-luxury",
        "https://instagram.com/creativeluxury"
    ]
};

// Add schema markup to page
const script = document.createElement('script');
script.type = 'application/ld+json';
script.textContent = JSON.stringify(schemaMarkup);
document.head.appendChild(script);

// ===== ACCESSIBILITY IMPROVEMENTS =====
// Add ARIA labels dynamically
document.querySelectorAll('[role="button"]:not([aria-label])').forEach(btn => {
    const text = btn.textContent.trim();
    if (text) btn.setAttribute('aria-label', text);
});

// ===== PERFORMANCE OPTIMIZATION - Lazy Loading =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.backgroundImage = entry.target.dataset.bg;
                observer.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll('[data-bg]').forEach(el => imageObserver.observe(el));
}

console.log('Creative Luxury - Luxury web experiences loaded successfully.');

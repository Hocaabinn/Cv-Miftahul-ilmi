/* ================= MOBILE MENU ================= */
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelectorAll('.nav-link');

/* Toggle Menu */
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show-menu');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('show-menu')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

/* Close Menu on Link Click */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
        if (navToggle) {
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
});

/* ================= BACKGROUND HEADER ================= */
const scrollHeader = () => {
    const header = document.getElementById('header');
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
};
window.addEventListener('scroll', scrollHeader);

/* ================= SCROLL SECTIONS ACTIVE LINK ================= */
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const sectionsClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

        if (sectionsClass) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active');
            } else {
                sectionsClass.classList.remove('active');
            }
        }
    });
};
window.addEventListener('scroll', scrollActive);

/* ================= SHOW SCROLL UP ================= */
const scrollUp = () => {
    const scrollUpBtn = document.getElementById('scroll-up');
    if (window.scrollY >= 350) {
        scrollUpBtn.classList.add('show-scroll');
    } else {
        scrollUpBtn.classList.remove('show-scroll');
    }
};
window.addEventListener('scroll', scrollUp);

/* ================= DARK LIGHT THEME ================= */
const themeButton = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const iconTheme = themeButton.querySelector('i');

// Get stored theme
const selectedTheme = localStorage.getItem('selected-theme');

// Apply stored theme
if (selectedTheme) {
    htmlElement.setAttribute('data-theme', selectedTheme);
    iconTheme.className = selectedTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// Toggle theme manually
themeButton.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('selected-theme', newTheme);

    // Change Icon
    iconTheme.className = newTheme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
});

/* ================= SCROLL ANIMATION & SKILLS BAR ================= */

// Assign animation directions to sections
const sectionAnimations = {
    'home': 'fade-up',
    'about': 'fade-up',
    'skills': 'fade-up',
    'experience': 'fade-up',
    'portfolio': 'fade-up',
    'contact': 'fade-up',
};

// Animate skill bars and counters when skills section is visible
function animateSkillsSection(section) {
    const fills = section.querySelectorAll('.skill-bar-fill');
    fills.forEach(fill => {
        const targetWidth = fill.getAttribute('data-width');
        fill.style.width = targetWidth + '%';
        fill.classList.add('animated');
    });

    const counters = section.querySelectorAll('.skill-stat-num');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'), 10);
        const duration = 1800;
        const step = Math.ceil(duration / target);
        let current = 0;
        const timer = setInterval(() => {
            current++;
            counter.textContent = current;
            if (current >= target) clearInterval(timer);
        }, step);
    });
}

// Section observer - triggers fade-in-up as user scrolls
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('skills')) {
                animateSkillsSection(entry.target);
            }
            sectionObserver.unobserve(entry.target);
        }
    });
}, { root: null, rootMargin: '-60px 0px', threshold: 0.08 });

// Add fade-in-up to all sections and observe
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in-up');
    sectionObserver.observe(section);
});

/* ================= SCROLL REVEAL for sr-item ================= */
// Assign alternating animations to sr-items for variety
const srObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible');
            srObserver.unobserve(entry.target);
        }
    });
}, { root: null, rootMargin: '-40px 0px', threshold: 0.1 });

// Set alternating animation directions on sr-items
document.querySelectorAll('.sr-item').forEach((el, i) => {
    const directions = ['from-bottom', 'from-left', 'from-right', 'from-bottom'];
    el.classList.add(directions[i % directions.length]);
    srObserver.observe(el);
});

/* ================= ANIMATE INDIVIDUAL CARDS ON SCROLL ================= */
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('card-visible');
            cardObserver.unobserve(entry.target);
        }
    });
}, { root: null, rootMargin: '-20px 0px', threshold: 0.12 });

document.querySelectorAll('.portfolio-card, .stats-card, .timeline-item').forEach((card, i) => {
    card.classList.add('card-anim');
    card.style.transitionDelay = (i * 0.12) + 's';
    cardObserver.observe(card);
});

/* ================= PARALLAX EFFECT ON SCROLL ================= */
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const portrait = document.querySelector('.hero-portrait');
    if (portrait && scrollY < window.innerHeight) {
        portrait.style.transform = `translateY(${scrollY * 0.15}px)`;
    }
});

/* ================= CONTACT FORM VALIDATION ================= */
const contactForm = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success-msg');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic Validation
        let isValid = true;
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const msgInput = document.getElementById('contact-message');

        if (nameInput.value.trim() === '') isValid = false;
        if (emailInput.value.trim() === '' || !emailInput.value.includes('@')) isValid = false;
        if (msgInput.value.trim() === '') isValid = false;

        if (isValid) {
            // Simulate form submission
            const submitBtn = document.getElementById('contact-submit');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Mengirim...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Show success message
                successMsg.style.display = 'block';
                contactForm.reset();

                // Hide message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            }, 1500);
        }
    });
}

/* ================= TYPING ANIMATION ================= */
const textArray = ["Miftahul ilmi", "Frontend Developer", "AI Junior Developer", "Web3 Contributor"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

const typedTextSpan = document.querySelector(".typing-text");
const cursorSpan = document.querySelector(".cursor");

function type() {
    if (!typedTextSpan) return;
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (!typedTextSpan) return;
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}


document.addEventListener("DOMContentLoaded", function () {
    if (textArray.length) setTimeout(type, newTextDelay + 250);

    /* ================= BUTTON RIPPLE EFFECT ================= */
    const rippleTargets = document.querySelectorAll(
        '.btn, .btn-dark, .contact-submit-btn, .nav-link, .github-btn, .contact-social-btn, .theme-toggle'
    );

    rippleTargets.forEach(el => {
        el.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            const rect = this.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add('ripple-circle');

            // Remove existing ripples
            const existing = this.querySelector('.ripple-circle');
            if (existing) existing.remove();

            this.appendChild(circle);

            // Cleanup after animation
            setTimeout(() => circle.remove(), 600);
        });
    });

    /* ================= IMAGE LAZY FADE ================= */
    const allImages = document.querySelectorAll('img');
    allImages.forEach(img => {
        img.classList.add('lazy-img');
        if (img.complete && img.naturalWidth !== 0) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => img.classList.add('loaded'));
            img.addEventListener('error', () => img.classList.add('loaded')); // fallback
        }
    });
});


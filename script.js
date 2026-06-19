// ===================================
// PRELOADER
// ===================================
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        initAnimations();
    }, 1200);
});

// ===================================
// CUSTOM CURSOR
// ===================================
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

document.addEventListener('mousemove', (e) => {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorOutline.style.left = e.clientX + 'px';
    cursorOutline.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .skill-tag, .project-card, .glass-card').forEach(el => {
    el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovered'));
});

// ===================================
// SCROLL PROGRESS
// ===================================
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    document.getElementById('scroll-progress').style.width = progress + '%';
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Active nav link highlight
    updateActiveNav();
    
    // Proficiency bars
    animateProfBars();
    
    // Counter animation
    animateCounters();
});

// ===================================
// HAMBURGER MENU
// ===================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const bars = hamburger.querySelectorAll('.bar');
    bars[0].style.transform = navLinks.classList.contains('open') ? 'rotate(45deg) translate(5px, 6px)' : '';
    bars[1].style.opacity = navLinks.classList.contains('open') ? '0' : '1';
    bars[2].style.transform = navLinks.classList.contains('open') ? 'rotate(-45deg) translate(5px, -6px)' : '';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.querySelectorAll('.bar').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    });
});

// ===================================
// ACTIVE NAV HIGHLIGHT
// ===================================
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;
    
    sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.style.color = '');
                link.style.color = 'var(--primary)';
            }
        }
    });
}

// ===================================
// TYPING ANIMATION
// ===================================
const texts = [
    'Data Scientist',
    'AI Enthusiast'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function typeEffect() {
    const currentText = texts[textIndex];
    if (!isDeleting) {
        typingEl.textContent = currentText.slice(0, ++charIndex);
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 2000);
            return;
        }
    } else {
        typingEl.textContent = currentText.slice(0, --charIndex);
        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    }
    setTimeout(typeEffect, isDeleting ? 60 : 100);
}

// ===================================
// COUNTER ANIMATION
// ===================================
let countersAnimated = false;
function animateCounters() {
    if (countersAnimated) return;
    const heroSection = document.getElementById('hero');
    const rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        countersAnimated = true;
        document.querySelectorAll('.stat-number').forEach(el => {
            const target = parseInt(el.dataset.target);
            let count = 0;
            const step = target / 50;
            const interval = setInterval(() => {
                count = Math.min(count + step, target);
                el.textContent = Math.floor(count);
                if (count >= target) clearInterval(interval);
            }, 40);
        });
    }
}

// ===================================
// PROFICIENCY BARS ANIMATION
// ===================================
let profAnimated = false;
function animateProfBars() {
    if (profAnimated) return;
    const section = document.getElementById('skills');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
        profAnimated = true;
        document.querySelectorAll('.prof-fill').forEach(bar => {
            const width = bar.dataset.width;
            setTimeout(() => { bar.style.width = width + '%'; }, 300);
        });
    }
}

// ===================================
// AOS INIT + ALL INITS
// ===================================
function initAnimations() {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80
    });
    typeEffect();
    animateCounters();
}

// ===================================
// CONTACT FORM
// ===================================
function handleSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    btn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
        btn.disabled = false;
        document.getElementById('form-success').style.display = 'flex';
        document.getElementById('form-success').style.alignItems = 'center';
        document.getElementById('form-success').style.gap = '0.5rem';
        document.getElementById('contact-form').reset();
        setTimeout(() => {
            document.getElementById('form-success').style.display = 'none';
        }, 4000);
    }, 1800);
}

// ===================================
// SMOOTH SCROLL OFFSET
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ===================================
// SKILL TAGS HOVER RIPPLE
// ===================================
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('click', function () {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => { this.style.transform = ''; }, 150);
    });
});

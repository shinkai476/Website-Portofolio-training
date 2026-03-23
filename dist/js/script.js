// ========================================
// PARTICLE BACKGROUND EFFECT
// ========================================
const particlesContainer = document.getElementById('particles');

function createParticles() {
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 15 + 's';
        
        // Random animation duration
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random color variation
        const colors = ['#8b5cf6', '#ec4899', '#3b82f6', '#06b6d4'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.boxShadow = `0 0 ${size * 3}px ${particle.style.background}`;
        
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// ========================================
// SCROLL TO TOP FUNCTIONALITY
// ========================================
const scrollUp = document.querySelector(".scroll-up");

window.addEventListener("scroll", () => {
    // Scroll to top button visibility
    if (window.scrollY > 600) {
        scrollUp.classList.add("scroll-active");
    } else {
        scrollUp.classList.remove("scroll-active");
    }
    
    // Navbar scroll effect
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
    
    // Active nav link on scroll
    updateActiveNavLink();
});

// Scroll to top click event with smooth scroll
scrollUp.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// ========================================
// MOBILE MENU TOGGLE
// ========================================
const menuToggle = document.getElementById("menuToggle");
const menu = document.querySelector(".navbar-box .menu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    menu.classList.toggle("active");
    menuToggle.innerHTML = menu.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = menu.classList.contains("active") ? "hidden" : "";
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = "";
    });
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !menuToggle.contains(e.target) && menu.classList.contains("active")) {
        menu.classList.remove("active");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        document.body.style.overflow = "";
    }
});

// ========================================
// ACTIVE NAV LINK ON SCROLL
// ========================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll("section, header");
    const navLinks = document.querySelectorAll(".nav-link");
    
    let current = "";
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").slice(1) === current) {
            link.classList.add("active");
        }
    });
}

// ========================================
// STATS COUNTER ANIMATION - ENHANCED
// ========================================
const statNumbers = document.querySelectorAll(".stat-number");

const animateStats = () => {
    statNumbers.forEach(stat => {
        const target = +stat.getAttribute("data-target");
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.innerText = target + "+";
                stat.style.textShadow = "0 0 30px rgba(139, 92, 246, 0.8)";
            }
        };
        updateCounter();
    });
};

// Trigger stats animation when section is visible
const statsSection = document.querySelector(".stats");
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        if (href !== "#" && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        }
    });
});

// ========================================
// PARALLAX EFFECT FOR HERO IMAGE
// ========================================
const heroImage = document.querySelector(".hero-image img");
if (heroImage) {
    window.addEventListener("scroll", () => {
        const scrolled = window.scrollY;
        const heroSection = document.querySelector(".hero");
        if (scrolled < heroSection.offsetHeight && window.innerWidth > 768) {
            const parallaxSpeed = 0.15;
            heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        }
    });
}

// ========================================
// TYPED.JS CURSOR STYLE
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    const typedCursor = document.querySelector(".typed-cursor");
    if (typedCursor) {
        typedCursor.style.color = "#a78bfa";
        typedCursor.style.opacity = "1";
        typedCursor.style.textShadow = "0 0 10px rgba(139, 92, 246, 0.5)";
    }
});

// ========================================
// AOS ANIMATION REFRESH ON RESIZE
// ========================================
window.addEventListener("resize", () => {
    AOS.refresh();
});

// ========================================
// INTERACTIVE HOVER EFFECTS FOR CARDS
// ========================================
const projectCards = document.querySelectorAll(".proyek-box .box");
const toolCards = document.querySelectorAll(".tool-item");

// Add tilt effect on mouse move
projectCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });
    
    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
    });
});

// ========================================
// GLOW EFFECT ON MOUSE MOVE
// ========================================
document.addEventListener("mousemove", (e) => {
    const glowElements = document.querySelectorAll(".btn-primary, .btn-secondary, .social a");
    
    glowElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        el.style.setProperty("--mouse-x", `${x}px`);
        el.style.setProperty("--mouse-y", `${y}px`);
    });
});

// ========================================
// CONSOLE WELCOME MESSAGE
// ========================================
console.log("%c👋 Welcome to Yudhoro's Portfolio!", "font-size: 24px; font-weight: bold; color: #8b5cf6; text-shadow: 0 0 10px rgba(139, 92, 246, 0.5);");
console.log("%cBuilt with professionalism & passion 💜", "font-size: 14px; color: #a78bfa;");
console.log("%c© 2026 Yudhoro Kunto Wibisono", "font-size: 12px; color: #6b7280;");
// Function to show different pages with smooth transition
function showPage(pageName) {
    // Hide all pages with fade out
    const pages = document.querySelectorAll('.page');
    const activePage = document.querySelector('.page.active');
    
    if (activePage) {
        activePage.style.opacity = '0';
        setTimeout(() => {
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page with fade in
            const newPage = document.getElementById(pageName);
            newPage.classList.add('active');
            newPage.style.opacity = '0';
            setTimeout(() => {
                newPage.style.opacity = '1';
            }, 50);
        }, 300);
    } else {
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById(pageName).classList.add('active');
    }
    
    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    event.target.classList.add('active');
    
    // Scroll to top smoothly
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add transition to pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.style.transition = 'opacity 0.3s ease';
    });
    
    // Sticky navigation on scroll
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.hero-content, .process-section, .contact-methods');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Add hover effect to contact icons
    const contactIcons = document.querySelectorAll('.contact-icon');
    contactIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(360deg)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });
    
    // Add click effect to buttons
    const buttons = document.querySelectorAll('.btn-primary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const sambalBowl = document.querySelector('.sambal-bowl');
        const productImage = document.querySelector('.product-image');
        
        if (sambalBowl && window.innerWidth > 768) {
            sambalBowl.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
        
        if (productImage && window.innerWidth > 768) {
            productImage.style.transform = `translateY(${scrolled * -0.2}px)`;
        }
    });
    
    // Add animation to jars on hover
    const jars = document.querySelectorAll('.jar');
    jars.forEach((jar, index) => {
        jar.addEventListener('mouseenter', function() {
            jars.forEach((otherJar, otherIndex) => {
                if (otherIndex !== index) {
                    otherJar.style.transform = 'scale(0.95)';
                    otherJar.style.opacity = '0.7';
                }
            });
        });
        
        jar.addEventListener('mouseleave', function() {
            jars.forEach(otherJar => {
                otherJar.style.transform = 'scale(1)';
                otherJar.style.opacity = '1';
            });
        });
    });
    
    // Counter animation for features
    const features = document.querySelectorAll('.features li');
    let hasAnimated = false;
    
    window.addEventListener('scroll', function() {
        const featuresSection = document.querySelector('.features');
        if (featuresSection && !hasAnimated) {
            const rect = featuresSection.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                features.forEach((feature, index) => {
                    setTimeout(() => {
                        feature.style.transform = 'translateX(0)';
                        feature.style.opacity = '1';
                    }, index * 200);
                });
                hasAnimated = true;
            }
        }
    });
    
    // Add smooth hover effect to ingredient cards
    const ingredientCards = document.querySelectorAll('.ingredient-card');
    ingredientCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // Logo click to go home
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', function() {
        const homeLink = document.querySelector('a[onclick*="home"]');
        if (homeLink) {
            homeLink.click();
        }
    });
    
    // Add typing effect to hero title on home page
    const heroTitle = document.querySelector('#home h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        // Start typing when page loads
        setTimeout(typeWriter, 500);
    }
    
    // Add click animation to contact methods
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Store info hover effect
    const storeInfo = document.querySelector('.store-info');
    if (storeInfo) {
        storeInfo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        storeInfo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Animate gallery images on load
    const galleryImages = document.querySelectorAll('.ingredient-card, .product-display');
    galleryImages.forEach((img, index) => {
        setTimeout(() => {
            img.style.opacity = '1';
            img.style.transform = 'scale(1)';
        }, index * 200);
    });
    
    // Add cursor trail effect
    let mouseX = 0;
    let mouseY = 0;
    let trailX = 0;
    let trailY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth cursor follow for interactive elements
    function animateTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        requestAnimationFrame(animateTrail);
    }
    animateTrail();
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        setTimeout(() => {
            document.body.style.transition = 'opacity 0.5s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Smooth scroll to sections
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
    
    // Add pulse animation to CTA buttons
    setInterval(() => {
        const ctaButtons = document.querySelectorAll('.btn-primary');
        ctaButtons.forEach(button => {
            button.style.animation = 'none';
            setTimeout(() => {
                button.style.animation = 'pulse 0.5s ease';
            }, 10);
        });
    }, 5000);
    
    // Footer links animation
    const footerLinks = document.querySelectorAll('footer a');
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
});

// Add ripple CSS and pulse animation dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .btn-primary {
        position: relative;
        overflow: hidden;
    }
    
    * {
        transition: transform 0.3s ease, opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

// Preload images for smooth transitions
function preloadImages() {
    const images = [
        // Add your image URLs here if you have any
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadImages();

// Add performance optimization
let ticking = false;

function requestTick(callback) {
    if (!ticking) {
        requestAnimationFrame(callback);
        ticking = true;
    }
}

// Debounce function for scroll events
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

// Add scroll progress indicator
const scrollProgress = document.createElement('div');
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #4CAF50, #8BC34A);
    z-index: 9999;
    transition: width 0.2s ease;
`;
document.body.appendChild(scrollProgress);

window.addEventListener('scroll', debounce(() => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
}, 10));

console.log('Yurmayur Bintan Website - Ready! 🌿');
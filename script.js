// Navigation functionality
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const searchIcon = document.getElementById('searchIcon');
const searchBox = document.getElementById('searchBox');
const searchClose = document.getElementById('searchClose');
const navbar = document.getElementById('navbar');

// Mobile menu toggle
if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Search box toggle
if (searchIcon) {
    searchIcon.addEventListener('click', () => {
        searchBox.classList.add('active');
    });
}

if (searchClose) {
    searchClose.addEventListener('click', () => {
        searchBox.classList.remove('active');
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hero Slider
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto slide
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
    
    // Dot click handlers
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
}

// Animated Counter for Stats
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const duration = 2000; // 2 seconds
    const stepTime = duration / 100;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString();
        }
    }, stepTime);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Trigger counter animation for stat numbers
            if (entry.target.classList.contains('stat-number')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .category-card, .benefit-card, .value-card, .team-card, .product-card');
    animatedElements.forEach(el => observer.observe(el));
    
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => observer.observe(el));
});

// Category card hover effect
const categoryCards = document.querySelectorAll('.category-card');
categoryCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Product Filtering and Sorting
const filterCheckboxes = document.querySelectorAll('.filter-option input[type="checkbox"]');
const priceRange = document.getElementById('priceRange');
const priceValue = document.getElementById('priceValue');
const sortSelect = document.getElementById('sortSelect');
const productsGrid = document.getElementById('productsGrid');
const productCount = document.getElementById('productCount');
const filterReset = document.querySelector('.filter-reset');

// Price range slider
if (priceRange && priceValue) {
    priceRange.addEventListener('input', (e) => {
        priceValue.textContent = `$${e.target.value}`;
        filterProducts();
    });
}

// Filter functionality
function filterProducts() {
    if (!productsGrid) return;
    
    const selectedCategories = Array.from(filterCheckboxes)
        .filter(cb => cb.checked && cb.value !== 'all')
        .map(cb => cb.value);
    
    const maxPrice = priceRange ? parseInt(priceRange.value) : 5000;
    const products = productsGrid.querySelectorAll('.product-card');
    let visibleCount = 0;
    
    products.forEach(product => {
        const category = product.getAttribute('data-category');
        const price = parseInt(product.getAttribute('data-price'));
        
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(category);
        const priceMatch = price <= maxPrice;
        
        if (categoryMatch && priceMatch) {
            product.style.display = 'block';
            setTimeout(() => {
                product.style.opacity = '1';
                product.style.transform = 'scale(1)';
            }, 50);
            visibleCount++;
        } else {
            product.style.opacity = '0';
            product.style.transform = 'scale(0.8)';
            setTimeout(() => {
                product.style.display = 'none';
            }, 300);
        }
    });
    
    if (productCount) {
        productCount.textContent = visibleCount;
    }
}

// Category filter checkboxes
filterCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        if (e.target.value === 'all') {
            filterCheckboxes.forEach(cb => {
                if (cb !== e.target) cb.checked = false;
            });
        } else {
            const allCheckbox = Array.from(filterCheckboxes).find(cb => cb.value === 'all');
            if (allCheckbox) allCheckbox.checked = false;
        }
        filterProducts();
    });
});

// Sort functionality
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        const sortBy = e.target.value;
        const products = Array.from(productsGrid.querySelectorAll('.product-card'));
        
        products.sort((a, b) => {
            switch(sortBy) {
                case 'price-low':
                    return parseInt(a.getAttribute('data-price')) - parseInt(b.getAttribute('data-price'));
                case 'price-high':
                    return parseInt(b.getAttribute('data-price')) - parseInt(a.getAttribute('data-price'));
                case 'name':
                    return a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent);
                default:
                    return 0;
            }
        });
        
        products.forEach(product => productsGrid.appendChild(product));
    });
}

// Reset filters
if (filterReset) {
    filterReset.addEventListener('click', () => {
        filterCheckboxes.forEach(cb => {
            if (cb.value === 'all') {
                cb.checked = true;
            } else {
                cb.checked = false;
            }
        });
        if (priceRange) {
            priceRange.value = 5000;
            priceValue.textContent = '$5000';
        }
        filterProducts();
    });
}

// Add to Cart functionality
const addToCartButtons = document.querySelectorAll('.add-to-cart');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Animation effect
        this.textContent = 'Added!';
        this.style.background = '#27ae60';
        
        // Create floating cart animation
        const rect = this.getBoundingClientRect();
        const floatingItem = document.createElement('div');
        floatingItem.innerHTML = '<i class="fas fa-shopping-cart"></i>';
        floatingItem.style.position = 'fixed';
        floatingItem.style.left = rect.left + 'px';
        floatingItem.style.top = rect.top + 'px';
        floatingItem.style.fontSize = '24px';
        floatingItem.style.color = 'var(--primary-color)';
        floatingItem.style.zIndex = '9999';
        floatingItem.style.pointerEvents = 'none';
        floatingItem.style.transition = 'all 0.8s ease';
        
        document.body.appendChild(floatingItem);
        
        // Animate to cart icon
        setTimeout(() => {
            const cartIcon = document.querySelector('.nav-icons .fa-shopping-cart');
            const cartRect = cartIcon.getBoundingClientRect();
            floatingItem.style.left = cartRect.left + 'px';
            floatingItem.style.top = cartRect.top + 'px';
            floatingItem.style.opacity = '0';
            floatingItem.style.transform = 'scale(0.2)';
        }, 100);
        
        setTimeout(() => {
            floatingItem.remove();
            this.textContent = 'Add to Cart';
            this.style.background = '';
        }, 1000);
    });
});




















const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        const formWrapper = contactForm.closest('.contact-form-wrapper');
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle" style="font-size: 48px; color: #27ae60; margin-bottom: 20px;"></i>
            <h3>Message Sent Successfully!</h3>
            <p>Thank you for contacting World Cross Market. We'll get back to you within 24 hours.</p>
        `;
        successMessage.style.cssText = `
            text-align: center;
            padding: 60px;
            background: white;
            border-radius: var(--border-radius);
        `;
        
        formWrapper.innerHTML = '';
        formWrapper.appendChild(successMessage);
        
        // Scroll to message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// Chat button functionality
const chatButton = document.querySelector('.chat-button');
if (chatButton) {
    chatButton.addEventListener('click', () => {
        alert('Live chat would open here. This is a demo website.');
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Load animations on scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.feature-card, .category-card, .benefit-card, .value-card');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set initial state for scroll animations
document.querySelectorAll('.feature-card, .category-card, .benefit-card, .value-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Initial check

// Product card hover effect with tilt
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Initialize URL parameters for product filtering
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category && filterCheckboxes) {
        filterCheckboxes.forEach(cb => {
            if (cb.value === category) {
                cb.checked = true;
            } else if (cb.value !== 'all') {
                cb.checked = false;
            }
        });
        
        const allCheckbox = Array.from(filterCheckboxes).find(cb => cb.value === 'all');
        if (allCheckbox) allCheckbox.checked = false;
        
        filterProducts();
    }
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Globe animation rotation speed control
const globeAnimation = document.querySelector('.globe-animation');
if (globeAnimation) {
    let rotation = 0;
    setInterval(() => {
        rotation += 0.5;
        globeAnimation.style.transform = `rotate(${rotation}deg)`;
    }, 50);
}

// Timeline animation on scroll
const timelineItems = document.querySelectorAll('.timeline-item, .history-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, { threshold: 0.3 });

timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-50px)';
    item.style.transition = 'all 0.6s ease';
    timelineObserver.observe(item);
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    ripple.style.top = `${event.clientY - button.offsetTop - radius}px`;
    ripple.className = 'ripple';
    
    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) {
        existingRipple.remove();
    }
    
    button.appendChild(ripple);
}

// Add ripple effect CSS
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
    
    button, .cta-button, .submit-button, .chat-button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Apply ripple to all buttons
const buttons = document.querySelectorAll('button, .cta-button, .submit-button, .chat-button');
buttons.forEach(button => {
    button.addEventListener('click', createRipple);
});

console.log('World Cross Market website loaded successfully!');

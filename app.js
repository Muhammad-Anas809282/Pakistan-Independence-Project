// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Smooth scrolling for anchor links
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
    
    // Fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
    
    // Contact form handling
    const wishForm = document.getElementById('wishForm');
    const thankYouModal = document.getElementById('thankYouModal');
    const closeModal = document.getElementById('closeModal');
    
    if (wishForm) {
        wishForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(wishForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const city = formData.get('city');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !city || !message) {
                alert('Please fill in all fields / براہ کرم تمام فیلڈز بھریں');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address / براہ کرم صحیح ای میل ایڈریس درج کریں');
                return;
            }
            
            // Simulate form submission
            submitWish(name, email, city, message);

        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            thankYouModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    if (thankYouModal) {
        thankYouModal.addEventListener('click', function(e) {
            if (e.target === thankYouModal) {
                thankYouModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Enhanced fireworks animation
    createFireworks();
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(1, 65, 28, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(1, 65, 28, 0.3)';
            } else {
                navbar.style.background = 'rgba(1, 65, 28, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Close modal with Escape key
        if (e.key === 'Escape' && thankYouModal && thankYouModal.style.display === 'block') {
            thankYouModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
        
        // Toggle mobile menu with Enter key when hamburger is focused
        if (e.key === 'Enter' && document.activeElement === hamburger) {
            hamburger.click();
        }
    });
    
    // Add loading animation to images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.alt = 'Image could not be loaded';
            this.style.opacity = '0.5';
        });
    });
});

// Submit wish function
function submitWish(name, email, city, message) {
    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>Sending... / بھیجا جا رہا ہے...</span>';
    submitBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // Reset form
        document.getElementById('wishForm').reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Show success modal
        showThankYouModal();
        
        // Store wish in localStorage (for demo purposes)
        storeWish(name, email, city, message);
        
        console.log('Independence Day wish submitted:', {
            name,
            email,
            city,
            message,
            timestamp: new Date().toISOString()
        });
    }, 2000);
}

// Show thank you modal
function showThankYouModal() {
    const modal = document.getElementById('thankYouModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Add celebration sound effect (if audio is enabled)
        playSuccessSound();
        
        // Auto-close modal after 5 seconds
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 5000);
    }
}

// Store wish in localStorage
function storeWish(name, email, city, message) {
    try {
        const wishes = JSON.parse(localStorage.getItem('pakistanWishes') || '[]');
        wishes.push({
            name,
            email,
            city,
            message,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('pakistanWishes', JSON.stringify(wishes));
    } catch (error) {
        console.error('Error storing wish:', error);
    }
}

// Create enhanced fireworks
function createFireworks() {
    const fireworksContainer = document.querySelector('.fireworks-container');
    if (!fireworksContainer) return;
    
    // Add more dynamic fireworks
    setInterval(() => {
        if (Math.random() > 0.7) { // 30% chance every interval
            createSingleFirework();
        }
    }, 3000);
}

// Create single firework
function createSingleFirework() {
    const fireworksContainer = document.querySelector('.fireworks-container');
    if (!fireworksContainer) return;
    
    const firework = document.createElement('div');
    firework.className = 'firework';
    firework.style.left = Math.random() * 100 + '%';
    firework.style.background = getRandomColor();
    
    fireworksContainer.appendChild(firework);
    
    // Remove firework after animation
    setTimeout(() => {
        if (firework.parentNode) {
            firework.parentNode.removeChild(firework);
        }
    }, 3000);
}

// Get random color for fireworks
function getRandomColor() {
    const colors = ['#ff6b35', '#4CAF50', '#2196F3', '#FF9800', '#E91E63', '#9C27B0', '#00BCD4'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Play success sound (optional)
function playSuccessSound() {
    try {
        // Create audio context for success sound
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.2);
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (error) {
        // Audio not supported or blocked
        console.log('Audio not available');
    }
}

// Utility function to format date in Urdu
function formatUrduDate(date) {
    const urduMonths = [
        'جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
        'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'
    ];
    
    const urduNumbers = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    
    const day = date.getDate().toString().split('').map(d => urduNumbers[parseInt(d)]).join('');
    const month = urduMonths[date.getMonth()];
    const year = date.getFullYear().toString().split('').map(d => urduNumbers[parseInt(d)]).join('');
    
    return `${day} ${month} ${year}`;
}

// Add special Independence Day countdown (if before August 14)
function addCountdown() {
    const today = new Date();
    const currentYear = today.getFullYear();
    let independenceDay = new Date(currentYear, 7, 14); // August 14
    
    // If Independence Day has passed this year, set for next year
    if (today > independenceDay) {
        independenceDay = new Date(currentYear + 1, 7, 14);
    }
    
    const timeDiff = independenceDay - today;
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    if (daysLeft > 0 && daysLeft < 30) {
        const countdownElement = document.createElement('div');
        countdownElement.className = 'countdown-banner';
        countdownElement.innerHTML = `
            <p>Independence Day in ${daysLeft} days! / یوم آزادی ${daysLeft} دن میں!</p>
        `;
        countdownElement.style.cssText = `
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: linear-gradient(90deg, #01411C, #4CAF50);
            color: white;
            text-align: center;
            padding: 10px;
            z-index: 999;
            font-weight: bold;
            animation: slideDown 0.5s ease-out;
        `;
        
        document.body.appendChild(countdownElement);
        
        // Remove countdown after 5 seconds
        setTimeout(() => {
            countdownElement.style.animation = 'slideUp 0.5s ease-out forwards';
            setTimeout(() => {
                if (countdownElement.parentNode) {
                    countdownElement.parentNode.removeChild(countdownElement);
                }
            }, 500);
        }, 5000);
    }
}

// Initialize countdown on page load
document.addEventListener('DOMContentLoaded', addCountdown);

// Add CSS animations for countdown
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateY(-100%); }
        to { transform: translateY(0); }
    }
    
    @keyframes slideUp {
        from { transform: translateY(0); }
        to { transform: translateY(-100%); }
    }
`;
document.head.appendChild(style);

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

const CACHE_NAME = 'pakistan-independence-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/history.html',
    '/places.html',
    '/contact.html',
    '/styles.css',
    '/script.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});
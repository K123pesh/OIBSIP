// TechNova Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. Theme Toggle (Dark & Light Mode)
    // ==========================================
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
    
    // Retrieve theme from localStorage or fallback to default light
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            let activeTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = activeTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeIcon) return;
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
        }
    }

    // ==========================================
    // 2. Mobile Menu / Navigation Toggle
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    const navLinksItems = document.querySelectorAll('.nav-link, .nav-cta');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    // ==========================================
    // 3. Sticky Navbar & Scroll-to-Top Visibility
    // ==========================================
    const navbar = document.getElementById('navbar');
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', function() {
        // Navbar Scrolled Effect
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll to Top Button Visibility
        if (scrollToTopBtn) {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        }
    });

    // Click Scroll-to-Top Button
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 4. Smooth Scrolling for Navigation Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                // Calculate navbar offset (Navbar height: ~70px, Project Nav: 44px)
                const offsetTop = target.offsetTop - 110;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // 5. Reveal-on-Scroll Animations
    // ==========================================
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    
    const revealObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, revealObserverOptions);

    animateElements.forEach((element, index) => {
        // Stagger transitions slightly if they are siblings in a grid
        const parentGrid = element.closest('.services-grid, .why-grid, .testimonials-grid, .stats-container');
        if (parentGrid) {
            element.style.transitionDelay = `${(index % 3) * 0.1}s`;
        }
        revealObserver.observe(element);
    });

    // ==========================================
    // 6. Statistics Counter Animation
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const counterObserverOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -20px 0px'
    };

    const counterObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetEl = entry.target;
                const finalTarget = parseInt(targetEl.getAttribute('data-target'));
                animateCount(targetEl, finalTarget);
                observer.unobserve(targetEl);
            }
        });
    }, counterObserverOptions);

    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });

    function animateCount(element, targetValue) {
        let start = 0;
        const duration = 1500; // Animation duration in ms
        const steps = 50;
        const stepTime = duration / steps;
        const stepVal = targetValue / steps;

        const counterInterval = setInterval(() => {
            start += stepVal;
            if (start >= targetValue) {
                element.textContent = targetValue;
                clearInterval(counterInterval);
            } else {
                element.textContent = Math.floor(start);
            }
        }, stepTime);
    }

    // ==========================================
    // 7. Contact Form Submit Handling
    // ==========================================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');
            
            if (nameInput.value.trim() && emailInput.value.trim() && subjectInput.value.trim() && messageInput.value.trim()) {
                // Mock Success Feedback
                alert(`Thank you, ${nameInput.value}! Your message has been received. Our team at TechNova will get back to you shortly.`);
                contactForm.reset();
            } else {
                alert('Please fill out all the fields in the contact form.');
            }
        });
    }
});

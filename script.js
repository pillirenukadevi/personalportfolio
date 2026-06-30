/* ==========================================================================
   JAVASCRIPT - PORTFOLIO - RENUKA DEVI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ACTIVE NAVIGATION LINK HIGHLIGHTING
    highlightActiveLink();

    // 2. STICKY HEADER SCROLL SHIFT
    initStickyHeader();

    // 3. MOBILE HAMBURGER MENU & DRAWER (ACCESSIBLE)
    initMobileMenu();

    // 4. HERO SECTION TYPEWRITER ANIMATION
    initTypewriter();

    // 5. SCROLL REVEAL OBSERVER
    initScrollReveal();

    // 6. PROJECTS CATEGORY FILTERING (if on projects.html)
    initProjectFilters();

    // 7. CONTACT FORM VALIDATION & MODAL SUCCESS DIALOG (if on contact.html)
    initContactForm();
});

/**
 * 1. HIGHLIGHTS THE CURRENT ROUTE IN THE NAVBAR
 */
function highlightActiveLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === pageName || (pageName === '' && linkHref === 'index.html')) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
        }
    });
}

/**
 * 2. SHIFTS NAVBAR STYLE UPON SCROLLING DOWN
 */
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/**
 * 3. CONTROLS ACCESSIBLE DRAWER MOBILE MENU
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!hamburger || !navMenu) return;

    // Create dark overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    const toggleMenu = () => {
        const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
        hamburger.setAttribute('aria-expanded', !isExpanded);
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = isExpanded ? 'auto' : 'hidden'; // prevent bg scroll
    };

    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Close menu with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            toggleMenu();
            hamburger.focus();
        }
    });
}

/**
 * 4. TYPEWRITER ANIMATION ENGINE
 */
function initTypewriter() {
    const typedTextSpan = document.querySelector('.typed-text');
    if (!typedTextSpan) return;

    const roles = [
        "Information Technology Student", 
        "Aspiring Full Stack Developer", 
        "Java Programmer", 
        "Web Developer", 
        "AI Enthusiast"
    ];
    
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newRoleDelay = 2000; // Delay between roles
    let roleIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typedTextSpan.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newRoleDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typewriter
    setTimeout(type, 500);
}

/**
 * 5. SCROLL REVEAL OBSERVER
 * Uses IntersectionObserver to trigger entry transitions on scrolling
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * 6. PROJECTS GALLERY TAB FILTERING
 */
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length === 0 || projectCards.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add reveal effect transitions during filtering
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9) translateY(10px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 200);
            });
        });
    });
}

/**
 * 7. FORM VALIDATION & FEEDBACK CONTROL
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Check modal overlay
    let modal = document.getElementById('successModal');
    let closeModalBtn = document.getElementById('closeModal');
    
    if (!modal) {
        // Fallback dynamic modal creation if missing in html
        createDynamicModal();
        modal = document.getElementById('successModal');
        closeModalBtn = document.getElementById('closeModal');
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;

        // Reset previous validation errors
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('has-error'));

        // Input Fields checks
        const nameField = document.getElementById('name');
        const emailField = document.getElementById('email');
        const subjectField = document.getElementById('subject');
        const messageField = document.getElementById('message');

        // Name
        if (nameField.value.trim() === '') {
            showFieldError(nameField);
            isValid = false;
        }

        // Email
        if (emailField.value.trim() === '' || !isValidEmail(emailField.value.trim())) {
            showFieldError(emailField);
            isValid = false;
        }

        // Subject
        if (subjectField.value.trim() === '') {
            showFieldError(subjectField);
            isValid = false;
        }

        // Message
        if (messageField.value.trim() === '') {
            showFieldError(messageField);
            isValid = false;
        }

        if (isValid) {
            // Form is valid - submit via AJAX to FormSubmit
            const formData = new FormData(form);
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading status
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            fetch('https://formsubmit.co/ajax/renukadevipilli6@gmail.com', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    showSuccessModal();
                    form.reset();
                } else {
                    alert('There was a problem sending your message. Please try again.');
                }
            })
            .catch(error => {
                console.error('Error submitting form:', error);
                alert('There was a network error sending your message. Please try again.');
            })
            .finally(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            });
        }
    });

    // Helper functions
    function showFieldError(field) {
        const group = field.closest('.form-group');
        if (group) group.classList.add('has-error');
    }

    function isValidEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    function showSuccessModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Trap focus to modal
        const closeBtn = document.getElementById('closeModal');
        if (closeBtn) closeBtn.focus();
    }

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Modal Close handlers
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * CREATES MODAL POPUP PROGRAMMATICALLY IF NEEDED
 */
function createDynamicModal() {
    const modalMarkup = `
        <div id="successModal" class="modal-overlay" aria-modal="true" role="dialog" aria-labelledby="modalTitle">
            <div class="modal-content">
                <div class="modal-icon" aria-hidden="true">
                    <i class="fas fa-check"></i>
                </div>
                <h3 id="modalTitle" class="modal-title">Thank You!</h3>
                <p class="modal-desc">Your message has been sent successfully. Renuka will get back to you shortly.</p>
                <button type="button" id="closeModal" class="btn btn-primary">Close</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalMarkup);
}

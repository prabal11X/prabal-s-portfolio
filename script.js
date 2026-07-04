document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Premium Loading Performance Logic ---
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loaderBar');
    let progress = 0;

    const progressInterval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            setTimeout(() => {
                loader.classList.add('fade-out');
                initializeHeroSequence();
            }, 250);
        }
        loaderBar.style.width = `${progress}%`;
    }, 40);

    // --- 2. Custom Trailing Cursor Engine ---
    const cursor = document.getElementById('customCursor');
    if (window.innerWidth > 768 && cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        // Interactive scalable targets
        document.querySelectorAll('a, button, .project-card, .skill-chip, .service-card').forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
                cursor.style.background = 'transparent';
                cursor.style.border = '1px solid var(--accent)';
            });
            target.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'var(--accent)';
                cursor.style.border = 'none';
            });
        });
    }

    // --- 3. Clean Responsive Mobile Hamburger Navigation ---
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        hamburger.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
        document.body.style.overflow = navLinksContainer.classList.contains('open') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('open')) toggleMenu();
        });
    });

    // --- 4. Sticky Navbar Glass & Blur Effects ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 5. Pure Subtle Hero Mouse Parallax Effect ---
    const hero = document.getElementById('home');
    const heroBg = document.getElementById('heroBg');
    if (window.innerWidth > 992 && hero && heroBg) {
        hero.addEventListener('mousemove', (e) => {
            const moveX = (e.clientX - window.innerWidth / 2) * 0.015;
            const moveY = (e.clientY - window.innerHeight / 2) * 0.015;
            heroBg.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }

    // --- 6. Initial Hero Sequencer Engine ---
    function initializeHeroSequence() {
        const heroSection = document.getElementById('home');
        heroSection.classList.add('ready');

        // Skill Tags sequential entry delay
        const tags = document.querySelectorAll('.hero-tag');
        tags.forEach((tag, index) => {
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateX(0)';
                tag.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
            }, 400 + (index * 120));
        });
    }

    // --- 7. High Performance Scroll Animation System (Intersection Observer) ---
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Trigger internal stagger items cleanly if present
                const staggers = entry.target.querySelectorAll('.stagger-item');
                if (staggers.length > 0) {
                    staggers.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animated');
                        }, index * 100);
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    document.querySelectorAll('.scroll-reveal').forEach(section => {
        revealObserver.observe(section);
    });

    // --- 8. Dynamic Navigation Tracking Logic ---
    const sections = document.querySelectorAll('header, section');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --- 9. Material Ripple-Click FX Engine ---
    document.querySelectorAll('.ripple-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // --- 10. Smooth Back to Top Action ---
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 600) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.pointerEvents = 'all';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.pointerEvents = 'none';
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
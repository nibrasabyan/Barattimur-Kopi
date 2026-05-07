document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Logic
    const preloader = document.getElementById('preloader');
    
    // Simulate loading time for visual effect (steam animation)
    setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        
        // Trigger hero animations after preloader disappears
        setTimeout(() => {
            document.querySelectorAll('#hero .reveal-text, #hero .reveal-fade').forEach(el => {
                el.classList.add('active');
            });
        }, 300);
    }, 2000);

    // 2. Navbar Scroll Effect & Parallax Hero
    const navbar = document.getElementById('navbar');
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        // Navbar Scrolled State
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hero Parallax Effect
        if (heroBg && window.scrollY < window.innerHeight) {
            const scrollPos = window.scrollY;
            heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
        }
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    });

    const closeMobileMenu = () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    closeMenu.addEventListener('click', closeMobileMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // 4. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal-up');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 5. Smooth Scroll for Anchor Links (fallback for browsers without CSS smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky header
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Optional: Drag to scroll for testimonials on desktop
    const reviewTrack = document.querySelector('.review-track');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (reviewTrack) {
        reviewTrack.addEventListener('mousedown', (e) => {
            isDown = true;
            reviewTrack.style.cursor = 'grabbing';
            startX = e.pageX - reviewTrack.offsetLeft;
            scrollLeft = reviewTrack.scrollLeft;
        });
        
        reviewTrack.addEventListener('mouseleave', () => {
            isDown = false;
            reviewTrack.style.cursor = 'grab';
        });
        
        reviewTrack.addEventListener('mouseup', () => {
            isDown = false;
            reviewTrack.style.cursor = 'grab';
        });
        
        reviewTrack.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - reviewTrack.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            reviewTrack.scrollLeft = scrollLeft - walk;
        });
    }
});

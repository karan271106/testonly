document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Icon Vector Systems
    lucide.createIcons();

    // 2. Clear Screen Preloader Mask
    const loader = document.getElementById('loader');
    if (loader) {
        const dismissLoader = () => {
            setTimeout(() => {
                loader.classList.add('opacity-0');
                setTimeout(() => loader.remove(), 1000);
            }, 400);
        };
        if (document.readyState === 'complete') dismissLoader();
        else window.addEventListener('load', dismissLoader);
    }

    // 3. Coordinate Tracking Custom Ambient Radial Light Field
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        cursorGlow.classList.remove('opacity-0');
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.setProperty('--x', `${e.clientX}px`);
            cursorGlow.style.setProperty('--y', `${e.clientY}px`);
        });
    }

    // 4. Mathematical 3D Perspective Card Tilt Mechanism
    const tiltCards = document.querySelectorAll('.tilt-card');
    if (window.matchMedia('(pointer: fine)').matches) {
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const xc = rect.width / 2;
                const yc = rect.height / 2;
                
                const angleX = (yc - y) / 16; 
                const angleY = (x - xc) / 16;
                
                card.style.transform = `rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-4px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }

    // 5. Magnetic Kinetic Button Physics Integration
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    if (window.matchMedia('(pointer: fine)').matches) {
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - (rect.width / 2);
                const y = e.clientY - rect.top - (rect.height / 2);
                
                btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0px, 0px)';
            });
        });
    }

    // 6. Intersection Observers for Fluid Content Animation
    const revealElements = document.querySelectorAll('.reveal-element');
    const displayObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                const bars = entry.target.querySelectorAll('.progress-bar');
                bars.forEach(bar => {
                    const value = bar.getAttribute('data-target');
                    bar.style.transform = `scaleX(${value / 100})`;
                });
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => displayObserver.observe(el));

    // 7. Dynamic Header Shrink Transitions & Section Track Mapping
    const headerNav = document.querySelector('header nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        let activeId = '';
        const scrollYOffset = window.scrollY + 140;

        if (headerNav) {
            if (window.scrollY > 30) {
                headerNav.parentElement.classList.remove('py-6');
                headerNav.parentElement.classList.add('py-3');
                headerNav.classList.add('shadow-2xl', 'bg-zinc-950/70');
            } else {
                headerNav.parentElement.classList.remove('py-3');
                headerNav.parentElement.classList.add('py-6');
                headerNav.classList.remove('shadow-2xl', 'bg-zinc-950/70');
            }
        }

        sections.forEach(sec => {
            if (scrollYOffset >= sec.offsetTop && scrollYOffset < (sec.offsetTop + sec.offsetHeight)) {
                activeId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-white', 'after:w-4');
            if (link.getAttribute('href') === `#${activeId}`) {
                link.classList.add('text-white', 'after:w-4');
            }
        });
    });

    // 8. Mobile Menu Actions
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle('hidden');
        });
        document.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    }

    // 9. Portfolio Filter Sorting
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('bg-indigo-600', 'text-white', 'shadow-md', 'shadow-indigo-600/10'));
            filterBtns.forEach(b => b.classList.add('text-zinc-400'));
            btn.classList.add('bg-indigo-600', 'text-white', 'shadow-md', 'shadow-indigo-600/10');
            
            const targetFilter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                if (targetFilter === 'all' || card.getAttribute('data-category') === targetFilter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 40);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 200);
                }
            });
        });
    });

    // 10. Endorsement Slider System Mechanics
    const track = document.getElementById('testimonial-track');
    const prev = document.getElementById('prev-test');
    const next = document.getElementById('next-test');
    let sliderIndex = 0;

    if (track && prev && next) {
        const getItemsInView = () => {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        };

        const executeShift = () => {
            const cardWidth = track.firstElementChild.getBoundingClientRect().width;
            track.style.transform = `translateX(-${sliderIndex * (cardWidth + 24)}px)`;
        };

        next.addEventListener('click', () => {
            if (sliderIndex < (track.children.length - getItemsInView())) sliderIndex++;
            else sliderIndex = 0;
            executeShift();
        });

        prev.addEventListener('click', () => {
            if (sliderIndex > 0) sliderIndex--;
            else sliderIndex = track.children.length - getItemsInView();
            executeShift();
        });

        window.addEventListener('resize', () => { sliderIndex = 0; executeShift(); });
    }

    // 11. Contact Form Simulation Mechanics
   // 11. Contact Form Async Submission Mechanics
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page from redirecting
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const defaultText = submitBtn.innerHTML;
        
        // UI loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="w-3.5 h-3.5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"></span> Dispatching...`;
        
        // Grab form data and send it via AJAX fetch
        const formData = new FormData(contactForm);
        
        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Success state animation
                submitBtn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-600"></i> Dispatched`;
                lucide.createIcons();
                contactForm.reset();
            } else {
                // Error state handling
                submitBtn.innerHTML = `Error Occurred`;
            }
        })
        .catch(error => {
            submitBtn.innerHTML = `Network Error`;
        })
        .finally(() => {
            // Reset button to default state after 2.5 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = defaultText;
                lucide.createIcons();
            }, 2500);
        });
    });
}

    // 12. Return to Top
    const scrollTop = document.getElementById('scroll-top');
    if (scrollTop) {
        scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
});
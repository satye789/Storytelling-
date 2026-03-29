// main.js

document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. Initialize Lenis (Smooth Scrolling)
    // =========================================
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time)=>{ lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // =========================================
    // 2. Custom Cursor Logic
    // =========================================
    // 2. Advanced Dual Cursor Logic (GSAP)
    // =========================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    // Setup initial defaults so they don't break flex offset
    gsap.set(cursorDot, { xPercent: -50, yPercent: -50 });
    gsap.set(cursorRing, { xPercent: -50, yPercent: -50 });

    if (window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            // Dot tracks mouse exactly
            gsap.to(cursorDot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
            
            // Ring tracks mouse with Spring/Elastic delay
            gsap.to(cursorRing, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5,
                ease: "power2.out"
            });
        });

        const hoverElements = document.querySelectorAll('a, button, .interactive-card, .hotspot, .accordion-header');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorRing.classList.add('hovered');
                // Hide the dot temporarily when heavily interacting
                gsap.to(cursorDot, { opacity: 0, duration: 0.2 });
            });
            el.addEventListener('mouseleave', () => {
                cursorRing.classList.remove('hovered');
                // Show dot again
                gsap.to(cursorDot, { opacity: 1, duration: 0.2 });
            });
        });
    }

    // =========================================
    // Theme Toggle (Day/Night Mode)
    // =========================================
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            // Give the browser a tick to paint styles, then refresh scrolltrigger bounding boxes
            setTimeout(() => ScrollTrigger.refresh(), 100);
        });
    }

    // =========================================
    // 3. Preloader Animation Sequence
    // =========================================
    const preloaderText = document.querySelector('.preloader-text span');
    let loadProgress = { value: 0 };
    
    // Simulate Loading Progress
    const tlLoader = gsap.timeline({
        onComplete: startHeroAnimation
    });

    tlLoader.to(loadProgress, {
        value: 100,
        duration: 2,
        ease: "power2.inOut",
        onUpdate: () => {
            preloaderText.innerHTML = Math.round(loadProgress.value) + '%';
        }
    }, 0)
    .to('.preloader-progress', { width: "100%", duration: 2, ease: "power2.inOut" }, 0)
    .to('#preloader', {
        yPercent: -100,
        duration: 0.8,
        ease: "power4.inOut",
        delay: 0.2
    })
    .set('#preloader', { display: 'none' })
    .add(() => {
        document.body.classList.remove('loading');
    });

    // =========================================
    // 4. Hero Animation (Triggered post-load)
    // =========================================
    function startHeroAnimation() {
        const tlHero = gsap.timeline({ defaults: { ease: "power4.out" } });

        tlHero.fromTo(".navbar .nav-logo, .navbar .nav-links a", 
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.1, duration: 1 }
        )
        .fromTo(".hero-title .word", 
            { y: "110%", opacity: 0 }, 
            { y: "0%", opacity: 1, duration: 1.2, stagger: 0.2 }, 
            "-=0.8"
        )
        .to(".hero-content .reveal-text", {
            opacity: 1,
            duration: 1,
            stagger: 0.2
        }, "-=0.6")
        .to(".scroll-indicator", {
            opacity: 1,
            duration: 1
        }, "-=0.5");
        
        ScrollTrigger.refresh();
    }

    // Background Animation Setup (Zoom on scroll)
    gsap.to(".hero-bg", {
        scale: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // =========================================
    // 5. Scroll-Based Interaction: Parallax
    // =========================================
    gsap.to(".intro-img", {
        y: "15%",
        ease: "none",
        scrollTrigger: {
            trigger: ".intro-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    // General Fade Ups
    const fadeUps = document.querySelectorAll(".fade-up");
    fadeUps.forEach(element => {
        gsap.from(element, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%", 
            }
        });
    });

    // =========================================
    // 6. Interaction: Magnetic Elements
    // =========================================
    const magneticElements = document.querySelectorAll('.magnetic');
    
    if (window.innerWidth > 768) {
        magneticElements.forEach(elem => {
            elem.addEventListener("mousemove", (e) => {
                const strength = elem.dataset.strength ? Number(elem.dataset.strength) : 40;
                const bounding = elem.getBoundingClientRect();
                
                const x = ((e.clientX - bounding.left) / elem.offsetWidth - 0.5) * strength;
                const y = ((e.clientY - bounding.top) / elem.offsetHeight - 0.5) * strength;
                
                gsap.to(elem, {
                    x: x,
                    y: y,
                    duration: 0.6,
                    ease: "power3.out"
                });
            });
            
            elem.addEventListener("mouseleave", () => {
                gsap.to(elem, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
            });
        });
    }

    // =========================================
    // 7. Scroll Interaction: Sticky Horizontal Pin
    // =========================================
    const horizontalSection = document.querySelector(".horizontal-section");
    const horizontalContainer = document.querySelector(".horizontal-container");

    let mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
        // Desktop Setup (Horizontal pinning)
        let horizontalScrollLength = horizontalContainer.offsetWidth - window.innerWidth;
        
        gsap.to(horizontalContainer, {
            x: () => -horizontalScrollLength,
            ease: "none",
            scrollTrigger: {
                trigger: horizontalSection,
                start: "top top",
                end: () => `+=${horizontalScrollLength}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1
            }
        });
        
        return () => {}; // Cleanup function
    });

    // =========================================
    // 8. Scroll Interaction: Reveal Mask Effect
    // =========================================
    gsap.from(".insight-section .subtitle", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        scrollTrigger: { trigger: ".insight-section", start: "top 70%" }
    });

    gsap.from(".text-reveal", {
        y: 40,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        scrollTrigger: { trigger: ".text-reveal", start: "top 80%" }
    });

    // Reverse Mask via Clip Path
    gsap.to(".mask-img", {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power2.inOut",
        scrollTrigger: {
            trigger: ".fullscreen-img-container",
            start: "top 70%",
            end: "bottom 80%",
            scrub: 1
        }
    });

    // =========================================
    // 9. Accordion Logic
    // =========================================
    const accordionItems = document.querySelectorAll(".accordion-item");
    accordionItems.forEach(item => {
        const header = item.querySelector(".accordion-header");
        const content = item.querySelector(".accordion-content");
        
        header.addEventListener("click", () => {
            const isActive = item.classList.contains("active");
            
            // Close all
            accordionItems.forEach(acc => {
                acc.classList.remove("active");
                acc.querySelector(".accordion-content").style.maxHeight = null;
            });
            
            // If wasn't active, open it
            if (!isActive) {
                item.classList.add("active");
                content.style.maxHeight = content.scrollHeight + "px";
                // Let ScrollTrigger recalculate bounds after height expansion
                setTimeout(() => ScrollTrigger.refresh(), 500);
            }
        });
    });

    // =========================================
    // 10. Timeline Progress Line ScrollTrigger
    // =========================================
    gsap.to(".timeline-progress-fill", {
        height: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: ".timeline-wrapper",
            start: "top 50%",
            end: "bottom 50%",
            scrub: true
        }
    });

    // =========================================
    // 11. Optional Footer Animation (Removed Color Shift for Theme Compatibility)
    // =========================================
    gsap.from(".conclusion-content", {
        y: 30,
        opacity: 0,
        scrollTrigger: {
            trigger: ".conclusion-section",
            start: "top 80%"
        }
    });
});

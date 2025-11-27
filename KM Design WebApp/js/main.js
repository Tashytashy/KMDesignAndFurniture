document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }));

    // Scroll Animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate with Fade In Up
    const fadeElements = document.querySelectorAll('section h2, section p, .contact-info-box, .contact-form-box');
    fadeElements.forEach((el) => {
        el.classList.add('hidden-fade');
        observer.observe(el);
    });

    // Elements to animate with Pop In
    const popElements = document.querySelectorAll('.product-card, .service-item, .gallery-item, .btn');
    popElements.forEach((el) => {
        el.classList.add('hidden-pop');
        observer.observe(el);
    });
});

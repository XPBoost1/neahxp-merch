document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Form submission handling (visual only)
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.background = '#4CAF50';
                btn.style.color = '#fff';

                setTimeout(() => {
                    form.reset();
                    btn.innerText = originalText;
                    btn.style.background = '';
                    btn.style.color = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // Intersection Observer for fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.product-card, .contact-info, .contact-form-wrapper');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
});

// Product Slider Logic
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.querySelector(".slider-images");
    if (slider) {
        const backgrounds = document.querySelectorAll(".product-background");
        const images = Array.from(slider.children);

        let imageIndex = 0;

        function updateSlider() {
            // Remove all classes from images
            images.forEach((image) => {
                image.classList.remove("active", "previous", "next", "inactive");
            });

            // Set active image
            images[imageIndex].classList.add("active");

            // Set previous image
            if (imageIndex - 1 >= 0) {
                images[imageIndex - 1].classList.add("previous");
            } else {
                images[images.length - 1].classList.add("previous");
            }

            // Set next image
            if (imageIndex + 1 < images.length) {
                images[imageIndex + 1].classList.add("next");
            } else {
                images[0].classList.add("next");
            }

            // Set inactive images
            images.forEach((image, index) => {
                if (
                    index !== imageIndex &&
                    index !== (imageIndex - 1 + images.length) % images.length &&
                    index !== (imageIndex + 1) % images.length
                ) {
                    image.classList.add("inactive");
                }
            });

            // Update background
            backgrounds.forEach((background) => {
                background.style.opacity = 0;
            });
            if (images[imageIndex].classList.contains("active")) {
                backgrounds[imageIndex].style.opacity = 1;
            }

            // Move to next image
            imageIndex = (imageIndex + 1) % images.length;
        }

        // Initialize slider
        updateSlider();

        // Auto-rotate every 3.5 seconds
        setInterval(updateSlider, 3500);

        // Set initial states
        if (images.length >= 2) images[1].classList.add("next");
        if (images.length >= 3) images[2].classList.add("inactive");
        if (images.length >= 4) images[3].classList.add("inactive");
        if (images.length >= 4) images[images.length - 1].classList.add("previous");
        images[0].classList.add("active");
    }
});

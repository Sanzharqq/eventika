document.addEventListener('DOMContentLoaded', function() {
    // Typewriter Effect
    const typewriterElement = document.getElementById('typewriter');
    const words = ["Welcome to J I H C", "Where Excellence Meets Opportunity", "WE FIND THE WAY"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;
    
    function typeWriter() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            charIndex--;
            typewriterElement.textContent = currentWord.substring(0, charIndex);
        } else {
            charIndex++;
            typewriterElement.textContent = currentWord.substring(0, charIndex);
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isEnd = true;
            isDeleting = true;
            setTimeout(typeWriter, 1500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeWriter, 500);
        } else {
            const speed = isDeleting ? 50 : 100;
            setTimeout(typeWriter, speed);
        }
        
        // Add blinking cursor
        if (!isEnd) {
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            typewriterElement.appendChild(cursor);
        }
    }
    
    // Start the typewriter effect after a short delay
    setTimeout(typeWriter, 1000);
    
    // Animate stats counters
    const statNumbers = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-count'));
            const count = parseInt(stat.textContent);
            const increment = Math.ceil(target / speed);
            
            if (count < target) {
                stat.textContent = (count + increment).toLocaleString();
                setTimeout(animateStats, 1);
            } else {
                stat.textContent = target.toLocaleString();
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stats-section')) {
                    animateStats();
                }
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all sections with data-aos attribute
    document.querySelectorAll('[data-aos]').forEach(section => {
        observer.observe(section);
    });
    
    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial');
    const dotsContainer = document.querySelector('.slider-dots');
    let currentIndex = 0;
    
    // Create dots
    testimonials.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToTestimonial(index));
        dotsContainer.appendChild(dot);
    });
    
    // Next button
    document.querySelector('.next-btn').addEventListener('click', () => {
        goToTestimonial((currentIndex + 1) % testimonials.length);
    });
    
    // Previous button
    document.querySelector('.prev-btn').addEventListener('click', () => {
        goToTestimonial((currentIndex - 1 + testimonials.length) % testimonials.length);
    });
    
    function goToTestimonial(index) {
        testimonials[currentIndex].classList.remove('active');
        dotsContainer.children[currentIndex].classList.remove('active');
        
        currentIndex = index;
        
        testimonials[currentIndex].classList.add('active');
        dotsContainer.children[currentIndex].classList.add('active');
    }
    
    // Auto-rotate testimonials
    setInterval(() => {
        goToTestimonial((currentIndex + 1) % testimonials.length);
    }, 5000);
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Parallax effect for background elements
    window.addEventListener('scroll', function() {
        const scrollPosition = window.pageYOffset;
        const bgElements = document.querySelectorAll('.circle, .square');
        
        bgElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = -scrollPosition * speed;
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
    
    // Add animation class when elements come into view
    function checkScroll() {
        const elements = document.querySelectorAll('[data-aos]');
        const windowHeight = window.innerHeight;
        const windowTop = window.scrollY;
        const windowBottom = windowTop + windowHeight;
        
        elements.forEach(element => {
            const elementTop = element.offsetTop;
            const elementBottom = elementTop + element.offsetHeight;
            
            if (elementBottom >= windowTop && elementTop <= windowBottom) {
                element.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);
});

        // Изменение шапки при скролле
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.style.padding = '0.5rem 0';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.padding = '1rem 0';
                header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
            }
        });
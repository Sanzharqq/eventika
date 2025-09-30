 const carouselInner = document.getElementById('carouselInner');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const indicators = document.querySelectorAll('.indicator');
        let currentIndex = 0;
        let intervalId;

        function updateCarousel() {
            carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentIndex);
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % indicators.length;
            updateCarousel();
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + indicators.length) % indicators.length;
            updateCarousel();
        }

        function startAutoSlide() {
            intervalId = setInterval(nextSlide, 5000);
        }

        function stopAutoSlide() {
            clearInterval(intervalId);
        }

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoSlide();
            startAutoSlide();
        });

        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                stopAutoSlide();
                startAutoSlide();
            });
        });

        startAutoSlide();

        // Таймер обратного отсчета
        function updateCountdown() {
            const now = new Date();
            const nextEvent = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 15, 10, 0, 0);
            const diff = nextEvent - now;

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = days.toString().padStart(2, '0');
            document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        }

        setInterval(updateCountdown, 1000);
        updateCountdown();

        // Анимация статистики
        function animateStats() {
            const statNumbers = [
                { element: 'students', target: 394, duration: 2000 },
                { element: 'programs', target: 30, duration: 1000 },
                { element: 'teachers', target: 41, duration: 1800 },
                { element: 'events', target: 100, duration: 2200 }
            ];

            statNumbers.forEach(stat => {
                const element = document.getElementById(stat.element);
                const start = 0;
                const increment = stat.target / (stat.duration / 16);
                let current = start;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= stat.target) {
                        clearInterval(timer);
                        element.textContent = stat.target;
                    } else {
                        element.textContent = Math.floor(current);
                    }
                }, 16);
            });
        }

        // Запуск анимации при скролле
        function handleScroll() {
            const statsSection = document.querySelector('.stats-section');
            const statsPosition = statsSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (statsPosition < screenPosition) {
                animateStats();
                window.removeEventListener('scroll', handleScroll);
            }

            // Кнопка "Наверх"
            const backToTop = document.getElementById('backToTop');
            if (window.pageYOffset > 300) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        }

        window.addEventListener('scroll', handleScroll);

        // Кнопка "Наверх"
        document.getElementById('backToTop').addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Плавный скролл для ссылок
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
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
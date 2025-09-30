// Sample event data
const eventsData = [
    {
        id: 1,
        title: "New Year",
        date: "Dec 19, 2024",
        category: "academic",
        description: "As the snowflakes dance through the crisp winter air, the New Year arrives like a whispered promise of fresh beginnings and endless possibilities.",
        image: "images/new year.JPG"
    },
    {
        id: 2,
        title: "Counter Strike",
        date: "Feb 23, 2025",
        category: "cultural",
        description: "In the heart-pounding world of Counter-Strike, every second counts, every shot matters, and teamwork is the key to turning strategy into victory.",
        image: "images/counter.jpg"
    },
    {
        id: 3,
        title: "Teachers Day",
        date: "Oct 5, 2024",
        category: "sports",
        description: "Teachers’ Day is a heartfelt celebration of the mentors who ignite minds, inspire dreams, and shape the future with wisdom, patience, and unwavering dedication.",
        image: "images/teachers day.jpg"
    },
    {
        id: 4,
        title: "Tutors Day",
        date: "Feb 14, 2025",
        category: "academic",
        description: "Tutors' Day is a special occasion to honor those guiding lights who offer personalized support, unlock potential, and help students grow with care, clarity, and commitment.",
        image: "images/tutors day.jpg"
    },
    {
        id: 5,
        title: "Sing Language Day",
        date: "Sep 23, 2024",
        category: "cultural",
        description: "Sing Day is a joyful celebration of music and self-expression, encouraging everyone to lift their voices and share the happiness that singing brings.",
        image: "images/sing.png"
    },
    {
        id: 6,
        title: "Chess",
        date: "May 5, 2024",
        category: "social",
        description: "Chess is not just a game of kings, but a symphony of strategy and elegance played on a checkered stage.",
        image: "images/chess.jpg"
    }
];

// Sample upcoming events data
const upcomingEventsData = [
    {
        id: 1,
        title: "Orientation Week",
        date: "Aug 28 - Sep 1, 2025",
        description: "Welcome our new students with a week of activities, workshops, and social events to help them settle in."
    },
    {
        id: 2,
        title: "Research and Adaptation",
        date: "Sep 15-30, 2025",
        description: "Describe about college and communicate with other students"
    },
    {
        id: 3,
        title: "Session",
        date: "Dec 20-25, 2025",
        description: "Write a lot of midterm and do final exams"
    },
    {
        id: 4,
        title: "Winter Holiday",
        date: "Dec 25, 2025",
        description: "After session you are going to winter holiday 2 weeks"
    }
];

// DOM Elements
const eventsGrid = document.querySelector('.events-grid');
const timeline = document.querySelector('.timeline');
const categoryCards = document.querySelectorAll('.category-card');
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderFeaturedEvents();
    renderUpcomingEvents();
    setupEventListeners();
    animateOnScroll();
});

// Render featured events
function renderFeaturedEvents() {
    eventsGrid.innerHTML = '';
    
    eventsData.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="event-card-content">
                <span class="event-date">${event.date}</span>
                <h3>${event.title}</h3>
                <p>${event.description}</p>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Render upcoming events timeline
function renderUpcomingEvents() {
    timeline.innerHTML = '';
    
    upcomingEventsData.forEach((event, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-content">
                <h3>${event.title}</h3>
                <div class="timeline-date">${event.date}</div>
                <p>${event.description}</p>
            </div>
        `;
        timeline.appendChild(timelineItem);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Category filter
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterEventsByCategory(category);
        });
    });
    
    // Search functionality
    searchButton.addEventListener('click', searchEvents);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            searchEvents();
        }
    });
    
    // Scroll down button
    document.querySelector('.scroll-down').addEventListener('click', function() {
        window.scrollBy({
            top: window.innerHeight - 100,
            behavior: 'smooth'
        });
    });
}

// Filter events by category
function filterEventsByCategory(category) {
    const filteredEvents = category === 'all' 
        ? eventsData 
        : eventsData.filter(event => event.category === category);
    
    eventsGrid.innerHTML = '';
    
    filteredEvents.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="event-card-content">
                <span class="event-date">${event.date}</span>
                <span class="event-category">${event.category}</span>
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <a href="#" class="btn">Learn More</a>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Search events
function searchEvents() {
    const searchTerm = searchInput.value.toLowerCase();
    
    if (searchTerm.trim() === '') {
        renderFeaturedEvents();
        return;
    }
    
    const filteredEvents = eventsData.filter(event => 
        event.title.toLowerCase().includes(searchTerm) || 
        event.description.toLowerCase().includes(searchTerm) ||
        event.category.toLowerCase().includes(searchTerm)
    );
    
    eventsGrid.innerHTML = '';
    
    if (filteredEvents.length === 0) {
        eventsGrid.innerHTML = '<p class="no-results">No events found matching your search.</p>';
        return;
    }
    
    filteredEvents.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <img src="${event.image}" alt="${event.title}">
            <div class="event-card-content">
                <span class="event-date">${event.date}</span>
                <span class="event-category">${event.category}</span>
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <a href="#" class="btn">Learn More</a>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Animate elements on scroll
function animateOnScroll() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    timelineItems.forEach(item => {
        observer.observe(item);
    });
    
    // Animate other elements as needed
    const animateElements = document.querySelectorAll('.event-card, .category-card, .gallery-item');
    
    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(element => {
        element.style.opacity = 0;
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.5s ease';
        elementObserver.observe(element);
    });
}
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

document.addEventListener('DOMContentLoaded', () => {
    /* =========================================
       Theme Management
    ========================================= */
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check local storage for theme
    const savedTheme = localStorage.getItem('unihelp-theme') || 'dark';
    setTheme(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('unihelp-theme', theme);
        
        if (theme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }

    /* =========================================
       Smooth Navigation
    ========================================= */
    const navLinks = document.querySelectorAll('.nav-links a, .hero a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    /* =========================================
       Scroll Animations (Intersection Observer)
    ========================================= */
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    /* =========================================
       Live Filter for Colleges
    ========================================= */
    const searchInput = document.getElementById('collegeSearch');
    const collegeCards = document.querySelectorAll('.college-card');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        collegeCards.forEach(card => {
            const name = card.getAttribute('data-name').toLowerCase();
            const location = card.getAttribute('data-location').toLowerCase();
            
            if (name.includes(query) || location.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });

    /* =========================================
       Wishlist Logic
    ========================================= */
    const wishlistIcons = document.querySelectorAll('.wishlist-icon');

    wishlistIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            this.classList.toggle('active');
            
            // Optional: Save to local storage could be added here
            if (this.classList.contains('active')) {
                this.classList.remove('fa-regular');
                this.classList.add('fa-solid');
            } else {
                // Keep it solid but toggle active state for color change
            }
        });
    });

    /* =========================================
       Fit Score Quiz Logic
    ========================================= */
    const quizForm = document.getElementById('fitQuiz');
    const quizResult = document.getElementById('quizResult');
    const pathResultText = document.getElementById('pathResultText');

    quizForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const q1 = document.getElementById('q1').value;
        const q2 = document.getElementById('q2').value;
        const q3 = document.getElementById('q3').value;

        // Simple scoring logic based on majority category
        const counts = {
            tech: 0,
            art: 0,
            science: 0,
            business: 0
        };

        if (q1) counts[q1]++;
        if (q2) counts[q2]++;
        if (q3) counts[q3]++;

        let maxCategory = 'tech';
        let maxCount = 0;

        for (const [category, count] of Object.entries(counts)) {
            if (count > maxCount) {
                maxCount = count;
                maxCategory = category;
            }
        }

        // Map category to Path
        const paths = {
            tech: "Computer Science & Engineering",
            art: "Design & Creative Arts",
            science: "Healthcare & Life Sciences",
            business: "Business Administration & Management"
        };

        pathResultText.textContent = paths[maxCategory];
        
        // Show result with animation
        quizResult.style.display = 'block';
        quizResult.style.opacity = '0';
        setTimeout(() => {
            quizResult.style.transition = 'opacity 0.5s ease';
            quizResult.style.opacity = '1';
        }, 10);
    });

    /* =========================================
       Magnetic Button Effect
    ========================================= */
    const magneticBtn = document.getElementById('getStartedBtn');
    
    magneticBtn.addEventListener('mousemove', (e) => {
        const rect = magneticBtn.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) / 8;
        const moveY = (y - centerY) / 8;
        
        magneticBtn.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
    });

    magneticBtn.addEventListener('mouseleave', () => {
        magneticBtn.style.transform = `translate(0px, 0px) scale(1)`;
    });

    /* =========================================
       Floating Chatbot Logic
    ========================================= */
    const floatingChatBtn = document.getElementById('floatingChatBtn');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const chatWindow = document.getElementById('chatWindow');

    if (floatingChatBtn && closeChatBtn && chatWindow) {
        floatingChatBtn.addEventListener('click', () => {
            chatWindow.classList.add('active');
            floatingChatBtn.style.transform = 'scale(0)';
        });

        closeChatBtn.addEventListener('click', () => {
            chatWindow.classList.remove('active');
            floatingChatBtn.style.transform = 'scale(1)';
        });
    }
});

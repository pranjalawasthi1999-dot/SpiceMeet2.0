document.addEventListener('DOMContentLoaded', () => {
    // Top Navigation scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled'); // keep it scrolled style for better visibility, or toggle
            if (window.scrollY === 0) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // Tag Selection Logic (allow multiple for interests, single for language)
    const tagContainers = document.querySelectorAll('.tags-container.selectable');
    tagContainers.forEach(container => {
        const tags = container.querySelectorAll('.tag');
        const isInterests = container.classList.contains('interests');

        tags.forEach(tag => {
            tag.addEventListener('click', () => {
                if (isInterests) {
                    // Toggle multiple
                    tag.classList.toggle('active');
                } else {
                    // Single selection for language
                    tags.forEach(t => t.classList.remove('active'));
                    tag.classList.add('active');
                }
            });
        });
    });

    // Video Chat Mockup logic
    const startVideoBtn = document.getElementById('startVideoBtn');
    const startTextBtn = document.getElementById('startTextBtn');
    const overlay = document.getElementById('videoChatOverlay');
    const stopChatBtn = document.getElementById('stopChatBtn');

    if (startVideoBtn) {
        startVideoBtn.addEventListener('click', () => {
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    }

    if (stopChatBtn) {
        stopChatBtn.addEventListener('click', () => {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Initialize Particles JS
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": ["#FF6A3D", "#7A5FFF", "#00C2FF"] },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
                "size": { "value": 3, "random": true, "anim": { "enable": false } },
                "line_linked": { "enable": true, "distance": 150, "color": "#ffffff", "opacity": 0.1, "width": 1 },
                "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
});

// script.js

// Floating Hearts Background Generator
function createHeartsBackground() {
    const container = document.getElementById('hearts-bg');
    if (!container) return;
    
    // Create random background hearts
    for(let i=0; i<10; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-bg');
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${Math.random() * 8 + 8}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        
        // Randomize size slightly for depth
        const scale = Math.random() * 0.4 + 0.8;
        heart.style.transform = `scale(${scale}) rotate(-45deg)`;
        
        container.appendChild(heart);
    }
}

// Intersection Observer for scroll animations (Story Timeline)
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        observer.observe(item);
    });
    
    // Make the first item immediately visible on load if it's there
    const firstItem = document.querySelector('.timeline-item');
    if (firstItem) {
        firstItem.classList.add('visible');
    }
}

// Reason Cards Flip Logic
function initReasonCards() {
    document.querySelectorAll('.reason-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });
}

// Runaway Button Logic for Question Page
function initRunawayButton() {
    const btnNo = document.getElementById('btnNo');
    const btnYes = document.getElementById('btnYes');
    const hiddenMessage = document.getElementById('hiddenMessage');
    
    if (!btnNo || !btnYes) return;

    const moveNoButton = (e) => {
        // Only prevent default if they actually manage to tap it
        if (e && e.type === 'click') e.preventDefault();
        
        if (btnNo.style.position !== 'fixed') {
            btnNo.style.position = 'fixed';
        }
        
        const padding = 20;
        const maxX = window.innerWidth - btnNo.clientWidth - padding;
        const maxY = window.innerHeight - btnNo.clientHeight - padding;
        
        const randomX = Math.floor(Math.random() * (maxX - padding * 2)) + padding;
        const randomY = Math.floor(Math.random() * (maxY - padding * 2)) + padding;
        
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
    };

    // Move away instantly on hover or touch
    btnNo.addEventListener('mouseover', moveNoButton);
    btnNo.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Stop mobile from registering a click before the move
        moveNoButton();
    });
    
    // Fallback if they click
    btnNo.addEventListener('click', moveNoButton);

    btnYes.addEventListener('click', () => {
        // Show success message
        hiddenMessage.style.display = 'block';
        
        // Hide NO button permanently
        btnNo.style.display = 'none';
        
        // Emphasize YES button
        btnYes.style.transform = 'scale(1.2)';
        btnYes.style.boxShadow = '0 0 30px rgba(255, 117, 140, 0.8)';
        
        // Trigger Heart Explosion Confetti
        const container = document.getElementById('hearts-bg');
        for(let i=0; i<40; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-bg');
            
            // Override styles for explosion hearts
            heart.style.background = '#ff4d6d'; // Darker red/pink
            heart.style.left = `${Math.random() * 100}%`;
            heart.style.animationDuration = `${Math.random() * 3 + 2}s`; // Much faster
            heart.style.animationDelay = `${Math.random() * 0.5}s`; // Immediate
            heart.style.transform = `scale(${Math.random() * 0.6 + 0.4})`;
            
            // Add custom pseudo elements styling dynamically
            const uniqueId = `heart-exp-${Date.now()}-${i}`;
            heart.classList.add(uniqueId);
            const style = document.createElement('style');
            style.innerHTML = `
                .${uniqueId}::before, .${uniqueId}::after {
                    background: #ff4d6d !important;
                }
            `;
            document.head.appendChild(style);
            
            container.appendChild(heart);
        }
        
        // Scroll down gently to see the full message on mobile
        setTimeout(() => {
            window.scrollBy({ top: 300, behavior: 'smooth' });
        }, 100);
    });
}

// Initialize scripts when DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    createHeartsBackground();
    initScrollObserver();
    initReasonCards();
    initRunawayButton();
});

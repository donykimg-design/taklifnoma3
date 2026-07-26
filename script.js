document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('openBtn');
    const envelopeScene = document.getElementById('envelope-scene');
    const envelope = document.getElementById('envelope');
    const mainContent = document.getElementById('main-content');

    openBtn.addEventListener('click', () => {
        envelope.classList.add('open');
        setTimeout(() => {
            envelopeScene.classList.add('fade-out');
            setTimeout(() => {
                envelopeScene.classList.add('hidden');
                mainContent.classList.remove('hidden');
                void mainContent.offsetWidth;
                mainContent.classList.add('visible');
                createParticles();
            }, 1000);
        }, 2200);
    });

    // Falling stars animation
    function createParticles() {
        const container = document.getElementById('particles');
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.classList.add('star');
            const size = Math.random() * 3 + 1; 
            const left = Math.random() * 100;
            const duration = Math.random() * 6 + 4; 
            const delay = Math.random() * 5;
            
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.left = `${left}%`;
            star.style.animationDuration = `${duration}s`;
            star.style.animationDelay = `${delay}s`;
            container.appendChild(star);
        }
    }

    // Countdown Timer
    const weddingDate = new Date('2026-08-01T18:00:00').getTime();
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;
        if (distance < 0) return;
        document.getElementById('days').innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
        document.getElementById('hours').innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
        document.getElementById('minutes').innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
        document.getElementById('seconds').innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();
});

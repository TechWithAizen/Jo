const music = document.getElementById('bgMusic');

function playMusic() {
    if (music && music.paused) {
        music.play().catch(err => console.log("Still waiting for tap..."));
    }
}

// Ensure audio "unlocks" on the very first tap anywhere
document.addEventListener('touchstart', playMusic, { once: true });
document.addEventListener('mousedown', playMusic, { once: true });

function startExperience() {
    const overlay = document.getElementById('entry-overlay');
    playMusic(); // Play music immediately on entry tap

    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    setTimeout(() => {
        overlay.classList.add('hidden');
    }, 700);
}

function createHeartBurst() {
    const wrapper = document.getElementById('envelope-wrapper');
    const rect = wrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'burst-heart';
        heart.innerHTML = '❤️';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 200 + 50;
        const x = Math.cos(angle) * distance + 'px';
        const y = Math.sin(angle) * distance + 'px';

        heart.style.setProperty('--x', x);
        heart.style.setProperty('--y', y);

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 800);
    }
}

function openLetter() {
    const modal = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    
    createHeartBurst(); // Explosion effect

    modal.classList.remove('hidden');
    document.body.style.backgroundColor = "#ffccd5";
    setTimeout(() => {
        content.classList.remove('scale-95', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeLetter() {
    const modal = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.backgroundColor = "#fff0f3";
    }, 400);
}

// Background Decoration Intervals
setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = Math.random() > 0.5 ? '❤️' : '😊';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 600);
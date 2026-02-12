const surpriseBtn = document.getElementById('surpriseBtn');
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

let confetti = [];
let animationId;

// Resize canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 10 + 5;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function initConfetti() {
    for (let i = 0; i < 150; i++) {
        confetti.push(new Particle());
    }
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach(particle => {
        particle.update();
        particle.draw();
    });
    animationId = requestAnimationFrame(animateConfetti);
}

// Button Interaction
surpriseBtn.addEventListener('click', () => {
    if (confetti.length === 0) {
        initConfetti();
        animateConfetti();
        surpriseBtn.innerText = "Enjoy the Party! 🎉";
        
        // Add a nice message effect
        const msg = document.querySelector('.message');
        msg.innerHTML = "Happy Birthday Shiza!<br>Wishing you the best year ever!<br>❤️❤️❤️";
        msg.style.color = "#ff00de";
        msg.style.fontWeight = "bold";
    } else {
        // Toggle off if clicked again (optional, but let's keep it running for fun)
        // For now, let's just add MORE confetti
        for (let i = 0; i < 50; i++) {
            confetti.push(new Particle());
        }
    }
});
